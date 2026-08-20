# Architecture

**MarketPilot AI** — engineering architecture reference.
Last updated: Phase 0A.1 (v0.1.0).

---

## 1. Principles

Priority order, applied to every decision:

**Architecture → Scalability → Maintainability → Security → Performance → UI polish**

1. **Feature-first.** Business capability, not file type, defines module boundaries.
2. **One source of truth.** Tokens, icons, navigation and configuration are declared once.
3. **Explicit boundaries.** Server code cannot leak into the client; features cannot reach into each other.
4. **Composition over configuration.** Small primitives combine into complex surfaces.
5. **Accessible and responsive by default.** Not a later pass.
6. **Nothing fake.** No mock APIs, models, auth or AI responses. Architecture is prepared, never simulated.

---

## 2. Layered model

```
┌──────────────────────────────────────────────┐
│  app/            Routing, layouts, metadata  │  thin
├──────────────────────────────────────────────┤
│  features/*      Business capabilities       │  the product
├──────────────────────────────────────────────┤
│  components/     Design system + shells      │  presentation
├──────────────────────────────────────────────┤
│  services/       Third-party adapters        │  I/O boundary
├──────────────────────────────────────────────┤
│  server/         Server-only API + data      │  trust boundary
├──────────────────────────────────────────────┤
│  lib/ utils/ config/ types/   Foundation     │  no dependencies upward
└──────────────────────────────────────────────┘
```

### Import rules

| Layer | May import |
| --- | --- |
| `app` | features, components, providers, config, lib |
| `features/*` | components, hooks, lib, services, config, types |
| `components` | lib, utils, config, types, hooks |
| `services` | lib, config, types |
| `server` | services, lib, config, types |
| `lib`, `utils` | config, types |
| `config` | lib/env, types |
| `types` | nothing |

A feature never imports another feature's internals. Shared code is promoted to
`lib`, `services` or `components`.

---

## 3. Routing

The App Router uses route groups so each surface owns its shell without
polluting the URL:

| Group | URL prefix | Shell | Status |
| --- | --- | --- | --- |
| `(public)` | `/` | `PublicLayout` | Active |
| `(auth)` | `/` | `AuthLayout` | Placeholder — no routes |
| `(dashboard)` | `/` | `DashboardLayout` | Placeholder — no routes |
| `(admin)` | `/` | `AdminLayout` | Placeholder — no routes |

Special files at the root: `error.tsx` (route boundary), `global-error.tsx`
(root-layout boundary), `not-found.tsx`, `loading.tsx`, plus the standalone
`/maintenance` page.

Route files stay thin: metadata, data fetching and a single feature component.

---

## 4. Design system

### Token layers

1. **Primitive** — `--color-brand-500`, `--color-aurora-500`, type scale, radius, shadow, motion.
2. **Semantic** — `--primary`, `--muted-foreground`, `--destructive`, redefined under `.dark`.
3. **Bridge** — `@theme inline` maps semantic variables to Tailwind utilities.

Components consume layer 3 only. Changing a theme means editing one block of CSS.

Scales defined: colour, typography, spacing (4px grid), radius, shadow,
animation (duration + easing), z-index, container widths and breakpoints.

### Component contract

- Variants are declared with `class-variance-authority` — typed and discoverable.
- Shared vocabulary (`Tone`, `Size`, `Side`, `Alignment`) lives in `@/types/ui`.
- Every primitive forwards native props and exposes `data-slot` for targeting.
- Interactive elements ship focus-visible rings, labels and semantic HTML.
- Radix UI supplies behaviour (focus trapping, roving tabindex, ARIA wiring).

### Files

| Concern | Location |
| --- | --- |
| Tokens | `src/styles/tokens.css` |
| Typography classes | `src/styles/typography.css` |
| Shared utilities | `src/styles/utilities.css` |
| Global reset | `src/styles/globals.css` |
| TypeScript mirror | `src/config/design-tokens.ts` |

---

## 5. Provider architecture

`AppProviders` composes the global tree in a deliberate order:

```
ThemeProvider              colour scheme resolved first
└─ TooltipProvider         shared hover/focus delay
   └─ DialogProvider       promise-based confirm/alert service
      └─ ModalProvider     imperative modal stack
         └─ CommandPaletteProvider   ⌘K shell (placeholder)
            ├─ {children}
            └─ ToastProvider          paints above everything
```

Providers own *mechanism*; features supply *content*. None of them know
anything about the product domain.

---

## 6. Configuration and security

### Environment

`src/lib/env/schema.ts` declares every variable exactly once.

- **Server** (`env/server.ts`) — lazily parsed, memoised, throws if imported in the browser.
- **Client** (`env/client.ts`) — parsed at module load; keys referenced literally so Next.js can inline them.

Rules: no `process.env` outside `lib/env`; no secret without the
`NEXT_PUBLIC_` prefix ever reaches the client; missing optional integrations
degrade rather than crash the boot.

### Runtime modes

`development` / `demo` / `production` map to a capability matrix
(`src/config/app-mode.ts`) covering external AI calls, live payments,
persistent writes, diagnostics, the environment banner and analytics. Feature
gates call `can('allowExternalAiCalls')` rather than checking `NODE_ENV`.

### Transport security

Static headers in `next.config.ts`: `X-Content-Type-Options`,
`Referrer-Policy`, `Permissions-Policy`, plus `X-Frame-Options`,
`frame-ancestors` and HSTS in production. A full CSP is deferred until the
runtime dependency surface is known.

---

## 7. Error handling

| Level | Mechanism |
| --- | --- |
| Domain | `AppError` with an error code and *safe* user copy (`src/lib/errors.ts`) |
| Component | `<ErrorBoundary>` isolates a widget subtree |
| Route | `app/error.tsx` |
| Root layout | `app/global-error.tsx` (dependency-free, inline styles) |
| Missing route | `app/not-found.tsx` |

Technical details are only rendered in development mode. Users always see copy
from the error taxonomy — never a stack trace.

---

## 8. Data layer

PostgreSQL via Prisma. `prisma/schema.prisma` declares the datasource
(`DATABASE_URL` + `DIRECT_DATABASE_URL` for pooled deployments) and generator
only — **no models exist yet**.

The Prisma client singleton is deliberately absent: instantiating a client
before any model exists would create a build-time dependency on code
generation. It arrives in the same phase as the first model, under
`src/server/db/`.

---

## 9. Performance

| Concern | Approach |
| --- | --- |
| Fonts | Variable woff2 vendored into the repo, loaded via `next/font/local` — self-hosted, zero third-party requests, fallback metrics prevent CLS |
| Images | `next/image` with AVIF/WebP, device-size ladder and an explicit remote allowlist |
| Code splitting | Server Components by default; `'use client'` only on interactive leaves |
| Package imports | `optimizePackageImports` for `lucide-react`, `recharts`, `framer-motion` |
| Motion | Framer Motion used only for entrance transitions, disabled under `prefers-reduced-motion` |
| Caching | Static rendering by default; per-route revalidation is decided per feature |

---

## 10. Accessibility

Target: **WCAG 2.1 AA**.

- Skip link on every shell (`SkipLink` → `#main-content`).
- Semantic landmarks: `header`, `nav`, `main`, `footer`, `aside`.
- Global `:focus-visible` ring with an offset that works on both themes.
- Radix primitives supply focus trapping, escape handling and ARIA relationships.
- Icons are `aria-hidden` unless given a label; icon-only buttons require `aria-label`.
- Colour is never the only signal — tone is paired with an icon or text.
- `prefers-reduced-motion` is honoured globally in CSS and per-component in JS.

---

## 11. Testing

Vitest + Testing Library, jsdom environment.

- `src/tests/unit/` — pure logic (utils, theme, errors, validation)
- `src/tests/components/` — accessibility-focused component behaviour

Assertions target roles and accessible names rather than implementation details.

---

## 12. Decision log

| # | Decision | Rationale |
| --- | --- | --- |
| 1 | Tailwind v4 CSS-first config | Tokens live in CSS where the cascade already is; no JS config to keep in sync |
| 2 | Self-hosted fonts over Google Fonts | Deterministic offline builds, no third-party request, better privacy |
| 3 | Radix primitives, hand-written wrappers | Full control over markup and tokens while inheriting proven a11y behaviour |
| 4 | Route groups per surface | Each surface owns its shell without URL prefixes or duplicated layouts |
| 5 | No Prisma client yet | Avoids a build dependency on generated code that has no models |
| 6 | Icon registry module | Enables name-based configuration and prevents duplicate imports |
| 7 | Static headers over edge middleware | Zero edge runtime cost until middleware is genuinely required |
| 8 | Promise-based dialog service | Replaces `window.confirm` with an accessible, themed, awaitable API |
