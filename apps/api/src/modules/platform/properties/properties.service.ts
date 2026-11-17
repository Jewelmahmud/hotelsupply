import { UI_LOCALES } from '@hotel-os/shared';
import { ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { asc, eq, inArray, sql } from 'drizzle-orm';
import { z } from 'zod';
import { DatabaseService, schema } from '../../../infrastructure/database/database.module';
import type { RequestContext } from '../../../infrastructure/http/request-context';
import { AuditService } from '../audit/audit.service';

const timeOfDay = z.string().regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/, 'HH:MM');

function isValidTimezone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat('en', { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

export const propertyInputSchema = z.object({
  code: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z0-9]{2,8}$/, '2–8 letters or digits'),
  name: z.string().trim().min(2).max(200),
  countryCode: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{2}$/),
  timezone: z.string().refine(isValidTimezone, 'unknown IANA timezone'),
  currency: z
    .string()
    .trim()
    .toUpperCase()
    .regex(/^[A-Z]{3}$/),
  defaultLocale: z.enum(UI_LOCALES).default('de'),
  checkInTime: timeOfDay.default('15:00'),
  checkOutTime: timeOfDay.default('11:00'),
});
export type PropertyInput = z.infer<typeof propertyInputSchema>;

export const updatePropertySchema = propertyInputSchema
  .omit({ code: true })
  .partial()
  .extend({ isActive: z.boolean().optional() });

@Injectable()
export class PropertiesService {
  constructor(
    private readonly db: DatabaseService,
    private readonly audit: AuditService,
  ) {}

  /** Properties the caller may view. */
  async list(ctx: RequestContext) {
    const scope = ctx.propertiesWith('property.view');
    if (scope !== 'all' && scope.length === 0) return [];
    return this.db.tenant(ctx.tenant, (tx) =>
      tx
        .select()
        .from(schema.properties)
        .where(scope === 'all' ? undefined : inArray(schema.properties.id, scope))
        .orderBy(asc(schema.properties.name)),
    );
  }

  async get(ctx: RequestContext, id: string) {
    if (!ctx.can('property.view', id)) throw new NotFoundException();
    const [row] = await this.db.tenant(ctx.tenant, (tx) =>
      tx.select().from(schema.properties).where(eq(schema.properties.id, id)),
    );
    if (!row) throw new NotFoundException();
    return row;
  }

  /** Creating a property is an organization-level decision. */
  async create(ctx: RequestContext, input: PropertyInput) {
    if (!ctx.can('property.manage', null)) throw new ForbiddenException({ code: 'forbidden', missing: ['property.manage'] });
    return this.db.tenant(ctx.tenant, async (tx) => {
      const [dupe] = await tx
        .select({ id: schema.properties.id })
        .from(schema.properties)
        .where(eq(schema.properties.code, input.code));
      if (dupe) throw new ConflictException({ code: 'property_code_taken' });
      const [row] = await tx
        .insert(schema.properties)
        .values({ ...input, orgId: ctx.orgId })
        .returning();
      await this.audit.record(tx, ctx, {
        action: 'property.created',
        entityType: 'property',
        entityId: row.id,
        propertyId: row.id,
        after: row,
      });
      return row;
    });
  }

  async update(ctx: RequestContext, id: string, input: z.infer<typeof updatePropertySchema>) {
    if (!ctx.can('property.manage', id)) throw new ForbiddenException({ code: 'forbidden', missing: ['property.manage'] });
    return this.db.tenant(ctx.tenant, async (tx) => {
      const [before] = await tx.select().from(schema.properties).where(eq(schema.properties.id, id));
      if (!before) throw new NotFoundException();
      const [after] = await tx
        .update(schema.properties)
        .set({ ...input, updatedAt: sql`now()` })
        .where(eq(schema.properties.id, id))
        .returning();
      await this.audit.record(tx, ctx, {
        action: 'property.updated',
        entityType: 'property',
        entityId: id,
        propertyId: id,
        before,
        after,
      });
      return after;
    });
  }
}
