import { isPermission } from '@hotel-os/shared';
import {
  BadRequestException,
  ForbiddenException,
  Inject,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { and, eq, gt, isNull, sql } from 'drizzle-orm';
import { z } from 'zod';
import { API_CONFIG } from '../../../config/config.module';
import type { ApiEnv } from '../../../config/env';
import { DatabaseService, schema, type Tx } from '../../../infrastructure/database/database.module';
import type { RequestContext } from '../../../infrastructure/http/request-context';
import { RateLimiter } from '../../../infrastructure/redis/redis.module';
import { AuditService } from '../audit/audit.service';
import { type AuthResult, AuthService, type ClientMeta } from '../auth/auth.service';
import { emailSchema, hashPassword, passwordSchema, randomToken, sha256, verifyPassword } from '../auth/crypto';
import { OutboxService } from '../outbox/outbox.service';

const INVITATION_TTL_MS = 7 * 24 * 60 * 60 * 1000;

export const createInvitationSchema = z.object({
  email: emailSchema,
  roleKey: z.string().min(1).max(64),
  /** Omit for an organization-wide role (all properties). */
  propertyId: z.string().uuid().nullable().default(null),
});

export const acceptInvitationSchema = z.object({
  /** Required when the invited e-mail has no account yet. */
  name: z.string().trim().min(1).max(200).optional(),
  /** New password for a new account, or the existing account's password. */
  password: passwordSchema,
});

@Injectable()
export class InvitationsService {
  constructor(
    @Inject(API_CONFIG) private readonly config: ApiEnv,
    private readonly db: DatabaseService,
    private readonly audit: AuditService,
    private readonly outbox: OutboxService,
    private readonly auth: AuthService,
    private readonly rateLimiter: RateLimiter,
  ) {}

  async create(ctx: RequestContext, input: z.infer<typeof createInvitationSchema>) {
    if (!ctx.can('user.invite', input.propertyId)) {
      throw new ForbiddenException({ code: 'forbidden', missing: ['user.invite'] });
    }
    await this.rateLimiter.consume('invitations', ctx.userId, 100, 60 * 60);

    return this.db.tenant(ctx.tenant, async (tx) => {
      const [role] = await tx.select().from(schema.roles).where(eq(schema.roles.key, input.roleKey));
      if (!role) throw new BadRequestException({ code: 'unknown_role' });

      // Nobody can hand out more than they have: every permission of the role must be
      // held by the inviter at the same scope.
      const rolePermissions = await tx
        .select({ permission: schema.rolePermissions.permission })
        .from(schema.rolePermissions)
        .where(eq(schema.rolePermissions.roleId, role.id));
      const exceeding = rolePermissions
        .map((r) => r.permission)
        .filter((p) => !isPermission(p) || !ctx.can(p, input.propertyId));
      if (exceeding.length) throw new ForbiddenException({ code: 'role_exceeds_own_permissions', permissions: exceeding });

      let propertyName: string | null = null;
      if (input.propertyId) {
        const [property] = await tx
          .select({ name: schema.properties.name })
          .from(schema.properties)
          .where(eq(schema.properties.id, input.propertyId));
        if (!property) throw new BadRequestException({ code: 'unknown_property' });
        propertyName = property.name;
      }

      const [org] = await tx
        .select({ name: schema.organizations.name, defaultLocale: schema.organizations.defaultLocale })
        .from(schema.organizations)
        .where(eq(schema.organizations.id, ctx.orgId));

      const token = randomToken();
      const [invitation] = await tx
        .insert(schema.invitations)
        .values({
          orgId: ctx.orgId,
          email: input.email,
          roleId: role.id,
          propertyId: input.propertyId,
          tokenHash: sha256(token),
          invitedBy: ctx.userId,
          expiresAt: new Date(Date.now() + INVITATION_TTL_MS),
        })
        .returning();

      await this.outbox.publish(tx, ctx.orgId, 'email.send', {
        to: input.email,
        template: 'invitation',
        locale: org.defaultLocale,
        data: {
          organization: org.name,
          role: role.name[org.defaultLocale as 'de'] ?? role.name.en ?? role.key,
          property: propertyName ?? '',
          link: `${this.config.APP_PUBLIC_URL}/invite?token=${token}`,
        },
      });
      await this.audit.record(tx, ctx, {
        action: 'invitation.created',
        entityType: 'invitation',
        entityId: invitation.id,
        propertyId: input.propertyId,
        after: { email: input.email, role: role.key, propertyId: input.propertyId },
      });

      return {
        id: invitation.id,
        email: invitation.email,
        role: role.key,
        propertyId: invitation.propertyId,
        expiresAt: invitation.expiresAt,
      };
    });
  }

  /** Public: what the invitation link shows before the person accepts. */
  async preview(rawToken: string) {
    return this.db.system(async (tx) => {
      const found = await this.findValid(tx, rawToken);
      if (!found) throw new NotFoundException({ code: 'invitation_not_found' });
      const [existingUser] = await tx
        .select({ id: schema.users.id })
        .from(schema.users)
        .where(sql`lower(${schema.users.email}) = ${found.invitation.email}`);
      return {
        email: found.invitation.email,
        organization: found.organization,
        role: { key: found.role.key, name: found.role.name },
        propertyId: found.invitation.propertyId,
        expiresAt: found.invitation.expiresAt,
        accountExists: Boolean(existingUser),
      };
    });
  }

  /** Public: accepts the invitation, creating the account if needed, and signs the person in. */
  async accept(rawToken: string, input: z.infer<typeof acceptInvitationSchema>, meta: ClientMeta): Promise<AuthResult> {
    await this.rateLimiter.consume('invitation-accept', meta.ip ?? 'unknown', 20, 15 * 60);
    const newPasswordHash = await hashPassword(input.password);

    return this.db.system(async (tx) => {
      const found = await this.findValid(tx, rawToken, true);
      if (!found) throw new NotFoundException({ code: 'invitation_not_found' });
      const { invitation } = found;

      let [user] = await tx
        .select()
        .from(schema.users)
        .where(sql`lower(${schema.users.email}) = ${invitation.email}`);
      if (user) {
        if (!user.passwordHash || !(await verifyPassword(user.passwordHash, input.password))) {
          throw new UnauthorizedException({ code: 'invalid_credentials' });
        }
      } else {
        if (!input.name) throw new BadRequestException({ code: 'name_required' });
        [user] = await tx
          .insert(schema.users)
          .values({ email: invitation.email, name: input.name, passwordHash: newPasswordHash })
          .returning();
      }

      // onConflictDoNothing: the same role at the same scope may already exist; accepting is then a no-op.
      await tx
        .insert(schema.memberships)
        .values({ orgId: invitation.orgId, userId: user.id, roleId: invitation.roleId, propertyId: invitation.propertyId })
        .onConflictDoNothing();
      await tx
        .update(schema.invitations)
        .set({ acceptedAt: sql`now()` })
        .where(eq(schema.invitations.id, invitation.id));
      await this.audit.record(
        tx,
        { orgId: invitation.orgId, userId: user.id, ip: meta.ip, requestId: null },
        {
          action: 'invitation.accepted',
          entityType: 'invitation',
          entityId: invitation.id,
          propertyId: invitation.propertyId,
          after: { userId: user.id, roleId: invitation.roleId },
        },
      );
      return this.auth.issueForUser(tx, user.id, invitation.orgId, meta);
    });
  }

  private async findValid(tx: Tx, rawToken: string, forUpdate = false) {
    const query = tx
      .select({ invitation: schema.invitations, role: schema.roles, organization: { id: schema.organizations.id, name: schema.organizations.name } })
      .from(schema.invitations)
      .innerJoin(schema.roles, eq(schema.roles.id, schema.invitations.roleId))
      .innerJoin(schema.organizations, eq(schema.organizations.id, schema.invitations.orgId))
      .where(
        and(
          eq(schema.invitations.tokenHash, sha256(rawToken)),
          isNull(schema.invitations.acceptedAt),
          gt(schema.invitations.expiresAt, sql`now()`),
          eq(schema.organizations.status, 'active'),
        ),
      );
    const [row] = forUpdate ? await query.for('update', { of: schema.invitations }) : await query;
    return row;
  }
}
