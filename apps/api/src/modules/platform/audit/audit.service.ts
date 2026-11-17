import { Injectable } from '@nestjs/common';
import { schema, type Tx } from '../../../infrastructure/database/database.module';

/** Who did it. A RequestContext satisfies this; system actions pass userId: null. */
export type AuditActor = { orgId: string; userId: string | null; ip: string | null; requestId: string | null };

export type AuditEntry = {
  action: string;
  entityType: string;
  entityId?: string | null;
  propertyId?: string | null;
  before?: unknown;
  after?: unknown;
};

/**
 * Writes the append-only audit log inside the caller's transaction, so the log entry
 * commits or rolls back together with the change it describes.
 */
@Injectable()
export class AuditService {
  async record(tx: Tx, ctx: AuditActor, entry: AuditEntry) {
    await tx.insert(schema.auditLog).values({
      orgId: ctx.orgId,
      userId: ctx.userId,
      propertyId: entry.propertyId ?? null,
      action: entry.action,
      entityType: entry.entityType,
      entityId: entry.entityId ?? null,
      before: entry.before ?? null,
      after: entry.after ?? null,
      ip: ctx.ip,
      requestId: ctx.requestId,
    });
  }
}
