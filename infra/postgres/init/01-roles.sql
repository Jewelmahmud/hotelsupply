-- Local development only: runs once when the Postgres container volume is first created.
-- `hotelos` (POSTGRES_USER) is the superuser/owner used for migrations.
-- `hotelos_api` is the restricted login the API and worker use, so Row-Level Security applies.
-- Grants on tables come from migration 0003_app_role_grants.sql.
CREATE ROLE hotelos_app NOLOGIN NOSUPERUSER NOBYPASSRLS NOCREATEDB NOCREATEROLE;
CREATE ROLE hotelos_api LOGIN PASSWORD 'hotelos_api' IN ROLE hotelos_app;
