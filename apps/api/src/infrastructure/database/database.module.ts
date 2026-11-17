import { assertRlsEnforced } from '@hotel-os/shared/node';
import { Global, Inject, Module, type OnApplicationShutdown, type OnModuleInit } from '@nestjs/common';
import { Pool } from 'pg';
import { API_CONFIG } from '../../config/config.module';
import type { ApiEnv } from '../../config/env';
import { DatabaseService } from './database.service';
import { PG_POOL } from './tokens';

export { PG_POOL } from './tokens';
export { DatabaseService, type Db, type TenantContext, type Tx } from './database.service';
export * as schema from './schema';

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
    DatabaseService,
  ],
  exports: [PG_POOL, DatabaseService],
})
export class DatabaseModule implements OnModuleInit, OnApplicationShutdown {
  constructor(@Inject(PG_POOL) private readonly pool: Pool) {}

  /** Tenant isolation relies on RLS: never start with a role that bypasses it. */
  async onModuleInit(): Promise<void> {
    await assertRlsEnforced((q) => this.pool.query(q));
  }

  async onApplicationShutdown(): Promise<void> {
    await this.pool.end();
  }
}
