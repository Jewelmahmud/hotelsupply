import { randomUUID } from 'node:crypto';
import { BadRequestException, ConflictException, ForbiddenException, Injectable, NotFoundException } from '@nestjs/common';
import { and, desc, eq, inArray, sql } from 'drizzle-orm';
import { z } from 'zod';
import { DatabaseService, schema } from '../../infrastructure/database/database.module';
import type { RequestContext } from '../../infrastructure/http/request-context';
import { type BucketKind, StorageService } from '../../infrastructure/storage/storage.module';
import { AuditService } from '../platform';

const MB = 1024 * 1024;

/** What each bucket accepts. Extend per module needs (e.g. audio for voice messages in Team Hub). */
const BUCKET_RULES: Record<BucketKind, { maxBytes: number; types: RegExp }> = {
  documents: {
    maxBytes: 25 * MB,
    types:
      /^(application\/pdf|image\/(jpeg|png|webp|heic)|text\/csv|application\/vnd\.openxmlformats-officedocument\.(spreadsheetml\.sheet|wordprocessingml\.document))$/,
  },
  media: { maxBytes: 50 * MB, types: /^(image\/(jpeg|png|webp|heic|gif)|video\/(mp4|quicktime)|audio\/(mpeg|mp4|ogg|webm|aac))$/ },
};

export const createUploadSchema = z.object({
  bucket: z.enum(['documents', 'media']),
  /** Omit for organization-level files (e.g. group SOPs). */
  propertyId: z.string().uuid().nullable().default(null),
  filename: z.string().trim().min(1).max(255),
  contentType: z.string().trim().toLowerCase().max(127),
  sizeBytes: z.number().int().positive(),
});
export type CreateUploadInput = z.infer<typeof createUploadSchema>;

export const listFilesSchema = z.object({ propertyId: z.string().uuid().optional() });

/** Keeps keys readable and safe: letters, digits, dot, dash, underscore. */
function safeName(filename: string): string {
  const cleaned = filename
    .normalize('NFKD')
    .replace(/[^\w.-]+/g, '_')
    .replace(/_+/g, '_')
    .slice(-120);
  return cleaned || 'file';
}

/**
 * File metadata in PostgreSQL, bytes in Cloudflare R2. Upload is two steps:
 * 1) createUpload → presigned PUT URL, row in `pending`; 2) complete → verified against R2.
 * Object keys always start with org/<orgId>/<propertyId | _org>/ so a tenant's files can be
 * exported or deleted as one prefix.
 */
@Injectable()
export class FilesService {
  constructor(
    private readonly db: DatabaseService,
    private readonly storage: StorageService,
    private readonly audit: AuditService,
  ) {}

  async createUpload(ctx: RequestContext, input: CreateUploadInput) {
    if (!ctx.can('file.upload', input.propertyId)) throw new ForbiddenException({ code: 'forbidden', missing: ['file.upload'] });
    const rules = BUCKET_RULES[input.bucket];
    if (!rules.types.test(input.contentType)) throw new BadRequestException({ code: 'content_type_not_allowed' });
    if (input.sizeBytes > rules.maxBytes) throw new BadRequestException({ code: 'file_too_large', maxBytes: rules.maxBytes });

    const now = new Date();
    const objectKey = [
      'org',
      ctx.orgId,
      input.propertyId ?? '_org',
      now.getUTCFullYear(),
      String(now.getUTCMonth() + 1).padStart(2, '0'),
      `${randomUUID()}-${safeName(input.filename)}`,
    ].join('/');

    const file = await this.db.tenant(ctx.tenant, async (tx) => {
      if (input.propertyId) {
        const [property] = await tx
          .select({ id: schema.properties.id })
          .from(schema.properties)
          .where(eq(schema.properties.id, input.propertyId));
        if (!property) throw new BadRequestException({ code: 'unknown_property' });
      }
      const [row] = await tx
        .insert(schema.files)
        .values({
          orgId: ctx.orgId,
          propertyId: input.propertyId,
          bucket: input.bucket,
          objectKey,
          filename: input.filename,
          contentType: input.contentType,
          sizeBytes: input.sizeBytes,
          uploadedBy: ctx.userId,
        })
        .returning();
      return row;
    });

    const expiresIn = 600;
    const uploadUrl = await this.storage.presignUpload(input.bucket, objectKey, input.contentType, expiresIn);
    return {
      file: this.present(file),
      upload: { method: 'PUT', url: uploadUrl, headers: { 'Content-Type': input.contentType }, expiresIn },
    };
  }

  async complete(ctx: RequestContext, id: string) {
    return this.db.tenant(ctx.tenant, async (tx) => {
      const [file] = await tx.select().from(schema.files).where(eq(schema.files.id, id)).for('update');
      if (!file || !ctx.can('file.upload', file.propertyId)) throw new NotFoundException();
      if (file.status === 'uploaded') return this.present(file);

      const stored = await this.storage.head(file.bucket, file.objectKey);
      if (!stored) throw new ConflictException({ code: 'upload_missing' });
      if (stored.size !== file.sizeBytes) throw new ConflictException({ code: 'size_mismatch', expected: file.sizeBytes, actual: stored.size });

      const [updated] = await tx
        .update(schema.files)
        .set({ status: 'uploaded', uploadedAt: sql`now()` })
        .where(eq(schema.files.id, id))
        .returning();
      await this.audit.record(tx, ctx, {
        action: 'file.uploaded',
        entityType: 'file',
        entityId: id,
        propertyId: file.propertyId,
        after: { filename: file.filename, bucket: file.bucket, sizeBytes: file.sizeBytes },
      });
      return this.present(updated);
    });
  }

  async downloadUrl(ctx: RequestContext, id: string) {
    const [file] = await this.db.tenant(ctx.tenant, (tx) => tx.select().from(schema.files).where(eq(schema.files.id, id)));
    if (!file || file.status !== 'uploaded' || !ctx.can('file.view', file.propertyId)) throw new NotFoundException();
    const expiresIn = 300;
    return { url: await this.storage.presignDownload(file.bucket, file.objectKey, file.filename, expiresIn), expiresIn };
  }

  async list(ctx: RequestContext, propertyId: string | undefined) {
    const scope = ctx.propertiesWith('file.view');
    if (propertyId && !ctx.can('file.view', propertyId)) throw new ForbiddenException({ code: 'forbidden', missing: ['file.view'] });
    if (!propertyId && scope !== 'all' && scope.length === 0) return [];

    const where = propertyId
      ? eq(schema.files.propertyId, propertyId)
      : scope === 'all'
        ? undefined
        : inArray(schema.files.propertyId, scope);
    const rows = await this.db.tenant(ctx.tenant, (tx) =>
      tx
        .select()
        .from(schema.files)
        .where(and(eq(schema.files.status, 'uploaded'), where))
        .orderBy(desc(schema.files.createdAt))
        .limit(200),
    );
    return rows.map((f) => this.present(f));
  }

  private present(file: typeof schema.files.$inferSelect) {
    return {
      id: file.id,
      propertyId: file.propertyId,
      bucket: file.bucket,
      filename: file.filename,
      contentType: file.contentType,
      sizeBytes: file.sizeBytes,
      status: file.status,
      uploadedAt: file.uploadedAt,
      createdAt: file.createdAt,
    };
  }
}
