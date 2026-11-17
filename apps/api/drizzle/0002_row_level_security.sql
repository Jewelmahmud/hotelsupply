-- Tenant isolation with PostgreSQL Row-Level Security.
--
-- FORCE ROW LEVEL SECURITY makes the policies apply to the table owner too, so the API's
-- own database user cannot read across tenants by accident. A request sees only rows of
-- app_current_org(); without context it sees nothing. System context (app_is_system()) is
-- used explicitly for migrations, seed, the outbox relay and cross-org login lookups.
--
-- Every new table with an org_id column MUST get the same treatment; the integration test
-- "every tenant table is protected by RLS" fails otherwise.

ALTER TABLE organizations ENABLE ROW LEVEL SECURITY;
--> statement-breakpoint
ALTER TABLE organizations FORCE ROW LEVEL SECURITY;
--> statement-breakpoint
CREATE POLICY tenant_isolation ON organizations
  USING (app_is_system() OR id = app_current_org())
  WITH CHECK (app_is_system() OR id = app_current_org());
--> statement-breakpoint

DO $$
DECLARE
  t text;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'properties', 'roles', 'role_permissions', 'memberships', 'invitations',
    'audit_log', 'outbox', 'files'
  ] LOOP
    EXECUTE format('ALTER TABLE %I ENABLE ROW LEVEL SECURITY', t);
    EXECUTE format('ALTER TABLE %I FORCE ROW LEVEL SECURITY', t);
    EXECUTE format(
      'CREATE POLICY tenant_isolation ON %I
         USING (app_is_system() OR org_id = app_current_org())
         WITH CHECK (app_is_system() OR org_id = app_current_org())',
      t
    );
  END LOOP;
END
$$;
--> statement-breakpoint

-- Audit log is append-only: corrections are new entries, never edits. Rows can only be
-- deleted in explicit system context (deleting a whole tenant on offboarding / GDPR erasure).
CREATE OR REPLACE FUNCTION audit_log_immutable() RETURNS trigger
LANGUAGE plpgsql AS $$
BEGIN
  IF TG_OP = 'DELETE' AND app_is_system() THEN
    RETURN OLD;
  END IF;
  RAISE EXCEPTION 'audit_log is append-only';
END
$$;
--> statement-breakpoint
CREATE TRIGGER audit_log_no_update_delete
  BEFORE UPDATE OR DELETE ON audit_log
  FOR EACH ROW EXECUTE FUNCTION audit_log_immutable();
--> statement-breakpoint

-- Allowed values for text "enum" columns.
ALTER TABLE organizations ADD CONSTRAINT organizations_status_check CHECK (status IN ('active', 'suspended'));
--> statement-breakpoint
ALTER TABLE users ADD CONSTRAINT users_status_check CHECK (status IN ('active', 'disabled'));
--> statement-breakpoint
ALTER TABLE files ADD CONSTRAINT files_bucket_check CHECK (bucket IN ('documents', 'media'));
--> statement-breakpoint
ALTER TABLE files ADD CONSTRAINT files_status_check CHECK (status IN ('pending', 'uploaded'));
--> statement-breakpoint
ALTER TABLE properties ADD CONSTRAINT properties_currency_check CHECK (currency ~ '^[A-Z]{3}$');
--> statement-breakpoint
ALTER TABLE properties ADD CONSTRAINT properties_country_check CHECK (country_code ~ '^[A-Z]{2}$');
--> statement-breakpoint
ALTER TABLE properties ADD CONSTRAINT properties_times_check
  CHECK (check_in_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$' AND check_out_time ~ '^([01][0-9]|2[0-3]):[0-5][0-9]$');
