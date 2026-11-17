# Business modules

Each folder here is one bounded context from `docs/architecture-plan.md` §4.2
(platform, property, guests, rates, reservations, front-office, billing-fiscal, …).

Rules, enforced by `eslint-plugin-boundaries` (see `apps/api/eslint.config.mjs`):

1. A module may import its own files, `src/infrastructure/*` and `src/config/*`.
2. A module may import **another module only through that module's `index.ts`** (its public API).
   Deep imports such as `../reservations/reservation.repository` fail the lint.
3. Infrastructure and config never import business modules.
4. Cross-module side effects (for example check-out → housekeeping) go through events and the
   outbox, not direct calls into another module's internals.

`system/` is the reference example of the layout.
