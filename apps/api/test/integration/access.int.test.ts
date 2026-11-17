import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { addMember, createOrg, createTestApp, type Fixture, latestOutboxPayload, login, PASSWORD, type TestApp } from './harness';

describe('permissions, property scope, invitations, audit and files', () => {
  let t: TestApp;
  let hotel: Fixture;
  let other: Fixture;
  let owner: string;
  let gm: string;
  let reception: string;
  let otherOwner: string;

  const auth = (token: string) => ({ Authorization: `Bearer ${token}` });

  beforeAll(async () => {
    t = await createTestApp();
    hotel = await createOrg(t, ['HALL', 'ENGL']);
    other = await createOrg(t, ['ZZZ']);
    owner = (await login(t, hotel.ownerEmail)).accessToken;
    gm = (await login(t, await addMember(t, hotel, 'general_manager', 'HALL'))).accessToken;
    reception = (await login(t, await addMember(t, hotel, 'front_office', 'HALL'))).accessToken;
    otherOwner = (await login(t, other.ownerEmail)).accessToken;
  });
  afterAll(() => t.close());

  describe('properties', () => {
    it('owner sees all properties; property staff only theirs', async () => {
      const all = await t.http().get('/api/v1/properties').set(auth(owner)).expect(200);
      expect(all.body.map((p: { code: string }) => p.code).sort()).toEqual(['ENGL', 'HALL']);
      const mine = await t.http().get('/api/v1/properties').set(auth(reception)).expect(200);
      expect(mine.body.map((p: { code: string }) => p.code)).toEqual(['HALL']);
    });

    it('selecting a property the user has no access to is refused', async () => {
      const res = await t.http().get('/api/v1/properties').set(auth(reception)).set('X-Property-Id', hotel.propertyIds.ENGL);
      expect(res.status).toBe(403);
      expect(res.body.code).toBe('property_not_accessible');
    });

    it('another organization’s property is invisible (404), not forbidden', async () => {
      await t.http().get(`/api/v1/properties/${hotel.propertyIds.HALL}`).set(auth(otherOwner)).expect(404);
      await t.http().get('/api/v1/properties').set(auth(otherOwner)).set('X-Property-Id', hotel.propertyIds.HALL).expect(403);
    });

    it('only organization-wide managers create properties', async () => {
      const body = { code: 'NEW', name: 'New Hotel', countryCode: 'AT', timezone: 'Europe/Vienna', currency: 'EUR' };
      await t.http().post('/api/v1/properties').set(auth(gm)).send(body).expect(403);
      await t.http().post('/api/v1/properties').set(auth(reception)).send(body).expect(403);
      const created = await t.http().post('/api/v1/properties').set(auth(owner)).send(body).expect(201);
      expect(created.body).toMatchObject({ code: 'NEW', checkInTime: '15:00', defaultLocale: 'de' });
      await t.http().post('/api/v1/properties').set(auth(owner)).send(body).expect(409);
    });

    it('validates input', async () => {
      const res = await t
        .http()
        .post('/api/v1/properties')
        .set(auth(owner))
        .send({ code: 'x', name: 'A', countryCode: 'AUT', timezone: 'Mars/Base', currency: 'euro' });
      expect(res.status).toBe(400);
      expect(res.body.code).toBe('validation_failed');
      expect(res.body.issues.map((i: { path: string }) => i.path).sort()).toEqual(['code', 'countryCode', 'currency', 'name', 'timezone']);
    });

    it('a general manager updates their own property but not another one', async () => {
      await t.http().patch(`/api/v1/properties/${hotel.propertyIds.HALL}`).set(auth(gm)).send({ checkInTime: '14:00' }).expect(200);
      await t.http().patch(`/api/v1/properties/${hotel.propertyIds.ENGL}`).set(auth(gm)).send({ checkInTime: '14:00' }).expect(403);
    });
  });

  describe('invitations', () => {
    it('a GM can invite reception staff to their property; the invitee accepts and is signed in', async () => {
      const email = `new.reception.${Date.now()}@example.test`;
      const created = await t
        .http()
        .post('/api/v1/invitations')
        .set(auth(gm))
        .send({ email, roleKey: 'front_office', propertyId: hotel.propertyIds.HALL })
        .expect(201);
      expect(created.body).toMatchObject({ email, role: 'front_office' });

      const mail = await latestOutboxPayload(t, email);
      expect(mail).toMatchObject({ template: 'invitation', locale: 'de' });
      const token = new URL(mail!.data.link).searchParams.get('token')!;

      const preview = await t.http().get(`/api/v1/invitations/${token}`).expect(200);
      expect(preview.body).toMatchObject({ email, accountExists: false, role: { key: 'front_office' } });

      await t.http().post(`/api/v1/invitations/${token}/accept`).send({ password: PASSWORD }).expect(400);
      const accepted = await t.http().post(`/api/v1/invitations/${token}/accept`).send({ name: 'New Reception', password: PASSWORD }).expect(200);
      expect(accepted.body.currentOrganizationId).toBe(hotel.orgId);

      const props = await t.http().get('/api/v1/properties').set(auth(accepted.body.accessToken)).expect(200);
      expect(props.body.map((p: { code: string }) => p.code)).toEqual(['HALL']);

      await t.http().post(`/api/v1/invitations/${token}/accept`).send({ name: 'Again', password: PASSWORD }).expect(404);
    });

    it('nobody can grant more than they have', async () => {
      const orgWide = await t.http().post('/api/v1/invitations').set(auth(gm)).send({ email: 'x1@example.test', roleKey: 'front_office' });
      expect(orgWide.status).toBe(403);

      const tooMuch = await t
        .http()
        .post('/api/v1/invitations')
        .set(auth(gm))
        .send({ email: 'x2@example.test', roleKey: 'admin', propertyId: hotel.propertyIds.HALL });
      expect(tooMuch.status).toBe(403);
      expect(tooMuch.body.code).toBe('role_exceeds_own_permissions');

      await t
        .http()
        .post('/api/v1/invitations')
        .set(auth(reception))
        .send({ email: 'x3@example.test', roleKey: 'viewer', propertyId: hotel.propertyIds.HALL })
        .expect(403);
    });
  });

  describe('members and audit log', () => {
    it('a property GM sees members of their property, the owner sees all', async () => {
      const forGm = await t.http().get('/api/v1/members').set(auth(gm)).set('X-Property-Id', hotel.propertyIds.HALL).expect(200);
      const gmScopes = forGm.body.flatMap((m: { memberships: { propertyId: string | null }[] }) => m.memberships.map((x) => x.propertyId));
      expect(gmScopes.every((p: string | null) => p === null || p === hotel.propertyIds.HALL)).toBe(true);

      await t.http().get('/api/v1/members').set(auth(gm)).expect(403);
      await t.http().get('/api/v1/members').set(auth(reception)).set('X-Property-Id', hotel.propertyIds.HALL).expect(403);
      await t.http().get('/api/v1/members').set(auth(owner)).expect(200);
    });

    it('changes are recorded in the audit log with the acting user', async () => {
      const log = await t.http().get('/api/v1/audit-log?entityType=property').set(auth(owner)).expect(200);
      const actions = log.body.map((e: { action: string }) => e.action);
      expect(actions).toContain('property.created');
      expect(actions).toContain('property.updated');
      const update = log.body.find((e: { action: string }) => e.action === 'property.updated');
      expect(update.before.checkInTime).toBe('15:00');
      expect(update.after.checkInTime).toBe('14:00');
      expect(update.userId).toEqual(expect.any(String));

      const otherLog = await t.http().get('/api/v1/audit-log').set(auth(otherOwner)).expect(200);
      expect(otherLog.body.some((e: { entityId: string }) => e.entityId === hotel.propertyIds.HALL)).toBe(false);
    });
  });

  describe('files (R2 via presigned URLs)', () => {
    it('uploads directly to storage, verifies, and downloads with a short-lived link', async () => {
      const content = Buffer.from('%PDF-1.4 registration card test');
      const created = await t
        .http()
        .post('/api/v1/files/uploads')
        .set(auth(reception))
        .send({ bucket: 'documents', propertyId: hotel.propertyIds.HALL, filename: 'Meldeschein Müller.pdf', contentType: 'application/pdf', sizeBytes: content.length })
        .expect(201);
      expect(created.body.file.status).toBe('pending');

      const put = await fetch(created.body.upload.url, { method: 'PUT', headers: created.body.upload.headers, body: content });
      expect(put.ok).toBe(true);

      const done = await t.http().post(`/api/v1/files/${created.body.file.id}/complete`).set(auth(reception)).expect(200);
      expect(done.body.status).toBe('uploaded');

      const link = await t.http().get(`/api/v1/files/${created.body.file.id}/download-url`).set(auth(reception)).expect(200);
      const download = await fetch(link.body.url);
      expect(Buffer.from(await download.arrayBuffer()).equals(content)).toBe(true);

      await t.http().get(`/api/v1/files/${created.body.file.id}/download-url`).set(auth(otherOwner)).expect(404);
      const list = await t.http().get(`/api/v1/files?propertyId=${hotel.propertyIds.HALL}`).set(auth(owner)).expect(200);
      expect(list.body.map((f: { id: string }) => f.id)).toContain(created.body.file.id);
    });

    it('refuses completion when the uploaded size does not match', async () => {
      const created = await t
        .http()
        .post('/api/v1/files/uploads')
        .set(auth(reception))
        .send({ bucket: 'media', propertyId: hotel.propertyIds.HALL, filename: 'damage.jpg', contentType: 'image/jpeg', sizeBytes: 999 })
        .expect(201);
      await fetch(created.body.upload.url, { method: 'PUT', headers: created.body.upload.headers, body: Buffer.from('tiny') });
      const res = await t.http().post(`/api/v1/files/${created.body.file.id}/complete`).set(auth(reception));
      expect(res.status).toBe(409);
      expect(res.body.code).toBe('size_mismatch');
    });

    it('enforces type, size and property scope', async () => {
      const base = { bucket: 'documents', propertyId: hotel.propertyIds.HALL, filename: 'x.exe', sizeBytes: 10 };
      await t.http().post('/api/v1/files/uploads').set(auth(reception)).send({ ...base, contentType: 'application/x-msdownload' }).expect(400);
      await t.http().post('/api/v1/files/uploads').set(auth(reception)).send({ ...base, contentType: 'application/pdf', sizeBytes: 26 * 1024 * 1024 }).expect(400);
      await t
        .http()
        .post('/api/v1/files/uploads')
        .set(auth(reception))
        .send({ ...base, contentType: 'application/pdf', propertyId: hotel.propertyIds.ENGL })
        .expect(403);
    });
  });

  describe('platform onboarding endpoint', () => {
    it('requires the platform admin key', async () => {
      const body = {
        name: 'Onboarded Group',
        slug: `onboarded-${Date.now()}`,
        owner: { email: `onboard-${Date.now()}@example.test`, name: 'New Owner', password: PASSWORD },
        properties: [{ code: 'ONB', name: 'Onboarded Hotel', countryCode: 'AT', timezone: 'Europe/Vienna', currency: 'EUR' }],
      };
      await t.http().post('/api/v1/platform/organizations').send(body).expect(401);
      await t.http().post('/api/v1/platform/organizations').set('X-Platform-Admin-Key', 'wrong').send(body).expect(401);
      const ok = await t
        .http()
        .post('/api/v1/platform/organizations')
        .set('X-Platform-Admin-Key', process.env.PLATFORM_ADMIN_API_KEY!)
        .send(body)
        .expect(201);
      expect(ok.body.properties).toHaveLength(1);
      await login(t, body.owner.email);
    });
  });
});
