# Hotel OS — Build Roadmap (phase by phase)

Companion to `docs/architecture-plan.md` (the *what* and *why*). This file is the *order of work*.
Status: Draft v1 · 2026-11-17

**Planning assumptions:** 2-week sprints · team of 3–4 developers (2 backend/full-stack,
1 frontend/mobile, 1 full-stack) + product owner + part-time designer · Austrian tax/payroll
advisor available for reviews. Durations scale with team size.

**Every sprint, every feature (Definition of Done):**
- Works for **multiple properties in one organization**; tenant isolation test passes.
- All UI strings in translation files; **German and English complete**, it/es/bn/tr keys present.
- Permission checks on every endpoint; changes written to the audit log.
- Unit + integration tests (real Postgres); e2e test for the main flow; deployed to staging.
- Product owner demo at the end of the sprint.

---

## Phase 0 — Foundation & discovery · Sprints 1–3 (≈ 6 weeks)

Goal: a secure, multi-tenant, multilingual skeleton running on staging in the EU — the base every
module will be built on.

### Sprint 1 — Repository & infrastructure ✅ (done 2026-11-17)
- [x] pnpm + Turborepo monorepo: `apps/api`, `apps/worker`, `apps/web`, `packages/shared` (`packages/ui` and `packages/i18n` follow in Sprint 3)
- [x] NestJS API skeleton with module folders and `eslint-plugin-boundaries` rules
- [x] Worker app with BullMQ; shared config with env validation (app refuses to start on missing secrets)
- [x] Docker Compose for local: PostgreSQL 16, Redis 7, S3Mock (stands in for R2; MinIO no longer publishes free images)
- [x] Dockerfiles for api / worker; GitHub Actions: lint, typecheck, test, build images
- [x] Logging (pino), Sentry, `/health` and `/ready` endpoints
- [ ] Choose hosting providers (managed Postgres, Node host / VPS) against the checklist in plan §16
- [x] Existing UI moved to `apps/web` (typecheck fixed); old Express backend moved to `legacy/`, not deployed

### Sprint 2 — Platform core ✅ (done 2026-11-17)
- [x] Drizzle ORM + migrations; seed script with two demo organizations (Hwest group with 2 hotels, Test Group B)
- [x] Tables: organizations, properties (country, timezone, currency, business date), users,
      memberships (user × org × role × property), roles, permissions; UUIDv7 ids
- [x] **Row-Level Security** on all tenant tables + integration test that fails if a policy is missing;
      API/worker connect as a restricted role and refuse to start as a superuser (superusers bypass RLS)
- [x] Auth: login, Argon2id, access + rotating refresh token (httpOnly cookie, reuse detection),
      invitations, password reset, login rate limiting; no public staff self-registration
- [x] Organization onboarding — internal endpoint behind `PLATFORM_ADMIN_API_KEY`
- [x] Permission guard (`@Requires('...')`), property-scope guard (`X-Property-Id`); invitations cannot
      grant more than the inviter holds
- [x] Audit log (append-only, written in the same transaction as the change — explicit
      `AuditService.record` instead of an interceptor, so before/after values are exact); transactional
      outbox + relay worker; invitation and reset e-mails flow through it (log transport for now)
- [x] File service: presigned upload/download to R2 (S3Mock locally), keys prefixed by org/property,
      size and type limits, upload verification
- [x] 32 integration tests on real PostgreSQL, Redis and S3 (Testcontainers), added to CI

### Sprint 3 — Web shell, i18n & spikes
- [ ] `apps/web`: move layout and design from `app/frontend`; login, property switcher, user menu,
      language switcher; generated API client + TanStack Query
- [ ] `packages/i18n`: i18next + ICU; languages en, de, it, es, bn, tr; extract existing Bengali
      strings; German + English complete; RTL-ready CSS (logical properties)
- [ ] Translatable master-data helper (JSONB `{ de, en, … }`)
- [ ] Admin screens: organization, properties, users & invitations, roles
- [ ] Staging environment in the EU live (managed Postgres, Node host, R2, Cloudflare)
- [ ] **Spikes (time-boxed, written findings):** Channex API & partner certification · RKSV cloud
      signature provider · card terminal SDK (with client's acquirer) · translation quality test
      in bn, hi, ta, ur, bg, tr, ps

### In parallel — Discovery at Hwest Hall (product owner + 1 developer, 2–3 days on site)
- [ ] Shadow front desk (day + late check-in), housekeeping, breakfast, night shift
- [ ] Collect: current PMS & export, Channex/OTA setup, cash register (RKSV), card terminal,
      lock/key-box system, payroll accountant & software, tourist-tax and registration process,
      staff languages, reports management uses
- [ ] Agree pilot go-live window (low season) and success criteria

**Exit criteria Phase 0:** staging running in the EU · two organizations provably isolated ·
a user logs in, switches between two properties, uses the app in German · spikes answered ·
discovery report signed off.

---

## Phase 1 — Core PMS & counter · Sprints 4–9 (≈ 12 weeks) → **Pilot go-live**

Goal: Hwest Hall runs a full normal day on Hotel OS.

### Sprint 4 — Property setup & guests
- [ ] Room types, rooms, floors, features; resources (parking spaces, EV chargers, bike room)
- [ ] Room blocks (out of order / out of service)
- [ ] Guest profiles (group-wide), companies (corporate / agent), duplicate detection & merge
- [ ] GDPR: consent records, guest data export, deletion/anonymisation job
- [ ] Web: property setup screens, guest list & profile

### Sprint 5 — Rates & reservations
- [ ] Rate plans, seasons, daily prices, restrictions (min stay, CTA/CTD, closed); packages
      (breakfast, parking)
- [ ] Availability engine per room type and date
- [ ] Reservations: create, modify, cancel, multi-room, notes, sources/segments
- [ ] **Double-booking protection:** exclusion constraint + locked availability check +
      concurrency test
- [ ] Confirmation email in the guest's language (worker)

### Sprint 6 — Room plan & front-office lists
- [ ] Room plan / tape chart (drag to assign/move, colour by status), 300 rooms × 30 days < 1 s
- [ ] Arrivals, departures, in-house lists; room status board (live via WebSocket)
- [ ] **Channex:** property/room-type/rate-plan mapping; outbound ARI (availability, rates,
      restrictions) with batching and retries

### Sprint 7 — Channex inbound & counter check-in
- [ ] **Channex:** booking-revision webhook + feed fallback, idempotent apply, acknowledge;
      overbooking alert; sync dashboard; nightly reconciliation
- [ ] Counter check-in: find arrival / walk-in, registration card (Meldeschein) prefilled,
      ID scan upload, signature on tablet, room assignment rules, deposit
- [ ] Late check-in: online pre-check-in link, key-box / PIN code sent by email/SMS

### Sprint 8 — Billing & fiscal
- [ ] Folios: charges, payments, adjustments, reversals (append-only); split & transfer;
      company accounts (city ledger)
- [ ] Austrian VAT rules (accommodation, breakfast, parking, EV charging at their own rates),
      Tirol tourist tax (Aufenthaltsabgabe) as a charge
- [ ] Invoices: gap-free numbering per property, PDF in guest's language, stored in R2
- [ ] **RKSV:** integration with the chosen signature provider, receipt QR code, start/monthly/
      yearly closing receipts, DEP export
- [ ] Card terminal integration; cash drawer; cashier shift open/close with counted cash

### Sprint 9 — Check-out, night audit, reports & go-live prep
- [ ] Check-out: balance check, payment, invoice + fiscal receipt, room → vacant dirty
- [ ] Night audit: no-shows, room & tax postings, shift close, KPI snapshot, business-date roll;
      idempotent
- [ ] Reports: occupancy, ADR, RevPAR, revenue by code, arrivals/departures, cashier report,
      tourist-tax report, guest register, Statistik Austria export; group dashboard
- [ ] **Data migration** from the current PMS (future reservations, guests, companies) — rehearsed twice
- [ ] User acceptance test with the hotel team; training in German; go-live runbook & rollback plan
- [ ] Tax advisor sign-off on invoices and RKSV

**Exit criteria Phase 1 / pilot go-live:** Channex bookings in → counter & late check-in →
breakfast/parking charges → night audit → check-out with RKSV-valid receipt and invoice →
room status updated — with no old PMS or spreadsheets. 1–2 weeks of parallel run before switch-off.

---

## Phase 2 — Operations apps · Sprints 10–14 (≈ 10 weeks)

### Sprints 10–11 — Housekeeping app (Expo, iOS/Android)
- [ ] `apps/housekeeping`: PIN or personal login, UI in the employee's language
- [ ] My rooms today (priority: arrivals, early check-in), start/finish, checklist per room type
- [ ] Supervisor: drag-and-drop assignment, inspection, re-clean, live board
- [ ] Photo → maintenance ticket; lost & found; minibar → folio
- [ ] Offline queue & sync; push notifications; real-time status to front office
- [ ] Departure clean auto-created on check-out (event)

### Sprint 12 — Maintenance, tasks & checklists
- [ ] Work orders (categories, priority, assignment, photos, room block if needed)
- [ ] Tasks; checklist templates and runs; recurring routines (daily/weekly/monthly)

### Sprints 13–14 — Team Hub & staff app
- [ ] `apps/staff` (Expo): Team Hub, my tasks, announcements
- [ ] Channels per property/department, DMs, mentions, attachments (R2), voice messages
- [ ] **Message translation:** language detection, translate once per language, cache, "show
      original", RTL rendering, bundled Noto fonts, hotel glossary, provider routing, usage metering
- [ ] Announcements with read receipts; structured shift handover
- [ ] Message → task / maintenance ticket; quiet hours

**Exit criteria Phase 2:** housekeeping runs from the app only; staff communicate in Team Hub in
their own languages; front office sees room status live.

---

## Phase 3 — Workforce & Austrian payroll preparation · Sprints 15–19 (≈ 10 weeks)

- [ ] People: employees linked to users, contracts, KV classification, departments, documents
- [ ] Roster maker: shift templates, week/month planning across both properties, demand from
      occupancy & departures, publish to staff app, swaps, open shifts
- [ ] Austrian labour-rule engine: AZG/ARG limits, rest periods, breaks, Sunday/holiday/night work,
      KV Hotel- und Gastgewerbe — warnings before publishing
- [ ] Time clock (staff app, QR/geofence at property), planned vs actual, corrections with approval
- [ ] Leave & absence requests, balances
- [ ] **Payroll preparation:** monthly hours, surcharges, absences, benefits in kind, tips →
      export in BMD / RZL format for the payroll accountant
- [ ] **Roll-out to Goldener Engl** as second property (shared staff & roster)

**Exit criteria Phase 3:** monthly roster built and published in Hotel OS; the accountant runs
payroll from our export without manual rework.

---

## Phase 4 — Native Austrian payroll & guest journey · Sprints 20–26 (≈ 14 weeks)

- [ ] Austrian gross-to-net: social insurance by contribution group, wage tax, tax credits,
      employer costs, 13th/14th salary, severance (old system), sick pay rules
- [ ] Payslips (multilingual), payroll journal, payments file
- [ ] ELDA: registration/de-registration, monthly mBGM; annual L16
- [ ] Rules versioned by effective date; golden-file tests reviewed by payroll expert
- [ ] **Parallel run 2–3 months** with the accountant; switch over only when results match
- [ ] Guest portal: online pre-check-in, digital registration, guest requests, digital invoice
- [ ] Online payment gateway; booking engine (own or Channex)
- [ ] UI translations complete for it, es, bn, tr (native-speaker review)

---

## Phase 5 — Expansion discovery
- [ ] Research payroll, fiscal and registration rules for the next markets (e.g. Germany,
      Switzerland, Bangladesh) — add as country packs when a customer exists
- [ ] Additional UI languages on demand

## Phase 6+ — Specialist modules (from `features.md`)
Inventory & procurement (replaces `hotelsupply/`) · POS / F&B integration (Augustiner Keller) ·
MICE & seminars · preventive maintenance & assets · energy & sustainability reporting ·
revenue management · advanced group analytics · SaaS self-service onboarding & billing.

---

## Timeline overview (3–4 developers)

| Phase | Sprints | Approx. duration | Cumulative |
|---|---|---|---|
| 0 Foundation & discovery | 1–3 | 6 weeks | 1.5 months |
| 1 Core PMS & counter → **pilot live** | 4–9 | 12 weeks | 4.5 months |
| 2 Operations apps | 10–14 | 10 weeks | 7 months |
| 3 Workforce & payroll prep | 15–19 | 10 weeks | 9.5 months |
| 4 Native AT payroll & guest journey | 20–26 | 14 weeks | 13 months |

Biggest schedule risks: Channex partner certification time, RKSV provider onboarding, and the
pilot's preferred go-live season. All three are checked in Phase 0.
