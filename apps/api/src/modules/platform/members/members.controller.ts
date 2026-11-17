import { Controller, Get, Query } from '@nestjs/common';
import { and, asc, desc, eq, isNull, lt, or, type SQL } from 'drizzle-orm';
import { z } from 'zod';
import { DatabaseService, schema } from '../../../infrastructure/database/database.module';
import { Ctx, Requires, type RequestContext } from '../../../infrastructure/http/request-context';
import { ZodPipe } from '../../../infrastructure/http/zod-pipe';

const auditQuerySchema = z.object({
  limit: z.coerce.number().int().min(1).max(200).default(50),
  /** Cursor: return entries older than this entry id (UUIDv7 ids are time ordered). */
  before: z.string().uuid().optional(),
  entityType: z.string().max(64).optional(),
});

/**
 * Read-only views of people, roles and the audit trail of the current organization.
 * Callers with an organization-wide grant see everything; property-level managers see only
 * their selected property (X-Property-Id) — @Requires already checked that scope.
 */
function propertyScope(ctx: RequestContext, permission: 'user.view' | 'audit.view'): string | null {
  return ctx.can(permission, null) ? null : ctx.propertyId;
}

@Controller()
export class MembersController {
  constructor(private readonly db: DatabaseService) {}

  @Get('members')
  @Requires('user.view')
  members(@Ctx() ctx: RequestContext) {
    const scope = propertyScope(ctx, 'user.view');
    return this.db.tenant(ctx.tenant, async (tx) => {
      const rows = await tx
        .select({
          membershipId: schema.memberships.id,
          propertyId: schema.memberships.propertyId,
          roleKey: schema.roles.key,
          userId: schema.users.id,
          name: schema.users.name,
          email: schema.users.email,
          status: schema.users.status,
        })
        .from(schema.memberships)
        .innerJoin(schema.users, eq(schema.users.id, schema.memberships.userId))
        .innerJoin(schema.roles, eq(schema.roles.id, schema.memberships.roleId))
        .where(scope ? or(eq(schema.memberships.propertyId, scope), isNull(schema.memberships.propertyId)) : undefined)
        .orderBy(asc(schema.users.name));

      const byUser = new Map<string, { id: string; name: string; email: string; status: string; memberships: { id: string; role: string; propertyId: string | null }[] }>();
      for (const r of rows) {
        const entry = byUser.get(r.userId) ?? { id: r.userId, name: r.name, email: r.email, status: r.status, memberships: [] };
        entry.memberships.push({ id: r.membershipId, role: r.roleKey, propertyId: r.propertyId });
        byUser.set(r.userId, entry);
      }
      return [...byUser.values()];
    });
  }

  @Get('roles')
  @Requires('user.view')
  roles(@Ctx() ctx: RequestContext) {
    return this.db.tenant(ctx.tenant, async (tx) => {
      const rows = await tx
        .select({ id: schema.roles.id, key: schema.roles.key, name: schema.roles.name, isSystem: schema.roles.isSystem, permission: schema.rolePermissions.permission })
        .from(schema.roles)
        .leftJoin(schema.rolePermissions, eq(schema.rolePermissions.roleId, schema.roles.id))
        .orderBy(asc(schema.roles.key));
      const byRole = new Map<string, { id: string; key: string; name: unknown; isSystem: boolean; permissions: string[] }>();
      for (const r of rows) {
        const entry = byRole.get(r.id) ?? { id: r.id, key: r.key, name: r.name, isSystem: r.isSystem, permissions: [] };
        if (r.permission) entry.permissions.push(r.permission);
        byRole.set(r.id, entry);
      }
      return [...byRole.values()];
    });
  }

  @Get('audit-log')
  @Requires('audit.view')
  auditLog(@Ctx() ctx: RequestContext, @Query(new ZodPipe(auditQuerySchema)) query: z.infer<typeof auditQuerySchema>) {
    const scope = propertyScope(ctx, 'audit.view');
    const conditions: (SQL | undefined)[] = [
      query.before ? lt(schema.auditLog.id, query.before) : undefined,
      query.entityType ? eq(schema.auditLog.entityType, query.entityType) : undefined,
      scope ? eq(schema.auditLog.propertyId, scope) : undefined,
    ];
    return this.db.tenant(ctx.tenant, (tx) =>
      tx
        .select()
        .from(schema.auditLog)
        .where(and(...conditions))
        .orderBy(desc(schema.auditLog.id))
        .limit(query.limit),
    );
  }
}
