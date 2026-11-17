# Hotel OS — Product Architecture & Delivery Plan

Status: Draft v4 · 2026-11-17 (Turkish UI added; hosting decided: Cloudflare R2, managed PostgreSQL, VPS / managed Node). Build order: see `docs/roadmap.md`
Inputs: product owner overview, current code in `app/` and `hotelsupply/`, product spec `features.md`
Pilot client: **Hwest Hotel Hall**, Hall in Tirol, Austria (hotel-hall-west.at)

---

## 1. Vision

**Hotel OS** is a multi-tenant SaaS that runs *every* recurring operation of a hotel or hotel
group — daily, monthly and yearly — from one platform:

| Cycle | Operations Hotel OS must cover |
|---|---|
| **Daily** | Reservations from all channels · front-desk check-in/out · self / late check-in · folio & payments at the counter · breakfast & extras (parking, EV charging) · housekeeping turnover · maintenance · team communication & handover · roster execution & time clock · night audit |
| **Monthly** | Payroll run (Austria; other countries later) · tourist-tax and statistics reporting · inventory count · accounting export & close · KPI review (occupancy, ADR, RevPAR) · roster planning for next month |
| **Yearly** | Annual financial closing & fiscal cash-register closing receipt · rate seasons & contracts · annual payroll statements · safety inspections & preventive maintenance · budget vs actual |

Hotel OS is **not** a single module; it is a platform with a shared core (tenancy, identity,
i18n, communication, events) and pluggable hotel modules.

---

## 2. What the pilot client tells us

| Observation (Hwest Hall) | Requirement it creates |
|---|---|
| Budget design hotel; room types Standard / Superior / Family; prices from €69 | Simple, fast rate & room setup; high-volume, low-touch operations |
| Check-in 15:00–20:00 at the counter, **contactless late check-in after 20:00** | Physical front-desk flow **and** self check-in (PIN/key-box/code, online pre-check-in, digital registration) |
| Breakfast bistro | Extras/packages on folio; breakfast list per day; simple F&B POS or POS integration |
| Underground garage, EV charging, bike room | Bookable/chargeable extras and resources (parking spaces, chargers) |
| Business travellers, fitters/trades, transit guests (A12) | Company profiles, monthly/collective invoicing, long-stay & short-notice bookings |
| Sister property *Altstadthotel Goldener Engl* + *Augustiner Keller* restaurant | **Hotel group from day one**: shared staff, shared roster, consolidated reporting, cross-property guests |
| Austrian property in Tirol | EUR, German-first UI, Austrian VAT, **RKSV fiscal cash register**, guest registration (Meldewesen), Tirol tourist tax (Aufenthaltsabgabe), Austrian payroll & hotel collective agreement |

---

## 3. Scope — your requirements mapped to modules

| Your requirement | Hotel OS module(s) | Key notes |
|---|---|---|
| Physical counter check-in/out | **Front Office**, **Billing & Fiscal**, **Devices** | Registration card with tablet signature, ID scan, card terminal, receipt printer, RKSV signature |
| Channels via Channex | **Distribution (Channex connector)** | Two-way: push availability/rates/restrictions, pull bookings, map room types & rate plans |
| Payroll — **Austria first** | **People**, **Time & Attendance**, **Payroll** | Austrian payroll only; other countries are discovered later and plug in as country packs (§7) |
| i18n en / de / it / es / bn / tr (more later) | **Platform i18n** | UI, documents (invoices, confirmations, registration card), master data, emails; per-user and per-guest language |
| Team chat in staff's own languages (bn, hi, ta, ur, bg, tr, ps, …) | **Team Hub translation** | Machine translation of messages into 100+ languages, separate from the 6 UI languages (§9–10) |
| Roster / work schedule maker | **Workforce Scheduling** | Shift templates, demand from occupancy, labour-law rules, publish to staff app, swaps, time clock |
| Separate housekeeping app | **Housekeeping App** (mobile) | Offline-tolerant, push, room board, photos, minibar/lost & found, multilingual |
| Easy team communication | **Team Hub** | Channels, DMs, announcements with read receipts, shift handover, **auto-translation between staff languages**, tasks from messages |

Also required to make the above work (from `features.md` MVP): property setup, guest CRM,
rates, reservations, room plan, folios/invoices, maintenance, tasks/checklists, reporting, audit.

---

## 4. Architecture

### 4.1 Decision: modular monolith + separate apps

One backend (modular monolith, one PostgreSQL), several front-end apps sharing packages.
Rationale: check-in touches reservation, room, folio, fiscal receipt and housekeeping in one
transaction; a small team cannot afford distributed transactions. Integrations with external
failure modes (Channex, payment terminals, payroll providers, translation) run in **workers**
behind queues so they never block the front desk.

```
  Clients
  ┌──────────────┐ ┌──────────────┐ ┌───────────────────┐ ┌──────────────┐ ┌───────────────┐
  │ Hotel OS Web │ │ Housekeeping │ │ Staff App         │ │ Guest web    │ │ Front-desk    │
  │ (admin, FO,  │ │ App (Expo,   │ │ (Team Hub, roster,│ │ (pre-check-in│ │ device bridge │
  │ back office) │ │ iOS/Android) │ │ time clock)       │ │ portal)      │ │ (printer,     │
  └──────┬───────┘ └──────┬───────┘ └─────────┬─────────┘ └──────┬───────┘ │ terminal, RKSV)│
         └────────────────┴──────── HTTPS / WebSocket ───────────┴─────────┴──────┬────────┘
                                                                                  │
  ┌───────────────────────────────── Hotel OS API (Node/TS, NestJS) ─────────────┴────────┐
  │ platform · property · guests · rates · reservations · front-office · billing-fiscal   │
  │ distribution · housekeeping · maintenance · tasks · team-hub · workforce · people     │
  │ payroll · inventory · reporting                     │ in-process events + outbox      │
  └──────────────┬──────────────────────────────┬──────┴─────────────┬───────────────────┘
                 │                              │                    │
        PostgreSQL 16 (RLS)            Redis (cache, queues,     Workers (BullMQ)
        + object storage (S3)          pub/sub for realtime)     ├ Channex sync
                                                                 ├ night audit
                                                                 ├ payroll runs & exports
                                                                 ├ notifications / push
                                                                 ├ message translation
                                                                 └ reports & exports
                 External: Channex · payment terminals & PSP · RKSV signature provider ·
                 payroll/accounting (BMD, RZL; ELDA) · email/SMS/push ·
                 translation providers (MT API, DeepL, LLM) · speech-to-text
```

### 4.2 Modules (bounded contexts)

| Module | Owns |
|---|---|
| **platform** | organizations, properties, users, memberships, roles & permissions, audit log, settings, business date, i18n locales, feature flags & subscription plan |
| **property** | buildings, floors, room types, rooms, resources (parking spaces, EV chargers, bike room), room blocks |
| **guests** | guest profiles (group-wide), companies, consent (GDPR), documents |
| **rates** | rate plans, seasons, daily prices, restrictions, packages (e.g. room + breakfast + parking) |
| **reservations** | reservations, room stays, allocations, availability, groups/allotments, cancellations |
| **distribution** | Channex mapping, ARI outbound queue, booking-revision inbound feed, sync log & reconciliation |
| **front-office** | arrivals/departures/in-house, check-in/out, self/late check-in codes, registration card, room moves |
| **billing-fiscal** | folios, folio lines, payments, invoices, tax rules, cashier shifts, **fiscal receipts (RKSV / KassenSichV)**, city ledger |
| **housekeeping** | room status, assignments, cleaning tasks, inspections, lost & found, minibar |
| **maintenance** | work orders, assets, preventive plans |
| **tasks** | tasks, checklists (templates + runs), recurring routines |
| **team-hub** | channels, direct messages, announcements, read receipts, shift handover, message translations |
| **workforce** | shift templates, rosters, availability, swap/leave requests, time clock, labour-rule engine |
| **people** | employees (linked to users), contracts, departments, documents, leave balances |
| **payroll** | pay periods, wage types, country rule-packs (Austria first), payslips, ELDA/L16 reporting, accountant exports |
| **translation** (platform service) | language detection, translation providers & routing, glossaries, translation cache, usage metering |
| **inventory** | stores, items, stock ledger, vendors, POs, goods receipt, transfers (absorbs `hotelsupply/`) |
| **reporting** | KPI snapshots, operational & financial reports, statutory statistics, group consolidation |

Boundary rule: modules talk only through their public service interface or events; no
cross-module SQL. Enforced by lint (`eslint-plugin-boundaries`) and reviewed in CI.

### 4.3 Multi-tenancy (hotel groups from day one)

- `organization` (tenant, e.g. the Hwest/Goldener Engl group) → many `properties`.
- Every tenant table carries `org_id` (+ `property_id` where scoped). **PostgreSQL Row-Level
  Security** enforced via `SET LOCAL app.org_id` per request transaction; CI test fails if a
  tenant table has no policy.
- Memberships: `user × org × role × property (NULL = all)` — e.g. a receptionist who works shifts
  at both hotels, a group GM who sees everything.
- Group-shared: guest CRM, companies, staff, rosters across properties, SOPs, reports.
  Property-owned: rooms, availability, folios, fiscal register, housekeeping.
- Each property carries its own **country, legal entity, currency, timezone, tax and fiscal
  profile** — so one group can own an Austrian and a German hotel.
- UUID v7 IDs; human numbers (reservation, invoice) from per-property gap-free sequences.

### 4.4 Technology

| Concern | Choice |
|---|---|
| Monorepo | pnpm + Turborepo: `apps/api`, `apps/worker`, `apps/web`, `apps/housekeeping`, `apps/staff`, `apps/guest`, `packages/shared`, `packages/ui`, `packages/i18n` |
| API | **NestJS** (TypeScript) — modules/guards map 1:1 to the design; existing backend is small (~1.3k LOC) so migration is cheap |
| Database | PostgreSQL 16, **Drizzle ORM** + migrations, RLS, `btree_gist` exclusion constraints |
| Realtime | WebSockets (Socket.IO + Redis adapter) for Team Hub, room-status board, room plan |
| Jobs | BullMQ on Redis |
| Web | React + Vite + Tailwind + TanStack Query (keep current UI work) |
| Mobile apps | **Expo (React Native)** for Housekeeping and Staff apps — push notifications, camera, offline storage; shares types, API client and translations with web |
| Contracts | zod schemas in `packages/shared` → OpenAPI → generated clients |
| Files | **Cloudflare R2** (S3-compatible, EU jurisdiction buckets), presigned URLs — see §16 |
| Hosting | **Managed PostgreSQL + VPS or managed Node.js hosting, all in the EU** — see §16 |
| Observability | pino + OpenTelemetry + Sentry; uptime & queue-lag alerts |
| Testing | Vitest, integration tests on real Postgres (Testcontainers), Playwright e2e, payroll golden-file tests per country |

---

## 5. Front desk — physical counter & self check-in

**Counter check-in (target: < 2 minutes per guest)**
1. Find arrival (search, QR from pre-check-in email, or walk-in booking).
2. Guest data & **registration card (Gästeblatt / Meldeschein)** — prefilled, ID/passport scan,
   signature on tablet; stored for the legally required retention period.
3. Room assignment — only `clean`/`inspected` rooms offered; override needs permission + reason.
4. Payment / deposit / pre-authorization via **integrated card terminal**; cash via cash drawer.
5. Key: physical key, key card encoder integration (later), or door PIN.
6. Transaction commits: stay `in_house`, folio opened, fiscal receipt if payment taken,
   housekeeping and Team Hub notified.

**Check-out**
Folio review → split or transfer to company account → payment → **fiscal receipt** + invoice
(PDF + email, guest's language) → room becomes *vacant dirty* → departure clean task appears on
the housekeeping app instantly.

**Late / self check-in (after 20:00)**
Online pre-check-in (registration + payment) → code to a key box or room PIN, sent by email/SMS →
night status on dashboard → automatic no-show handling at night audit.

**Device bridge**
A small local agent (or browser APIs where possible) connects receipt printer, cash drawer,
ID scanner, signature pad and card terminal (e.g. Adyen / Stripe Terminal / hobex / SumUp — to
choose with the client's acquirer).

**Fiscal compliance (critical in Austria and Germany)**
- **Austria – RKSV (Registrierkassensicherheitsverordnung):** every cash/card sale receipt must be
  signed by a signature-creation unit, carry a QR code, be stored in a data-collection log (DEP),
  with start, monthly and yearly closing receipts, and the register registered via FinanzOnline.
  Plan: integrate a certified cloud signature provider rather than build our own.
- **Germany – KassenSichV / TSE** (for future German properties): cloud TSE provider integration.
- **Switzerland:** no fiscal register obligation; MWST rates differ (accommodation special rate).
- Fiscal logic lives behind a `FiscalProvider` interface per country.

---

## 6. Distribution — Channex integration

```
 Hotel OS                                   Channex                         OTAs
 rates/availability/restrictions ──ARI──►  property / room types / rates ─► Booking.com, Expedia,
 change events (debounced, batched)          (channel mapping in Channex)     Airbnb, …
                                                  │
 reservations module ◄── booking revisions ──────┘  (webhook + feed polling fallback, ack)
```

- **Mapping:** Hotel OS room types & rate plans ↔ Channex room types & rate plans per property.
- **Outbound ARI:** every change to availability, price or restriction writes an outbox event; a
  worker batches per property/date range and pushes to Channex; failures retry with backoff and
  surface on a sync dashboard. Full resync on demand and nightly.
- **Inbound bookings:** Channex webhook triggers fetch of booking revisions; each revision
  (new / modified / cancelled) is applied idempotently, then acknowledged. Card data stays in
  Channex's PCI vault — Hotel OS stores only tokens (keeps us out of PCI scope).
- **Overbooking guard:** OTA bookings that arrive for sold-out dates create an alert task for the
  front office instead of failing silently.
- Phase 0 spike: verify Channex API details (auth, rate limits, webhooks, certification
  process for PMS partners) before committing to the timeline.

---

## 7. People, roster and payroll

### 7.1 Workforce scheduling (roster maker)
- Shift templates per department (Front Office early/late/night, Housekeeping, Breakfast, Maintenance).
- **Demand-driven staffing:** forecast from occupancy, arrivals and departures
  (e.g. departures × minutes per departure clean → housekeeping hours needed).
- Drag-and-drop roster per week/month, across **both hotels of the group**.
- **Labour-rule engine per country:** max daily/weekly hours, rest periods, breaks, Sunday/holiday
  and night work, minors, part-time limits; for Austria the Working Hours Act (AZG), Rest
  Periods Act (ARG) and the hotel & hospitality collective agreement (KV Hotel- und
  Gastgewerbe). Violations show as warnings before publishing.
- Publish → staff app push; shift swaps and leave requests with approval; open-shift marketplace.
- Time clock (app with geofence/QR at the property) → actual vs planned → feeds payroll.

### 7.2 Payroll — Austria only (other countries later)

Decision: **build Austrian payroll only.** Germany, Switzerland, Bangladesh and others are
out of scope for now and will be researched later. They will plug in as additional country
packs without changing the core.

**What Austrian payroll has to cover:**
- Contracts per employee: employment type (full-time, part-time, marginal/*geringfügig*, apprentice,
  seasonal), KV classification (*Lohngruppe/Verwendungsgruppe*), hours, wage/salary.
- **KV Hotel- und Gastgewerbe** rules: minimum wages by group, overtime and surcharges
  (night, Sunday, public holiday), split shifts, meals and staff accommodation as benefits in kind
  (*Sachbezug*), tips (*Trinkgeldpauschale*).
- Gross-to-net: social insurance by contribution group (*Beitragsgruppe*), wage tax (*Lohnsteuer*)
  with tax credits (*Absetzbeträge*, *Familienbonus Plus*), employer costs (DB, DZ, KommSt, BV
  contribution).
- **Special payments:** 13th and 14th salary (*Urlaubs- und Weihnachtsgeld*) with their separate
  tax treatment, and statutory severance pay (*Abfertigung*) for older contracts.
- Absences: vacation, sick leave with continued pay (*Entgeltfortzahlung*), care leave.
- **Statutory reporting:** registration and de-registration of employees with social insurance
  (ÖGK) and the monthly contribution report (*mBGM*), both via **ELDA**. Also the annual payslip
  for the tax office (**L16**), payments to the tax office and municipality, payslips in the
  employee's language and the payroll journal.
- Employer audit-ready records (PLB — joint audit of payroll taxes).

**Delivery in two steps (keeps the pilot safe):**
1. **Payroll preparation (Phase 3):** hours from roster/time clock, surcharges per KV, absences,
   benefits → monthly export to the client's payroll accountant (*Lohnverrechner*) in BMD or RZL
   format. The pilot never depends on our gross-to-net being perfect.
2. **Native Austrian payroll (Phase 4):** full gross-to-net, payslips, ELDA reporting, L16, run in
   **parallel with the accountant for 2–3 months** and reconciled to the cent before switch-over.

**Design for later countries:** payroll is a core + `PayrollCountryPack` plug-ins (wage types,
rules, tax tables, statutory exports, payslip templates). Rules are **versioned by effective
date** (Austria changes tax brackets and SV limits every January). Golden-file tests per
year, reviewed by an Austrian payroll expert.

---

## 8. Housekeeping app (separate mobile app)

- Login per staff member (PIN on shared device or personal phone); UI in the employee's language.
- **My rooms today:** ordered list, priority (arrivals first, VIP, early check-in), status chips.
- Start/finish cleaning, checklist per room type, photo of damage → creates maintenance work order.
- Lost & found, minibar consumption → folio, linen counts.
- Supervisor view: assign by drag-and-drop, inspection, re-clean, live board.
- **Real-time sync** with front office: room becomes *clean* → reception sees it instantly.
- **Offline-tolerant:** actions queued locally and synced when the connection returns
  (basement and corridor Wi-Fi is often poor).
- Push notifications: rush room, guest request ("extra towels room 214"), new assignment.

---

## 9. Team Hub — communication that is actually easy

Hotel teams are multilingual (German, Italian, Bangla, Spanish… often within one shift), work in
shifts and are rarely at a desk. Design principles: **mobile-first, one tap, in my language.**

- Channels auto-created per property and department; DMs; group-wide channels.
- **Automatic translation into the reader's own language** — see §9.1.
- Announcements with **mandatory read receipts** (e.g. new fire-safety SOP).
- **Shift handover log** per department — structured (open issues, VIPs, cash, notes), shown to the
  next shift automatically.
- Turn any message into a **task** or **maintenance ticket** with one tap; mentions of room
  numbers link to the room.
- Voice messages (with transcription + translation), photos, files.
- Quiet hours respecting the roster (no pushes when off shift, except emergencies).

### 9.1 Message translation (100+ languages)

Hotel staff come from everywhere: German, Italian, Bangla, Hindi, Tamil, Urdu, Bulgarian,
Turkish, Pashto, Romanian, Hungarian, Arabic, Ukrainian, Tagalog and more. Team Hub must let
everyone write in their own language and read in their own language.

**Two separate language systems**
| | UI languages | Communication languages |
|---|---|---|
| What | Menus, buttons, screens, documents | Chat messages, announcements, handover notes, task comments |
| Languages | 6 curated: en, de, it, es, bn, tr (more added over time) | **Any language the translation provider supports (100+)** |
| How | Human-reviewed translation files | Machine translation at runtime, cached |
| Staff choose | App language | *My language* (can differ, e.g. German UI + Pashto messages) |

**How it works**
1. Sender writes in any language; the language is **detected automatically** (sender can correct it).
2. The message is stored once in the original.
3. For each language present among the channel's members, a worker translates it **once**
   and caches it (`message_translations(message_id, lang, text, provider)`). A message to a
   20-person channel with 4 languages = 4 translations, not 20.
4. Readers see their language by default, with **"Show original"** always one tap away and a
   small "translated" marker.
5. Announcements and SOPs marked *important* can get a **human-reviewed translation** for
   key languages; otherwise machine translation is shown with a note.

**Provider strategy (pluggable `TranslationProvider`)**
- **Primary:** a broad-coverage MT API with an EU endpoint and a no-training/no-retention data
  agreement (e.g. Google Cloud Translation, which covers Pashto, Tamil, Urdu, Bangla, Hindi,
  Bulgarian, Turkish and others).
- **Quality tier:** DeepL for the European language pairs it supports well.
- **Context tier:** an LLM (e.g. Claude) for short messages with hotel slang and abbreviations
  ("VD 214", "OOO", "late co") and for **voice-message transcription + translation**.
- **Hotel glossary per property** (room names, departments, "Frühstücksbistro", people's names)
  so these are never translated wrongly.
- Routing per language pair is configuration, not code; providers can be swapped without
  changes to the apps.

**Script and rendering support**
- **Right-to-left** scripts (Urdu, Pashto, Arabic, Persian) render correctly per message
  (`dir="auto"`), even inside an otherwise left-to-right app.
- Fonts: Noto family bundled for Bengali, Devanagari (Hindi), Tamil, Arabic/Nastaliq (Urdu, Pashto),
  Cyrillic (Bulgarian) so nothing shows as empty boxes on cheap Android phones.
- Keyboards: the app accepts native input; voice messages help staff who prefer speaking to typing.

**Cost and privacy controls**
- Translate only on demand for large channels (members who need it), cache forever, and limit message
  length per call; monthly translation usage per tenant is metered (and can be priced into the
  subscription plan).
- Messages are sent to the provider without user identity; channels can be marked
  "no translation" (e.g. HR/confidential).
- Translation failures never block delivery — the original is shown, translation fills in later.

---

## 10. Internationalization (en, de, it, es, bn, tr — extendable)

- `packages/i18n` shared by all apps; **ICU MessageFormat** (plurals, gender), i18next on web
  and mobile.
- Locale-aware dates, numbers, currencies; per-property timezone.
- UI is built **RTL-ready from day one** (logical CSS properties, `dir` support) even though the
  6 UI languages are left-to-right — Team Hub already needs RTL for Urdu/Pashto messages, and an
  Urdu or Arabic UI can be added later without a redesign.
- New UI languages for the **staff apps** (e.g. Bulgarian, Hindi, Romanian) can be added later with
  machine-assisted translation plus native-speaker review — the 6-language list is a starting set,
  not a limit.
- **Three translation layers:**
  1. UI strings — translation files, managed in a translation platform (e.g. Tolgee / Crowdin);
     CI fails on missing keys for German and English.
  2. **Master data** — room type names, rate descriptions, extras, checklist items stored as
     translatable JSONB `{ "de": "...", "en": "..." }`.
  3. **Documents & messages** — invoices, confirmations, registration cards, emails/SMS rendered
     in the *guest's* language; legally required text in the property's country language.
- German is the primary language for the pilot; current Bengali hard-coded UI strings are
  extracted into translation files in Phase 0.

---

## 11. Compliance & security baseline

- **GDPR:** EU hosting, data-processing agreement, consent records, guest-data retention and
  deletion jobs, data export per guest, encryption of ID documents.
- **Austrian guest registration** (Meldegesetz / Meldeschein) and **Tirol tourist tax**
  (Aufenthaltsabgabe) monthly reporting to the tourism association — exact format and system to
  confirm with the client in discovery.
- **Statistik Austria** monthly accommodation statistics export.
- **Accounting export:** BMD / RZL (Austria) booking exports first; other countries' formats
  (e.g. DATEV) when those markets are added. Immutable financial records.
- Security: permission-based access, no public self-registration of staff, mandatory secrets,
  refresh-token rotation, Argon2id, 2FA for admins, rate limiting, audit log, PCI scope
  minimized via Channex/PSP tokenization.

---

## 12. Delivery roadmap

### Phase 0 — Foundation & discovery (≈ 4–5 weeks)
- On-site **discovery at Hwest Hall**: shadow front desk, housekeeping and night shift; collect
  current tools, reports, Channex/OTA setup, fiscal register, payroll provider, accountant.
- Fix critical security issues in the current code.
- Monorepo, NestJS module skeleton, Drizzle migrations, tenancy + RLS, permissions, audit, outbox,
  CI/CD, EU staging environment.
- i18n framework; extract existing strings; German + English first.
- Technical spikes: Channex API, RKSV signature provider, card terminal SDK, translation quality
  test with real hotel messages in Bangla, Hindi, Tamil, Urdu, Bulgarian, Turkish and Pashto
  (rated by native speakers from the client's team).

### Phase 1 — Core PMS + counter (≈ 10–12 weeks) → **pilot go-live at Hwest Hall**
Property setup · guests & companies · rates & packages (breakfast, parking, EV) · reservations ·
room plan · **Channex two-way sync** · counter check-in/out with registration card · folios,
payments, invoices, **RKSV fiscal receipts** · cashier shift · night audit · late check-in codes ·
core reports (occupancy, ADR, RevPAR, revenue, tourist tax, police/registration list).

### Phase 2 — Operations apps (≈ 8–10 weeks)
**Housekeeping app** · maintenance work orders · tasks & checklists · **Team Hub** (chat,
announcements, handover, **message translation in 100+ languages incl. RTL**, voice messages) ·
staff app basics.

### Phase 3 — Workforce & Austrian payroll preparation (≈ 8–10 weeks)
**Roster maker** with Austrian labour rules (AZG/ARG, KV Hotel- und Gastgewerbe) · time clock ·
leave · payroll preparation & BMD/RZL export to the accountant · roll out Goldener Engl as
second property of the group.

### Phase 4 — Native Austrian payroll & guest journey
**Austrian gross-to-net payroll** (payslips, 13th/14th salary, ELDA registrations & mBGM, L16),
parallel run with the accountant before switch-over · online pre-check-in & guest portal ·
online payment gateway · booking engine (or Channex booking engine) · it / es / bn / tr UI
translations complete.

### Phase 5 — Expansion discovery
Research payroll and fiscal rules for the next target countries (e.g. Germany, Switzerland,
Bangladesh) and add them as country packs once there is a customer for each.

### Phase 6+ — per `features.md`
Inventory & procurement (absorbs `hotelsupply/`), F&B/POS integration (Augustiner Keller),
MICE/seminars, preventive maintenance, energy & sustainability reporting, revenue management,
advanced group analytics.

**Pilot success criteria (end of Phase 1):** Hwest Hall runs a full day — Channex bookings in →
counter and late check-in → breakfast/parking charges → night audit → check-out with RKSV-valid
receipt and invoice → room turnover — without the previous PMS or spreadsheets.

---

## 13. What happens to the existing code

| Existing | Action |
|---|---|
| `app/backend` | Rewritten as NestJS modules; current SQL schema used as reference only |
| `app/frontend` | Keep layout and page designs; replace mock data with API hooks; extract strings to i18n |
| `hotelsupply/` | Retired; functionality moves into the Inventory module |
| `features.md` | Remains the product feature catalogue; this document defines architecture and order |

---

## 14. Top risks

| Risk | Mitigation |
|---|---|
| Austrian payroll errors (wrong net pay, late ELDA reports) | Accountant export first; native payroll only after a 2–3 month parallel run; yearly rule review by an Austrian payroll expert |
| Poor translation quality for less common languages (Pashto, Tamil) | Native-speaker test in Phase 0; per-pair provider routing; hotel glossary; "Show original" always available |
| Translation cost grows with chat volume | Translate once per language, cache, meter per tenant, price into plans |
| Fiscal non-compliance (RKSV) at go-live | Certified signature provider; tax-advisor review before pilot |
| Channex sync errors → overbookings | Idempotent revisions, reconciliation job, sync dashboard, alert tasks |
| Replacing the pilot's current PMS mid-season | Go-live in low season; data migration rehearsal; parallel run for 1–2 weeks |
| Scope of "Hotel OS" | Strict phase gates; each phase must be usable on its own |
| Tenant data leakage | RLS + automated policy tests + cross-tenant tests |

---

## 15. Open questions for the product owner / pilot client
1. Which PMS, fiscal cash register and payroll provider does Hwest Hall use today?
2. Is the Goldener Engl (and Augustiner Keller) in scope for the pilot, or a later rollout?
3. Card terminal / acquirer currently in use?
4. How does the late check-in work today (key box, PIN door locks, which lock vendor)?
5. Who files Tirol tourist tax and guest registration today, and in which system?
6. Payroll: in-house or via a tax accountant (Steuerberater/Lohnverrechner), and which software
   (BMD, RZL, other)? How many employees, and on which KV groups?
7. Is the Channex account already active with OTA mappings, or do we set it up?
8. Target go-live date / season constraints.
9. Which languages does the current staff actually speak and write (to prioritise translation
   testing)? Do any staff prefer voice messages over typing?

---

## 16. Hosting & infrastructure

Decided: **Cloudflare R2** for files, a **managed PostgreSQL** service, and a **VPS or managed
Node.js host** for the apps. All three fit the architecture. The points below are the
conditions that make them work for Hotel OS.

### 16.1 Deployment view

```
                         Cloudflare (DNS, TLS, WAF, rate limits, CDN)
           ┌───────────────────────┬──────────────────────┬───────────────────────┐
   app.hotelos…              api.hotelos…            files (R2, presigned)    Expo push / stores
   Web apps (static build:   │                                                 Housekeeping &
   admin, guest portal) on   │                                                 Staff apps
   Cloudflare Pages          │
                    ┌────────▼─────────────── EU VPS / managed Node host ─────────────┐
                    │  api (NestJS, 2+ instances, WebSockets)                          │
                    │  worker (BullMQ: Channex, night audit, payroll, translation…)   │
                    │  redis (queues, realtime pub/sub, cache)                         │
                    └────────┬───────────────────────────────────────┬────────────────┘
                             │ TLS, private network / allow-listed    │ S3 API
                    Managed PostgreSQL 16 (EU, PITR)          Cloudflare R2 (EU jurisdiction)
                    + read replica later                      buckets: documents, media, backups
```

### 16.2 Cloudflare R2 (files)
- **Good fit:** S3-compatible (AWS SDK v3 with the R2 endpoint), **no egress fees** (cheap for
  invoice PDFs, photos, voice messages), and **EU jurisdiction buckets** keep data in the EU (GDPR).
- **Buckets by sensitivity:**
  - `hotelos-documents-eu` — private: invoices, registration cards, ID scans, payslips, fiscal
    exports. Access only via short-lived presigned URLs issued by the API after a permission check.
  - `hotelos-media-eu` — private: chat attachments, voice messages, housekeeping/maintenance photos.
  - `hotelos-backups-eu` — database dumps; separate credentials, write-only from the backup job.
- Object keys always start with `org_id/property_id/…` so tenant data can be exported or deleted as a unit.
- **Retention:** Austrian law requires books and receipts to be kept for 7 years (BAO §132), so
  invoices, fiscal-register exports and payslips need retention rules; use R2 lifecycle rules and
  bucket locks for immutable records (confirm current R2 lock features during Phase 0).
- Uploads go **directly from the browser/app to R2** via presigned PUT (the API never streams large
  files); images are resized by the worker.
- ID-document scans are additionally **encrypted at application level** before upload.

### 16.3 Managed PostgreSQL
Any provider is fine **if it meets these requirements** — check them before choosing:

| Requirement | Why |
|---|---|
| EU region (Frankfurt / Vienna / Amsterdam) | GDPR, low latency to Austria |
| PostgreSQL 16+, extensions `btree_gist`, `pgcrypto`, `pg_trgm` | Double-booking constraint, encryption, guest search |
| **Point-in-time recovery** (≥ 7 days) + daily snapshots | RPO ≤ 15 min |
| Custom roles without superuser, RLS allowed | Tenant isolation design (§4.3) |
| Connection pooling that supports transactions | Our `SET LOCAL app.org_id` works inside transactions, so transaction-mode pooling is fine; session-level `SET` must never be used |
| Read replica option | Group reports later |
| **No scale-to-zero in production** | Front desk cannot wait for a cold start |

Candidates that meet this: Neon (EU, and branch-per-pull-request is excellent for previews;
disable scale-to-zero in prod), DigitalOcean Managed PostgreSQL (FRA1), Aiven, AWS RDS
(eu-central-1), Supabase (Frankfurt, use only the database). **Recommendation:** Neon for
dev/staging (branches per PR) and a provider with predictable always-on pricing for production
— or Neon with a fixed minimum compute.

Independent of the provider: a **nightly logical dump** (`pg_dump`) encrypted and stored in
R2 — a second copy outside the database provider for disaster recovery, restore tested monthly.

### 16.4 App hosting — VPS or managed Node.js
Hotel OS needs **long-running processes** (WebSockets for Team Hub and live boards, BullMQ
workers, scheduled night audit). This rules out pure serverless/edge functions for the API and
worker; both options below work.

| | VPS (e.g. Hetzner Falkenstein/Nuremberg, Netcup, OVH EU) | Managed Node (e.g. Render Frankfurt, Railway EU, Fly.io fra, DigitalOcean App Platform FRA) |
|---|---|---|
| Cost | Lowest | 2–4× higher |
| Ops work | You run OS updates, Docker, monitoring, Redis | Platform handles it |
| Scaling | Manual / add servers | Click or autoscale |
| Fit | Good once there is DevOps capacity | Best for a small team at the start |

**Recommendation:** ship everything as **Docker images** from day one, so the choice is
reversible. Start on a managed Node host (or a VPS with **Coolify/Dokploy** for a managed-like
experience), with:
- `api` — 2 instances behind the load balancer (zero-downtime deploys; the front desk is 24/7).
- `worker` — 1+ instances, separate from the API so heavy jobs never slow the counter.
- `redis` — Redis 7 with persistence (AOF), on the same private network; a regular Redis, not a
  per-request-billed serverless Redis, because BullMQ polls constantly.
- **Web apps** (admin, guest portal) as static builds on **Cloudflare Pages**; the API is
  proxied through Cloudflare.

### 16.5 Other services
| Need | Suggestion |
|---|---|
| Transactional email | EU provider (e.g. Postmark EU / Brevo / Mailjet) with SPF/DKIM/DMARC per tenant domain |
| SMS (late check-in codes) | EU-friendly provider (e.g. MessageBird/Bird, Vonage, Twilio) |
| Push notifications | Expo Push (FCM/APNs underneath) |
| Error tracking & logs | Sentry (EU region) + log shipping (Grafana Cloud EU / Better Stack) |
| Secrets | Host's secret store or Doppler/Infisical; never in the repo |
| CI/CD | GitHub Actions → build images → deploy staging on merge, production on tag |

### 16.6 Environments
`local` (Docker Compose: Postgres, Redis, MinIO as local R2 stand-in) → `preview` (per pull
request, Neon branch) → `staging` (EU, anonymised data, Channex sandbox) → `production` (EU).
