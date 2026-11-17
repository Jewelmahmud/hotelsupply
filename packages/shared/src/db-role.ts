type Query = (sql: string) => Promise<{ rows: Record<string, unknown>[] }>;

/**
 * Refuses to run against a database user that would silently ignore Row-Level Security
 * (superuser or BYPASSRLS). Tenant isolation depends on this, so the API and worker call it
 * at startup and exit instead of serving traffic with isolation switched off.
 */
export async function assertRlsEnforced(query: Query): Promise<void> {
  const { rows } = await query(
    'SELECT current_user AS name, rolsuper AS super, rolbypassrls AS bypass FROM pg_roles WHERE rolname = current_user',
  );
  const role = rows[0];
  if (!role) throw new Error('Could not determine the database role of DATABASE_URL.');
  if (role.super || role.bypass) {
    throw new Error(
      `DATABASE_URL connects as "${String(role.name)}", which bypasses Row-Level Security ` +
        `(${role.super ? 'superuser' : 'BYPASSRLS'}). Use the restricted application role ` +
        '(member of hotelos_app); keep the owner account for DATABASE_MIGRATION_URL only. See docs/development.md.',
    );
  }
}
