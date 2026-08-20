# TODO

Backlog for **MarketPilot AI**. Items are grouped by phase and only move into a
sprint when a matching engineering specification exists.

Legend: `[ ]` pending · `[~]` in progress · `[x]` done

---

## Phase 0A.1 — Foundation ✅

- [x] Project scaffolding, TypeScript, linting, formatting, tests
- [x] Design token architecture and typography hierarchy
- [x] Component library (24 primitives + state surfaces)
- [x] Theme system with persistence and system preference
- [x] Global provider tree
- [x] Layout shells for all four surfaces
- [x] Navigation configuration
- [x] Environment validation and security boundary
- [x] Error, loading, 404 and maintenance surfaces
- [x] Documentation set

---

## Phase 0A.2 — Awaiting specification

- [ ] Scope to be defined by the next engineering specification

---

## Foundation follow-ups

Deferred deliberately; not blockers for the next phase.

- [ ] Edge middleware entrypoint composing the maintenance redirect
- [ ] Content Security Policy with per-request nonces
- [ ] Interactive navigation: active route, sidebar collapse, mobile drawer
- [ ] Command palette command sources and registration API
- [ ] `robots.ts` and `sitemap.ts`
- [ ] Open Graph image generation via `next/og`
- [ ] Storybook or an expanded design-system reference
- [ ] Visual regression and axe-core accessibility checks in CI
- [ ] GitHub Actions pipeline running `npm run verify`
- [ ] Additional primitives: select, combobox, checkbox, radio, switch, slider, calendar, data table, toast action patterns

---

## Planned modules

Each depends on its own specification.

### Authentication (`features/auth`)
- [ ] Auth.js configuration with Prisma adapter
- [ ] Email/password and OAuth providers
- [ ] Session handling, route protection, role model
- [ ] Sign-in, sign-up, recovery and verification screens

### Data layer
- [ ] Prisma schema: users, organizations, memberships
- [ ] Prisma client singleton with connection pooling
- [ ] Migration and seed strategy
- [ ] Repository pattern under `server/db`

### AI studio (`features/ai`)
- [ ] Provider adapter with streaming
- [ ] Prompt templates and model selection
- [ ] Token accounting and rate limiting
- [ ] Deterministic demo-mode fixtures

### Product modules
- [ ] Dashboard overview widgets
- [ ] Campaign lifecycle management
- [ ] Content calendar and scheduling
- [ ] Brand kits and asset storage (Supabase)
- [ ] Analytics with Recharts
- [ ] Notification delivery and preferences
- [ ] Workspace and member settings
- [ ] Billing with Stripe: plans, invoices, usage limits
- [ ] Admin back-office: users, usage, flags, audit log

---

## Technical debt

None recorded. See [KNOWN_ISSUES.md](./KNOWN_ISSUES.md) for current limitations.
