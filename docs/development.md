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

## Useful endpoints

| URL | Purpose |
|---|---|
| `GET /health` | Liveness — process is up |
| `GET /ready` | Readiness — database and Redis reachable (503 otherwise) |
| `GET /api/v1/system/info` | Version and supported UI languages |

All business endpoints live under `/api/v1`.

## Checks (same as CI)

```bash
pnpm check
```

Runs lint, typecheck, test and build for every package through Turborepo.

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

## Known gaps after Sprint 1

- `apps/web` still contains the original UI with mock data and calls to the old API. It is wired to
  the new API in Sprint 3. Its lint reports `any` warnings without failing the build until then.
- No database schema yet — Drizzle migrations, tenancy and Row-Level Security arrive in Sprint 2.
