import { baseEnvSchema, parseEnv } from '@hotel-os/shared';
import { z } from 'zod';

const booleanString = z
  .enum(['true', 'false', '1', '0'])
  .transform((v) => v === 'true' || v === '1');

export const apiEnvSchema = baseEnvSchema
  .extend({
    API_PORT: z.coerce.number().int().positive().default(4000),
    CORS_ORIGINS: z
      .string()
      .default('http://localhost:3001')
      .transform((v) =>
        v
          .split(',')
          .map((o) => o.trim())
          .filter(Boolean),
      ),
    /** Base URL of the web app, used in e-mail links (invitations, password reset). */
    APP_PUBLIC_URL: z.string().url().default('http://localhost:3001'),

    JWT_ACCESS_SECRET: z.string().min(32, 'must be at least 32 characters'),
    JWT_ACCESS_TTL_SECONDS: z.coerce.number().int().min(60).max(3600).default(900),
    REFRESH_TOKEN_TTL_DAYS: z.coerce.number().int().min(1).max(90).default(30),

    /** Enables POST /api/v1/platform/organizations (internal onboarding). Unset = disabled. */
    PLATFORM_ADMIN_API_KEY: z
      .string()
      .optional()
      .transform((v) => (v ? v : undefined))
      .pipe(z.string().min(32, 'must be at least 32 characters').optional()),

    // Object storage: Cloudflare R2 in staging/production, S3Mock locally.
    S3_ENDPOINT: z.string().url(),
    S3_REGION: z.string().default('auto'),
    S3_ACCESS_KEY_ID: z.string().min(1),
    S3_SECRET_ACCESS_KEY: z.string().min(1),
    S3_BUCKET_DOCUMENTS: z.string().min(3),
    S3_BUCKET_MEDIA: z.string().min(3),
    S3_FORCE_PATH_STYLE: booleanString.default('true'),
  })
  .superRefine((env, ctx) => {
    if (env.NODE_ENV === 'production' && env.JWT_ACCESS_SECRET.includes('change-me')) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['JWT_ACCESS_SECRET'],
        message: 'the example secret must not be used in production',
      });
    }
  });

export type ApiEnv = z.infer<typeof apiEnvSchema>;

export function loadApiEnv(source: Record<string, string | undefined> = process.env): ApiEnv {
  return parseEnv(apiEnvSchema, source);
}
