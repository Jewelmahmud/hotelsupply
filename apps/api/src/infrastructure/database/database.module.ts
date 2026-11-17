import { Global, Inject, Module, OnApplicationShutdown } from '@nestjs/common';
import { Pool } from 'pg';
import { API_CONFIG } from '../../config/config.module';
import type { ApiEnv } from '../../config/env';

export const PG_POOL = Symbol('PG_POOL');

/**
 * Low-level PostgreSQL connection pool.
 * Sprint 2 adds Drizzle ORM and the per-request tenant transaction (SET LOCAL app.org_id) on top.
 */
@Global()
@Module({
  providers: [
    {
      provide: PG_POOL,
      inject: [API_CONFIG],
      useFactory: (config: ApiEnv) =>
        new Pool({
          connectionString: config.DATABASE_URL,
          max: 10,
          idleTimeoutMillis: 30_000,
          connectionTimeoutMillis: 5_000,
        }),
    },
  ],
  exports: [PG_POOL],
})
export class DatabaseModule implements OnApplicationShutdown {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  async onApplicationShutdown(): Promise<void> {
    await this.pool.end();
  }
}
