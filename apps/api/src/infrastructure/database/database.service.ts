import { Inject, Injectable } from '@nestjs/common';
import { sql } from 'drizzle-orm';
import { drizzle, type NodePgDatabase } from 'drizzle-orm/node-postgres';
import type { Pool } from 'pg';
import { PG_POOL } from './tokens';
import * as schema from './schema';

export type Db = NodePgDatabase<typeof schema>;
export type Tx = Parameters<Parameters<Db['transaction']>[0]>[0];

export type TenantContext = { orgId: string; userId?: string | null };

/**
 * The only way business code touches the database.
 *
 * - `tenant(ctx, fn)` runs `fn` in a transaction where Row-Level Security limits every
 *   query to `ctx.orgId`. This is the default for all request handling.
 * - `system(fn)` runs with RLS bypass. Use only for work that is cross-tenant by nature
 *   (login lookups, outbox relay, seeding) and keep it out of controllers.
 *
 * The settings are transaction-local (`set_config(..., true)`), so they are safe with
 * transaction-mode connection pooling and never leak to the next request.
 */
@Injectable()
export class DatabaseService {
  readonly db: Db;

  constructor(@Inject(PG_POOL) pool: Pool) {
    this.db = drizzle(pool, { schema });
  }

  tenant<T>(ctx: TenantContext, fn: (tx: Tx) => Promise<T>): Promise<T> {
    return this.db.transaction(async (tx) => {
      await tx.execute(
        sql`SELECT set_config('app.org_id', ${ctx.orgId}, true), set_config('app.user_id', ${ctx.userId ?? ''}, true)`,
      );
      return fn(tx);
    });
  }

  system<T>(fn: (tx: Tx) => Promise<T>): Promise<T> {
    return this.db.transaction(async (tx) => {
      await tx.execute(sql`SELECT set_config('app.system', 'on', true)`);
      return fn(tx);
    });
  }
}
