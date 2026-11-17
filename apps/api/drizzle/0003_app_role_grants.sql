-- Restricted application role.
--
-- PostgreSQL superusers and roles with BYPASSRLS ignore Row-Level Security, even FORCEd.
-- The API and worker therefore connect as a login role that is a member of `hotelos_app`
-- (no superuser, no BYPASSRLS, not table owner). Only migrations run as the owner.
--
-- Create the login role once per environment (not in a migration, it carries a password):
--   CREATE ROLE hotelos_api LOGIN PASSWORD '...' IN ROLE hotelos_app;
-- The API refuses to start if its DATABASE_URL user can bypass RLS.

DO $$
BEGIN
  IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname = 'hotelos_app') THEN
    CREATE ROLE hotelos_app NOLOGIN NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE;
  END IF;
END
$$;
--> statement-breakpoint

GRANT USAGE ON SCHEMA public TO hotelos_app;
--> statement-breakpoint
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO hotelos_app;
--> statement-breakpoint
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public TO hotelos_app;
--> statement-breakpoint
GRANT EXECUTE ON ALL FUNCTIONS IN SCHEMA public TO hotelos_app;
--> statement-breakpoint

-- Tables, sequences and functions created by later migrations (run as the same owner).
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT SELECT, INSERT, UPDATE, DELETE ON TABLES TO hotelos_app;
--> statement-breakpoint
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT USAGE, SELECT ON SEQUENCES TO hotelos_app;
--> statement-breakpoint
ALTER DEFAULT PRIVILEGES IN SCHEMA public GRANT EXECUTE ON FUNCTIONS TO hotelos_app;
--> statement-breakpoint

-- Defence in depth on top of the trigger: the application can never update audit entries.
REVOKE UPDATE ON audit_log FROM hotelos_app;
