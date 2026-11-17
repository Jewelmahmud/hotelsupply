import { sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '../../src/infrastructure/database/database.module';
import { addMember, createOrg, createTestApp, type Fixture, latestOutboxPayload, login, PASSWORD, type TestApp } from './harness';

describe('authentication', () => {
  let t: TestApp;
  let org: Fixture;
  let second: Fixture;

  beforeAll(async () => {
    t = await createTestApp();
    org = await createOrg(t, ['HQ']);
    second = await createOrg(t, ['S1']);
  });
  afterAll(() => t.close());

  it('rejects unknown e-mail and wrong password with the same error', async () => {
    const unknown = await t.http().post('/api/v1/auth/login').send({ email: 'nobody@example.test', password: PASSWORD });
    const wrong = await t.http().post('/api/v1/auth/login').send({ email: org.ownerEmail, password: 'wrong-password-123' });
    expect(unknown.status).toBe(401);
    expect(wrong.status).toBe(401);
    expect(unknown.body.code).toBe('invalid_credentials');
    expect(wrong.body.code).toBe('invalid_credentials');
  });

  it('logs in, sets an httpOnly refresh cookie and does not return the token in the body', async () => {
    const res = await t.http().post('/api/v1/auth/login').send({ email: org.ownerEmail, password: PASSWORD });
    expect(res.status).toBe(200);
    expect(res.body.accessToken).toEqual(expect.any(String));
    expect(res.body.refreshToken).toBeUndefined();
    expect(res.body.currentOrganizationId).toBe(org.orgId);
    const cookie = (res.headers['set-cookie'] as unknown as string[])[0];
    expect(cookie).toMatch(/^hotelos_rt=/);
    expect(cookie).toMatch(/HttpOnly/i);
    expect(cookie).toMatch(/SameSite=Strict/i);
    expect(cookie).toMatch(/Path=\/api\/v1\/auth/);
  });

  it('native clients receive the refresh token in the body instead', async () => {
    const res = await t
      .http()
      .post('/api/v1/auth/login')
      .set('X-Client-Type', 'native')
      .send({ email: org.ownerEmail, password: PASSWORD });
    expect(res.body.refreshToken).toEqual(expect.any(String));
    expect(res.headers['set-cookie']).toBeUndefined();
  });

  it('requires a token for protected routes and accepts a valid one', async () => {
    await t.http().get('/api/v1/auth/me').expect(401);
    const { accessToken } = await login(t, org.ownerEmail);
    const me = await t.http().get('/api/v1/auth/me').set('Authorization', `Bearer ${accessToken}`).expect(200);
    expect(me.body.user.email).toBe(org.ownerEmail);
    expect(me.body.grants).toEqual([expect.objectContaining({ role: 'owner', propertyId: null })]);
    expect(me.body.grants[0].permissions).toContain('organization.manage');
  });

  it('rotates refresh tokens and revokes the whole family when an old token is replayed', async () => {
    const first = await login(t, org.ownerEmail);
    const rotated = await t.http().post('/api/v1/auth/refresh').set('Cookie', first.cookie).expect(200);
    const secondCookie = (rotated.headers['set-cookie'] as unknown as string[])[0].split(';')[0];
    expect(secondCookie).not.toBe(first.cookie);

    // Replaying the first (already rotated) token = theft signal.
    const replay = await t.http().post('/api/v1/auth/refresh').set('Cookie', first.cookie);
    expect(replay.status).toBe(401);
    expect(replay.body.code).toBe('refresh_token_reused');

    // The legitimately rotated token is now revoked too, and so is its access token.
    await t.http().post('/api/v1/auth/refresh').set('Cookie', secondCookie).expect(401);
    await t.http().get('/api/v1/auth/me').set('Authorization', `Bearer ${rotated.body.accessToken}`).expect(401);
  });

  it('logout revokes the session immediately', async () => {
    const session = await login(t, org.ownerEmail);
    await t.http().post('/api/v1/auth/logout').set('Cookie', session.cookie).expect(204);
    const me = await t.http().get('/api/v1/auth/me').set('Authorization', `Bearer ${session.accessToken}`);
    expect(me.status).toBe(401);
    expect(me.body.code).toBe('session_revoked');
  });

  it('switches between organizations the user belongs to, and only those', async () => {
    // Make the first owner also a viewer in the second organization.
    const shared = await addMember(t, org, 'viewer', null);
    await t.db.system(async (tx) => {
      const [user] = await tx.select().from(schema.users).where(sql`lower(${schema.users.email}) = ${shared}`);
      await tx.insert(schema.memberships).values({ orgId: second.orgId, userId: user.id, roleId: second.roleIds.viewer });
    });
    const session = await login(t, shared);
    expect(session.body.organizations).toHaveLength(2);

    const switched = await t
      .http()
      .post('/api/v1/auth/switch-organization')
      .set('Authorization', `Bearer ${session.accessToken}`)
      .send({ organizationId: second.orgId })
      .expect(200);
    const current = await t.http().get('/api/v1/organizations/current').set('Authorization', `Bearer ${switched.body.accessToken}`).expect(200);
    expect(current.body.id).toBe(second.orgId);

    const outsider = await createOrg(t, ['X1']);
    await t
      .http()
      .post('/api/v1/auth/switch-organization')
      .set('Authorization', `Bearer ${session.accessToken}`)
      .send({ organizationId: outsider.orgId })
      .expect(403);
  });

  it('password reset: accepted for any e-mail, link works once, and signs out other sessions', async () => {
    const email = await addMember(t, org, 'viewer', null);
    const oldSession = await login(t, email);

    await t.http().post('/api/v1/auth/password-reset/request').send({ email: 'unknown@example.test' }).expect(202);
    await t.http().post('/api/v1/auth/password-reset/request').send({ email }).expect(202);

    const payload = await latestOutboxPayload(t, email);
    expect(payload?.template).toBe('password_reset');
    const token = new URL(payload!.data.link).searchParams.get('token')!;

    const newPassword = 'Brand-New-Pass-2026';
    await t.http().post('/api/v1/auth/password-reset/confirm').send({ token, password: newPassword }).expect(204);
    await t.http().post('/api/v1/auth/password-reset/confirm').send({ token, password: newPassword }).expect(401);

    await t.http().get('/api/v1/auth/me').set('Authorization', `Bearer ${oldSession.accessToken}`).expect(401);
    await login(t, email, newPassword);
  });

  it('rate-limits repeated failed logins', async () => {
    const email = await addMember(t, org, 'viewer', null);
    const statuses: number[] = [];
    for (let i = 0; i < 11; i++) {
      const res = await t.http().post('/api/v1/auth/login').send({ email, password: 'wrong-password-123' });
      statuses.push(res.status);
    }
    expect(statuses.slice(0, 10).every((s) => s === 401)).toBe(true);
    expect(statuses[10]).toBe(429);
  });

  it('there is no public self-registration endpoint', async () => {
    await t.http().post('/api/v1/auth/register').send({ email: 'x@example.test', password: PASSWORD, role: 'admin' }).expect(404);
  });
});
