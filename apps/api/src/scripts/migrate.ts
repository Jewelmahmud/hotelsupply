/**
 * Applies pending database migrations from apps/api/drizzle.
 *   dev:        pnpm --filter @hotel-os/api db:migrate
 *   production: node dist/scripts/migrate.js   (release step before starting the API)
 * Uses DATABASE_MIGRATION_URL (schema owner) when set, otherwise DATABASE_URL.
 */
import '../load-env';
import { resolve } from 'node:path';
import { baseEnvSchema, parseEnv } from '@hotel-os/shared';
import { drizzle } from 'drizzle-orm/node-postgres';
import { migrate } from 'drizzle-orm/node-postgres/migrator';
import { Pool } from 'pg';

/** Migrations run as the schema owner; falls back to DATABASE_URL when no separate URL is set. */
export const migrationEnvSchema = baseEnvSchema
  .pick({ DATABASE_URL: true })
  .extend({ DATABASE_MIGRATION_URL: baseEnvSchema.shape.DATABASE_URL.optional() });

export async function runMigrations(databaseUrl: string): Promise<void> {
  const pool = new Pool({ connectionString: databaseUrl, max: 1 });
  try {
    // Same relative path from src/scripts and dist/scripts.
    await migrate(drizzle(pool), { migrationsFolder: resolve(__dirname, '../../drizzle') });
  } finally {
    await pool.end();
  }
}

if (typeof require !== 'undefined' && require.main === module) {
  const env = parseEnv(migrationEnvSchema, process.env);
  runMigrations(env.DATABASE_MIGRATION_URL ?? env.DATABASE_URL)
    .then(() => console.log('Migrations applied.'))
    .catch((error: unknown) => {
      console.error(error);
      process.exit(1);
    });
}
