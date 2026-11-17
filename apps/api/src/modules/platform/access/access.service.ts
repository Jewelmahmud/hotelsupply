import { isPermission, type Permission } from '@hotel-os/shared';
import { Injectable } from '@nestjs/common';
import { eq } from 'drizzle-orm';
import { schema, type Tx } from '../../../infrastructure/database/database.module';
import type { MembershipGrant } from '../../../infrastructure/http/request-context';

@Injectable()
export class AccessService {
  /** Role grants of a user in the organization of the current tenant transaction. */
  async loadGrants(tx: Tx, userId: string): Promise<MembershipGrant[]> {
    const rows = await tx
      .select({
        membershipId: schema.memberships.id,
        propertyId: schema.memberships.propertyId,
        roleKey: schema.roles.key,
        permission: schema.rolePermissions.permission,
      })
      .from(schema.memberships)
      .innerJoin(schema.roles, eq(schema.roles.id, schema.memberships.roleId))
      .leftJoin(schema.rolePermissions, eq(schema.rolePermissions.roleId, schema.roles.id))
      .where(eq(schema.memberships.userId, userId));

    const byMembership = new Map<string, { roleKey: string; propertyId: string | null; permissions: Set<Permission> }>();
    for (const row of rows) {
      let grant = byMembership.get(row.membershipId);
      if (!grant) {
        grant = { roleKey: row.roleKey, propertyId: row.propertyId, permissions: new Set() };
        byMembership.set(row.membershipId, grant);
      }
      if (row.permission && isPermission(row.permission)) grant.permissions.add(row.permission);
    }
    return [...byMembership.values()];
  }
}
