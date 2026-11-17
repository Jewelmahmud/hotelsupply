import { EnvValidationError } from '@hotel-os/shared';
import { describe, expect, it } from 'vitest';
import { loadApiEnv } from './env';

const valid = {
  DATABASE_URL: 'postgres://u:p@localhost:5432/db',
  REDIS_URL: 'redis://localhost:6379',
  JWT_ACCESS_SECRET: 'x'.repeat(40),
  S3_ENDPOINT: 'http://localhost:9000',
  S3_ACCESS_KEY_ID: 'k',
  S3_SECRET_ACCESS_KEY: 's',
  S3_BUCKET_DOCUMENTS: 'docs-bucket',
  S3_BUCKET_MEDIA: 'media-bucket',
};

describe('loadApiEnv', () => {
  it('parses a valid configuration with defaults', () => {
    const env = loadApiEnv(valid);
    expect(env.API_PORT).toBe(4000);
    expect(env.CORS_ORIGINS).toEqual(['http://localhost:3001']);
    expect(env.JWT_ACCESS_TTL_SECONDS).toBe(900);
    expect(env.S3_FORCE_PATH_STYLE).toBe(true);
    expect(env.PLATFORM_ADMIN_API_KEY).toBeUndefined();
  });

  it('refuses a short platform admin key', () => {
    expect(() => loadApiEnv({ ...valid, PLATFORM_ADMIN_API_KEY: 'short' })).toThrow(/PLATFORM_ADMIN_API_KEY/);
  });

  it('splits multiple CORS origins', () => {
    const env = loadApiEnv({ ...valid, CORS_ORIGINS: 'https://a.test, https://b.test' });
    expect(env.CORS_ORIGINS).toEqual(['https://a.test', 'https://b.test']);
  });

  it('refuses to start without a JWT secret', () => {
    expect(() => loadApiEnv({ ...valid, JWT_ACCESS_SECRET: undefined })).toThrow(EnvValidationError);
  });

  it('refuses a short JWT secret', () => {
    expect(() => loadApiEnv({ ...valid, JWT_ACCESS_SECRET: 'short' })).toThrow(/at least 32/);
  });

  it('refuses the example secret in production', () => {
    expect(() =>
      loadApiEnv({
        ...valid,
        NODE_ENV: 'production',
        JWT_ACCESS_SECRET: 'change-me-local-dev-secret-at-least-32-chars',
      }),
    ).toThrow(/production/);
  });
});
