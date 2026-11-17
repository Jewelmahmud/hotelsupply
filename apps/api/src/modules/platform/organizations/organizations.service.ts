import { SYSTEM_ROLES, UI_LOCALES } from '@hotel-os/shared';
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { eq, sql } from 'drizzle-orm';
import { z } from 'zod';
import { DatabaseService, schema, type Tx } from '../../../infrastructure/database/database.module';
import type { RequestContext } from '../../../infrastructure/http/request-context';
import { AuditService } from '../audit/audit.service';
import { emailSchema, hashPassword, passwordSchema } from '../auth/crypto';
import { propertyInputSchema } from '../properties/properties.service';

export const createOrganizationSchema = z.object({
  name: z.string().trim().min(2).max(200),
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'lowercase letters, digits and dashes')
    .max(63),
  defaultLocale: z.enum(UI_LOCALES).default('de'),
  owner: z.object({
    email: emailSchema,
    name: z.string().trim().min(1).max(200),
    /** Required when the owner has no Hotel OS account yet. */
    password: passwordSchema.optional(),
    locale: z.enum(UI_LOCALES).default('de'),
  }),
  properties: z.array(propertyInputSchema).max(50).default([]),
});
export type CreateOrganizationInput = z.infer<typeof createOrganizationSchema>;

export const updateOrganizationSchema = z
  .object({
    name: z.string().trim().min(2).max(200),
    defaultLocale: z.enum(UI_LOCALES),
  })
  .partial();

@Injectable()
export class OrganizationsService {
  constructor(
    private readonly db: DatabaseService,
    private readonly audit: AuditService,
  ) {}

  /**
   * Onboards a new tenant: organization, system roles, owner membership and initial properties.
   * Runs in system context because the organization does not exist yet.
   */
  async create(input: CreateOrganizationInput) {
    const passwordHash = input.owner.password ? await hashPassword(input.owner.password) : null;

    return this.db.system(async (tx) => {
      const [existingSlug] = await tx
        .select({ id: schema.organizations.id })
        .from(schema.organizations)
        .where(eq(schema.organizations.slug, input.slug));
      if (existingSlug) throw new ConflictException({ code: 'slug_taken' });

      const [org] = await tx
        .insert(schema.organizations)
        .values({ name: input.name, slug: input.slug, defaultLocale: input.defaultLocale })
        .returning();

      const roleIds = await this.createSystemRoles(tx, org.id);
      const owner = await this.findOrCreateUser(tx, input.owner, passwordHash);

      await tx.insert(schema.memberships).values({ orgId: org.id, userId: owner.id, roleId: roleIds.owner, propertyId: null });

      const createdProperties = input.properties.length
        ? await tx
            .insert(schema.properties)
            .values(input.properties.map((p) => ({ ...p, orgId: org.id })))
            .returning()
        : [];

      await this.audit.record(
        tx,
        { orgId: org.id, userId: null, ip: null, requestId: null },
        { action: 'organization.created', entityType: 'organization', entityId: org.id, after: { name: org.name, slug: org.slug } },
      );

      return { organization: org, owner: { id: owner.id, email: owner.email }, properties: createdProperties, roleIds };
    });
  }

  async getCurrent(ctx: RequestContext) {
    return this.db.tenant(ctx.tenant, async (tx) => {
      const [org] = await tx.select().from(schema.organizations).where(eq(schema.organizations.id, ctx.orgId));
      if (!org) throw new NotFoundException();
      return org;
    });
  }

  async updateCurrent(ctx: RequestContext, input: z.infer<typeof updateOrganizationSchema>) {
    return this.db.tenant(ctx.tenant, async (tx) => {
      const [before] = await tx.select().from(schema.organizations).where(eq(schema.organizations.id, ctx.orgId));
      const [after] = await tx
        .update(schema.organizations)
        .set({ ...input, updatedAt: sql`now()` })
        .where(eq(schema.organizations.id, ctx.orgId))
        .returning();
      await this.audit.record(tx, ctx, {
        action: 'organization.updated',
        entityType: 'organization',
        entityId: ctx.orgId,
        before: { name: before.name, defaultLocale: before.defaultLocale },
        after: { name: after.name, defaultLocale: after.defaultLocale },
      });
      return after;
    });
  }

  private async createSystemRoles(tx: Tx, orgId: string): Promise<Record<string, string>> {
    const ids: Record<string, string> = {};
    for (const def of SYSTEM_ROLES) {
      const [role] = await tx
        .insert(schema.roles)
        .values({ orgId, key: def.key, name: def.name, isSystem: true })
        .returning({ id: schema.roles.id });
      ids[def.key] = role.id;
      if (def.permissions.length) {
        await tx
          .insert(schema.rolePermissions)
          .values(def.permissions.map((permission) => ({ roleId: role.id, orgId, permission })));
      }
    }
    return ids;
  }

  private async findOrCreateUser(tx: Tx, owner: CreateOrganizationInput['owner'], passwordHash: string | null) {
    const [existing] = await tx
      .select()
      .from(schema.users)
      .where(sql`lower(${schema.users.email}) = ${owner.email}`);
    if (existing) return existing;
    if (!passwordHash) throw new ConflictException({ code: 'owner_password_required' });
    const [created] = await tx
      .insert(schema.users)
      .values({ email: owner.email, name: owner.name, passwordHash, locale: owner.locale })
      .returning();
    return created;
  }
}
