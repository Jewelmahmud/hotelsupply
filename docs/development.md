# Hotel OS — Local development

## Repository layout

```
apps/
  api/        NestJS API (modular monolith)            → http://localhost:4000
  worker/     BullMQ background worker                  → health on http://localhost:3100/health
  web/        Admin / front-office web app (React+Vite) → http://localhost:3001
packages/
  shared/     Constants, zod env schemas, types shared by all apps
legacy/       Old Express backend — reference only, not deployed
hotelsupply/  Old supply-list prototype — to be absorbed by the Inventory module
docs/         Architecture plan, roadmap, this guide
```

## Prerequisites

- Node.js 22 (`.nvmrc`)
- pnpm 9 via Corepack: `corepack enable pnpm` (if that needs admin rights on Windows, use
  `corepack enable --install-directory "$HOME/.corepack-bin" pnpm` and add that folder to `PATH`)
- Docker Desktop

## First run

```bash
cp .env.example .env
```

Replace `JWT_ACCESS_SECRET` in `.env` with a random value. The example secret works for `pnpm dev`, but the
production-mode containers refuse to start with it:

```bash
node -e "console.log(require('crypto').randomBytes(48).toString('base64url'))"
```

```bash
pnpm install
```

```bash
docker compose up -d
```

```bash
pnpm dev
```

`docker compose up -d` starts PostgreSQL 16 (host port **5433**), Redis 7 (host port **6380**) and
an S3-compatible store standing in for Cloudflare R2 (host port **9000**, buckets
`hotelos-documents-local`, `hotelos-media-local`, `hotelos-backups-local`; files are temporary).
The non-standard host ports avoid clashes with a locally installed Postgres/Redis.

Then create the schema and demo data:

```bash
pnpm db:seed
```

(`db:seed` applies pending migrations first; `pnpm db:migrate` applies them without demo data.)

## Database roles — important

Tenant isolation is enforced by PostgreSQL Row-Level Security. **Superusers and roles with
BYPASSRLS ignore RLS**, so the app must never connect as one:

| Variable | Role | Used by |
|---|---|---|
| `DATABASE_URL` | `hotelos_api` — restricted login, member of `hotelos_app` | API, worker |
| `DATABASE_MIGRATION_URL` | `hotelos` — schema owner | `db:migrate`, `db:seed` |

The API and worker check this at startup and refuse to run as a superuser/BYPASSRLS role.
Locally, `infra/postgres/init/01-roles.sql` creates `hotelos_api` when the Postgres volume is
first created. On a managed database, create it once after the first migration:

```sql
CREATE ROLE hotelos_api LOGIN PASSWORD '<strong password>' IN ROLE hotelos_app;
```

If your local volume predates Sprint 2, run that statement once (password `hotelos_api`) or
recreate the volume with `docker compose down -v`.

## Demo data (local only)

`pnpm db:seed` creates two hotel groups so isolation can be tried by hand. Every demo user's
password is `SEED_PASSWORD` from `.env`.

| E-mail | Role | Scope |
|---|---|---|
| `owner@hwest-demo.test` | owner | Hwest Hotel Group — both hotels |
| `gm.hall@hwest-demo.test` | general_manager | Hwest Hotel Hall (HWH) |
| `reception.hall@hwest-demo.test` | front_office | Hwest Hotel Hall (HWH) |
| `housekeeping.engl@hwest-demo.test` | housekeeping | Goldener Engl (GEH) |
| `accounting@hwest-demo.test` | accountant | Hwest Hotel Group — both hotels |
| `owner@test-group-b.test` | owner | Test Group B (separate tenant) |

Invitation and password-reset e-mails are printed by the worker log (no e-mail provider yet).

## Useful endpoints

| URL | Purpose |
|---|---|
| `GET /health` | Liveness — process is up |
| `GET /ready` | Readiness — database and Redis reachable (503 otherwise) |
| `GET /api/v1/system/info` | Version and supported UI languages |

All business endpoints live under `/api/v1` and require `Authorization: Bearer <access token>`
unless marked public. Send `X-Property-Id: <uuid>` to work in the context of one hotel.

| Area | Endpoints |
|---|---|
| Auth (public) | `POST auth/login`, `auth/refresh`, `auth/logout`, `auth/password-reset/request`, `auth/password-reset/confirm` |
| Auth | `GET auth/me`, `POST auth/switch-organization` |
| Organization | `GET/PATCH organizations/current` · `POST platform/organizations` (needs `X-Platform-Admin-Key`) |
| Properties | `GET/POST properties`, `GET/PATCH properties/:id` |
| People | `GET members`, `GET roles`, `POST invitations`, `GET invitations/:token` (public), `POST invitations/:token/accept` (public) |
| Audit | `GET audit-log?limit&before&entityType` |
| Files | `POST files/uploads` → PUT to the returned URL → `POST files/:id/complete`; `GET files/:id/download-url`; `GET files?propertyId` |

Tokens: access token (JWT, 15 min) in the response body; refresh token as an httpOnly cookie
(`hotelos_rt`, path `/api/v1/auth`). Native apps send `X-Client-Type: native` and receive the
refresh token in the body instead. Refresh tokens rotate; replaying an old one signs out that
login everywhere.

## Checks (same as CI)

```bash
pnpm check
```

Runs lint, typecheck, unit tests and build for every package, then the integration tests.
Integration tests start their own PostgreSQL, Redis and S3Mock containers (Testcontainers,
needs Docker) and never touch your local data:

```bash
pnpm test:integration
```

## Running the production containers locally

```bash
docker compose --profile app up -d --build
```

Builds `apps/api/Dockerfile` and `apps/worker/Dockerfile` and runs them against the local
infrastructure. Requires a real `JWT_ACCESS_SECRET` in `.env` (see above).

## Conventions

- **Configuration:** every app validates its environment with zod at startup and exits with a
  readable message if anything is missing or invalid.
- **Module boundaries (API):** see `apps/api/src/modules/README.md`. Business modules import each
  other only through `index.ts`; the lint fails otherwise.
- **Logging:** structured JSON (pino) in production, pretty output in development. Every request
  gets an `x-request-id` (or reuses the incoming one); auth headers and cookies are redacted.
- **Errors:** set `SENTRY_DSN` to send errors to Sentry (EU region recommended).

- **Tenancy:** every table with `org_id` gets RLS in its migration (copy the pattern in
  `drizzle/0002_row_level_security.sql`); an integration test fails if one is missing. Business
  code uses `DatabaseService.tenant(ctx, fn)`; `system(fn)` is only for cross-tenant work.
- **Permissions:** endpoints check permission keys (`packages/shared/src/permissions.ts`), never
  role names. Property-specific checks happen in services with `ctx.can(permission, propertyId)`.
- **Audit and events:** write `AuditService.record` and `OutboxService.publish` inside the same
  transaction as the change, so they commit or roll back together.

## Migrations

Change the schema in `apps/api/src/infrastructure/database/schema/`, then:

```bash
pnpm --filter @hotel-os/api db:generate
```

Review the generated SQL in `apps/api/drizzle/` and add RLS for new tenant tables. In production,
run `node dist/scripts/migrate.js` (with `DATABASE_MIGRATION_URL`) as a release step before the
new API version starts.

## Known gaps after Sprint 2

- `apps/web` still contains the original UI with mock data. It is wired to the new API (login,
  property switcher, i18n) in Sprint 3. Its lint reports `any` warnings without failing until then.
- E-mails are only logged by the worker; an EU e-mail provider is chosen with the staging setup.
- File folders (a folder tree on top of R2) are not built yet; files are listed per property.
