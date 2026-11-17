import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { baseEnvSchema, EnvValidationError, parseEnv } from './env';

const valid = {
  DATABASE_URL: 'postgres://u:p@localhost:5432/db',
  REDIS_URL: 'redis://localhost:6379',
};

describe('parseEnv', () => {
  it('applies defaults and accepts valid values', () => {
    const env = parseEnv(baseEnvSchema, valid);
    expect(env.NODE_ENV).toBe('development');
    expect(env.LOG_LEVEL).toBe('info');
    expect(env.SENTRY_DSN).toBeUndefined();
  });

  it('treats an empty SENTRY_DSN as not set', () => {
    expect(parseEnv(baseEnvSchema, { ...valid, SENTRY_DSN: '' }).SENTRY_DSN).toBeUndefined();
  });

  it('lists every invalid variable', () => {
    try {
      parseEnv(baseEnvSchema, { DATABASE_URL: 'mysql://x', REDIS_URL: undefined });
      expect.unreachable();
    } catch (e) {
      expect(e).toBeInstanceOf(EnvValidationError);
      const issues = (e as EnvValidationError).issues.join('\n');
      expect(issues).toContain('DATABASE_URL');
      expect(issues).toContain('REDIS_URL');
    }
  });

  it('supports app-specific extensions', () => {
    const schema = baseEnvSchema.extend({ API_PORT: z.coerce.number().int().default(3000) });
    expect(parseEnv(schema, { ...valid, API_PORT: '4000' }).API_PORT).toBe(4000);
  });
});
