import { eq, sql } from 'drizzle-orm';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { schema } from '../../src/infrastructure/database/database.module';
import { createOrg, createTestApp, type Fixture, type TestApp } from './harness';

/** Rows of a raw query, typed loosely — these tests inspect the catalog and RLS behaviour directly. */
type Rows<T> = { rows: T[] };

describe('tenant isolation (PostgreSQL Row-Level Security)', () => {
  let t: TestApp;
  let a: Fixture;
  let b: Fixture;

  beforeAll(async () => {
    t = await createTestApp();
    a = await createOrg(t, ['A1', 'A2']);
    b = await createOrg(t, ['B1']);
  });
  afterAll(() => t.close());

  it('every table with an org_id column has RLS enabled, forced and a policy', async () => {
    const res = (await t.db.db.execute(sql`
      SELECT c.relname AS table,
             c.relrowsecurity AS enabled,
             c.relforcerowsecurity AS forced,
             EXISTS (SELECT 1 FROM pg_policies p WHERE p.schemaname = 'public' AND p.tablename = c.relname) AS has_policy
        FROM pg_class c
        JOIN pg_namespace n ON n.oid = c.relnamespace AND n.nspname = 'public'
       WHERE c.relkind = 'r'
         AND (EXISTS (SELECT 1 FROM information_schema.columns col
                       WHERE col.table_schema = 'public' AND col.table_name = c.relname AND col.column_name = 'org_id')
              OR c.relname = 'organizations')
    `)) as unknown as Rows<{ table: string; enabled: boolean; forced: boolean; has_policy: boolean }>;

    expect(res.rows.length).toBeGreaterThanOrEqual(9);
    const unprotected = res.rows.filter((r) => !r.enabled || !r.forced || !r.has_policy).map((r) => r.table);
    expect(unprotected).toEqual([]);
  });

  it('without tenant context, tenant tables return nothing', async () => {
    const rows = await t.db.db.select().from(schema.properties);
    expect(rows).toEqual([]);
  });

  it('a tenant sees only its own properties and organization', async () => {
    const props = await t.db.tenant({ orgId: a.orgId }, (tx) => tx.select().from(schema.properties));
    expect(props.map((p) => p.code).sort()).toEqual(['A1', 'A2']);

    const orgs = await t.db.tenant({ orgId: a.orgId }, (tx) => tx.select().from(schema.organizations));
    expect(orgs.map((o) => o.id)).toEqual([a.orgId]);

    const other = await t.db.tenant({ orgId: a.orgId }, (tx) =>
      tx.select().from(schema.properties).where(eq(schema.properties.id, b.propertyIds.B1)),
    );
    expect(other).toEqual([]);
  });

  it('a tenant cannot write rows for another tenant', async () => {
    await expect(
      t.db.tenant({ orgId: a.orgId }, (tx) =>
        tx.insert(schema.properties).values({
          orgId: b.orgId,
          code: 'EVIL',
          name: 'Injected',
          countryCode: 'AT',
          timezone: 'Europe/Vienna',
          currency: 'EUR',
        }),
      ),
    ).rejects.toThrow();
  });

  it('a tenant cannot update or delete another tenant’s rows (they are invisible)', async () => {
    const updated = await t.db.tenant({ orgId: a.orgId }, (tx) =>
      tx.update(schema.properties).set({ name: 'Hijacked' }).where(eq(schema.properties.id, b.propertyIds.B1)).returning(),
    );
    expect(updated).toEqual([]);
    const [still] = await t.db.tenant({ orgId: b.orgId }, (tx) =>
      tx.select().from(schema.properties).where(eq(schema.properties.id, b.propertyIds.B1)),
    );
    expect(still.name).toBe('Hotel B1');
  });

  it('tenant context does not leak to the next transaction on the same pool', async () => {
    await t.db.tenant({ orgId: a.orgId }, (tx) => tx.select().from(schema.properties));
    const after = await t.db.db.select().from(schema.properties);
    expect(after).toEqual([]);
  });

  it('audit log is append-only for the application', async () => {
    // Drizzle wraps driver errors; the PostgreSQL message is on the cause.
    const dbError = (p: Promise<unknown>) => p.then(() => 'no error', (e: Error & { cause?: Error }) => e.cause?.message ?? e.message);

    // UPDATE is not even granted to the application role (migration 0003)…
    expect(await dbError(t.db.tenant({ orgId: a.orgId }, (tx) => tx.update(schema.auditLog).set({ action: 'tampered' })))).toMatch(
      /permission denied/,
    );
    // …and DELETE is stopped by the trigger outside system context.
    expect(await dbError(t.db.tenant({ orgId: a.orgId }, (tx) => tx.delete(schema.auditLog)))).toMatch(/append-only/);
  });

  it('ids are UUIDv7', async () => {
    expect(a.orgId).toMatch(/^[0-9a-f]{8}-[0-9a-f]{4}-7[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/);
  });
});
