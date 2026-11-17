import { Inject, Injectable, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { and, asc, eq, gt, isNull, sql } from 'drizzle-orm';
import { API_CONFIG } from '../../../config/config.module';
import type { ApiEnv } from '../../../config/env';
import { DatabaseService, schema, type Tx } from '../../../infrastructure/database/database.module';
import type { RequestContext } from '../../../infrastructure/http/request-context';
import { RateLimiter } from '../../../infrastructure/redis/redis.module';
import { OutboxService } from '../outbox/outbox.service';
import { hashPassword, randomToken, sha256, verifyAgainstDummy, verifyPassword } from './crypto';
import { TokenService } from './token.service';

export type ClientMeta = { ip: string | null; userAgent: string | null };

export type AuthResult = {
  accessToken: string;
  accessTokenExpiresIn: number;
  refreshToken: string;
  refreshTokenExpiresAt: Date;
  user: { id: string; email: string; name: string; locale: string };
  organizations: { id: string; name: string; slug: string }[];
  currentOrganizationId: string;
};

const PASSWORD_RESET_TTL_MS = 30 * 60 * 1000;

@Injectable()
export class AuthService {
  constructor(
    @Inject(API_CONFIG) private readonly config: ApiEnv,
    private readonly db: DatabaseService,
    private readonly tokens: TokenService,
    private readonly outbox: OutboxService,
    private readonly rateLimiter: RateLimiter,
  ) {}

  async login(email: string, password: string, orgId: string | undefined, meta: ClientMeta): Promise<AuthResult> {
    await this.rateLimiter.consume('login-ip', meta.ip ?? 'unknown', 50, 15 * 60);
    await this.rateLimiter.consume('login', `${email}|${meta.ip ?? 'unknown'}`, 10, 15 * 60);

    // Login is cross-tenant by nature: the user picks an organization after authenticating.
    const result = await this.db.system(async (tx) => {
      const [user] = await tx
        .select()
        .from(schema.users)
        .where(sql`lower(${schema.users.email}) = ${email}`);
      if (!user?.passwordHash) {
        await verifyAgainstDummy(password);
        throw new UnauthorizedException({ code: 'invalid_credentials' });
      }
      if (!(await verifyPassword(user.passwordHash, password)) || user.status !== 'active') {
        throw new UnauthorizedException({ code: 'invalid_credentials' });
      }

      const organizations = await this.organizationsOf(tx, user.id);
      if (organizations.length === 0) throw new ForbiddenException({ code: 'no_organization' });
      const current = orgId ? organizations.find((o) => o.id === orgId) : organizations[0];
      if (!current) throw new ForbiddenException({ code: 'organization_not_accessible' });

      await tx.update(schema.users).set({ lastLoginAt: sql`now()` }).where(eq(schema.users.id, user.id));
      const session = await this.createSession(tx, user.id, current.id, randomUUID(), meta);
      return this.buildResult(user, organizations, current.id, session);
    });

    await this.rateLimiter.reset('login', `${email}|${meta.ip ?? 'unknown'}`);
    return result;
  }

  /**
   * Rotates the refresh token. Presenting an already-rotated token means it was stolen or
   * replayed, so the whole session family is revoked and the user must log in again.
   */
  async refresh(rawToken: string, meta: ClientMeta): Promise<AuthResult> {
    const outcome = await this.db.system(async (tx) => {
      const [session] = await tx
        .select()
        .from(schema.sessions)
        .where(eq(schema.sessions.refreshTokenHash, sha256(rawToken)))
        .for('update');
      if (!session) return { error: 'invalid_refresh_token' as const };

      if (session.revokedAt) {
        await tx
          .update(schema.sessions)
          .set({ revokedAt: sql`now()` })
          .where(and(eq(schema.sessions.familyId, session.familyId), isNull(schema.sessions.revokedAt)));
        return { error: 'refresh_token_reused' as const };
      }
      if (session.expiresAt < new Date() || !session.activeOrgId) return { error: 'session_expired' as const };

      const [user] = await tx.select().from(schema.users).where(eq(schema.users.id, session.userId));
      const organizations = user?.status === 'active' ? await this.organizationsOf(tx, user.id) : [];
      if (!user || !organizations.some((o) => o.id === session.activeOrgId)) {
        await tx.update(schema.sessions).set({ revokedAt: sql`now()` }).where(eq(schema.sessions.id, session.id));
        return { error: 'session_expired' as const };
      }

      const next = await this.createSession(tx, user.id, session.activeOrgId, session.familyId, meta);
      await tx
        .update(schema.sessions)
        .set({ revokedAt: sql`now()`, replacedBy: next.id })
        .where(eq(schema.sessions.id, session.id));
      return { result: this.buildResult(user, organizations, session.activeOrgId, next) };
    });

    // Errors are thrown after the transaction so the family revocation above is committed.
    if ('error' in outcome) throw new UnauthorizedException({ code: outcome.error });
    return outcome.result;
  }

  async logout(rawToken: string | undefined): Promise<void> {
    if (!rawToken) return;
    await this.db.system((tx) =>
      tx
        .update(schema.sessions)
        .set({ revokedAt: sql`now()` })
        .where(and(eq(schema.sessions.refreshTokenHash, sha256(rawToken)), isNull(schema.sessions.revokedAt))),
    );
  }

  /** Moves the current session to another organization the user belongs to and issues a new access token. */
  async switchOrganization(ctx: RequestContext, orgId: string) {
    return this.db.system(async (tx) => {
      const organizations = await this.organizationsOf(tx, ctx.userId);
      if (!organizations.some((o) => o.id === orgId)) throw new ForbiddenException({ code: 'organization_not_accessible' });
      await tx.update(schema.sessions).set({ activeOrgId: orgId }).where(eq(schema.sessions.id, ctx.sessionId));
      return {
        accessToken: this.tokens.signAccess({ sub: ctx.userId, org: orgId, sid: ctx.sessionId }),
        accessTokenExpiresIn: this.tokens.accessTtlSeconds,
        currentOrganizationId: orgId,
      };
    });
  }

  async me(ctx: RequestContext) {
    const [user, organizations] = await this.db.system(async (tx) => {
      const [u] = await tx
        .select({ id: schema.users.id, email: schema.users.email, name: schema.users.name, locale: schema.users.locale })
        .from(schema.users)
        .where(eq(schema.users.id, ctx.userId));
      return [u, await this.organizationsOf(tx, ctx.userId)] as const;
    });
    return {
      user,
      organizations,
      currentOrganizationId: ctx.orgId,
      grants: ctx.grants.map((g) => ({ role: g.roleKey, propertyId: g.propertyId, permissions: [...g.permissions].sort() })),
    };
  }

  /** Always succeeds from the caller's view, so it cannot be used to discover accounts. */
  async requestPasswordReset(email: string, meta: ClientMeta): Promise<void> {
    await this.rateLimiter.consume('password-reset', email, 3, 60 * 60);
    await this.rateLimiter.consume('password-reset-ip', meta.ip ?? 'unknown', 20, 60 * 60);
    await this.db.system(async (tx) => {
      const [user] = await tx
        .select()
        .from(schema.users)
        .where(sql`lower(${schema.users.email}) = ${email}`);
      if (!user || user.status !== 'active') return;
      const token = randomToken();
      await tx.insert(schema.passwordResetTokens).values({
        userId: user.id,
        tokenHash: sha256(token),
        expiresAt: new Date(Date.now() + PASSWORD_RESET_TTL_MS),
      });
      await this.outbox.publish(tx, null, 'email.send', {
        to: user.email,
        template: 'password_reset',
        locale: user.locale,
        data: { name: user.name, link: `${this.config.APP_PUBLIC_URL}/reset-password?token=${token}` },
      });
    });
  }

  /** Sets a new password and signs the user out everywhere. */
  async confirmPasswordReset(rawToken: string, newPassword: string): Promise<void> {
    const passwordHash = await hashPassword(newPassword);
    const ok = await this.db.system(async (tx) => {
      const [token] = await tx
        .select()
        .from(schema.passwordResetTokens)
        .where(
          and(
            eq(schema.passwordResetTokens.tokenHash, sha256(rawToken)),
            isNull(schema.passwordResetTokens.usedAt),
            gt(schema.passwordResetTokens.expiresAt, sql`now()`),
          ),
        )
        .for('update');
      if (!token) return false;
      await tx.update(schema.passwordResetTokens).set({ usedAt: sql`now()` }).where(eq(schema.passwordResetTokens.id, token.id));
      await tx
        .update(schema.users)
        .set({ passwordHash, updatedAt: sql`now()` })
        .where(eq(schema.users.id, token.userId));
      await tx
        .update(schema.sessions)
        .set({ revokedAt: sql`now()` })
        .where(and(eq(schema.sessions.userId, token.userId), isNull(schema.sessions.revokedAt)));
      return true;
    });
    if (!ok) throw new UnauthorizedException({ code: 'invalid_or_expired_token' });
  }

  /** Issues tokens for a user who just accepted an invitation (called inside its transaction). */
  async issueForUser(tx: Tx, userId: string, orgId: string, meta: ClientMeta): Promise<AuthResult> {
    const [user] = await tx.select().from(schema.users).where(eq(schema.users.id, userId));
    const organizations = await this.organizationsOf(tx, userId);
    const session = await this.createSession(tx, userId, orgId, randomUUID(), meta);
    return this.buildResult(user, organizations, orgId, session);
  }

  // ── helpers ──────────────────────────────────────────────────────────────

  private async organizationsOf(tx: Tx, userId: string) {
    return tx
      .selectDistinct({ id: schema.organizations.id, name: schema.organizations.name, slug: schema.organizations.slug })
      .from(schema.memberships)
      .innerJoin(schema.organizations, eq(schema.organizations.id, schema.memberships.orgId))
      .where(and(eq(schema.memberships.userId, userId), eq(schema.organizations.status, 'active')))
      .orderBy(asc(schema.organizations.name));
  }

  private async createSession(tx: Tx, userId: string, orgId: string, familyId: string, meta: ClientMeta) {
    const refreshToken = randomToken();
    const expiresAt = new Date(Date.now() + this.tokens.refreshTtlMs);
    const [row] = await tx
      .insert(schema.sessions)
      .values({
        userId,
        activeOrgId: orgId,
        familyId,
        refreshTokenHash: sha256(refreshToken),
        expiresAt,
        ip: meta.ip,
        userAgent: meta.userAgent?.slice(0, 512) ?? null,
      })
      .returning({ id: schema.sessions.id });
    return { id: row.id, refreshToken, expiresAt };
  }

  private buildResult(
    user: typeof schema.users.$inferSelect,
    organizations: AuthResult['organizations'],
    orgId: string,
    session: { id: string; refreshToken: string; expiresAt: Date },
  ): AuthResult {
    return {
      accessToken: this.tokens.signAccess({ sub: user.id, org: orgId, sid: session.id }),
      accessTokenExpiresIn: this.tokens.accessTtlSeconds,
      refreshToken: session.refreshToken,
      refreshTokenExpiresAt: session.expiresAt,
      user: { id: user.id, email: user.email, name: user.name, locale: user.locale },
      organizations,
      currentOrganizationId: orgId,
    };
  }
}
