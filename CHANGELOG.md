# Changelog

All notable changes to **MarketPilot AI** are documented here.

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and
this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [0.1.0] — 2026-08-20

Phase `0A.1 — Project Foundation & Workspace Initialization`.

Establishes the production-grade foundation. No business features.

### Added

**Project setup**
- Next.js 15 App Router with React 19 and strict TypeScript (`noUncheckedIndexedAccess`, `noImplicitOverride`)
- Path alias `@/*`, ESLint flat config, Prettier with Tailwind class sorting, EditorConfig
- Vitest + Testing Library (jsdom) with 21 unit and component tests
- npm scripts: `dev`, `build`, `lint`, `typecheck`, `test`, `format`, `verify`, Prisma helpers

**Design system**
- Two-layer token architecture in `src/styles/tokens.css` (primitive → semantic → Tailwind bridge)
- Scales for colour, typography, spacing, radius, shadow, motion, z-index, container widths and breakpoints
- Typography hierarchy: display, headings, body, lead, label, caption, overline, button, code
- Self-hosted Inter and JetBrains Mono variable fonts via `next/font/local`
- Global reset covering focus rings, selection, scrollbars and reduced motion

**Components**
- 24 primitives: accordion, alert, avatar, badge, breadcrumb, button, card, dialog, drawer, dropdown menu, input, label, loader, modal, pagination, separator, skeleton, spinner, tabs, textarea, tooltip, typography
- Feedback surfaces: empty state, error state, loading state, client error boundary
- Layout: app shell, container, section, logo, skip link, theme toggle, environment banner, public header/footer
- Layout shells: public, auth, dashboard, admin
- `FadeIn` motion wrapper honouring `prefers-reduced-motion`

**Providers**
- Theme provider (light / dark / system, persisted, flash-free)
- Toast provider with a transport-agnostic `toast` facade
- Modal provider with an imperative modal stack
- Dialog provider offering promise-based `confirm` and `alert`
- Command palette provider — ⌘K shell placeholder
- Tooltip provider with shared delay configuration

**Configuration**
- Zod-validated environment split into server and client modules with a runtime boundary guard
- Application modes (`development` / `demo` / `production`) with a capability matrix
- Navigation configuration for public, app and admin scopes
- Centralised metadata factory, product constants and a typed design-token mirror
- Centralised Lucide icon registry with name-based lookup

**Utilities & hooks**
- `cn`, date, string/number, and Zod validation helpers
- Structured isomorphic logger with automatic secret redaction
- Error taxonomy (`AppError`) with safe user-facing copy
- Hooks: `useMounted`, `useMediaQuery`, `usePrefersReducedMotion`, `useBreakpoint`, `useDeviceTier`, `useLocalStorage`, `useCopyToClipboard`, `useKeyboardShortcut`, `useTheme`

**Routes**
- `/` foundation overview, `/design-system` internal reference, `/maintenance` placeholder
- Root `error`, `global-error`, `not-found` and `loading` boundaries
- Route-group layouts for `(public)`, `(auth)`, `(dashboard)` and `(admin)`

**Infrastructure**
- Prisma schema with PostgreSQL datasource and generator (no models)
- Static security headers; frame-busting and HSTS applied in production only
- Image optimisation configuration with AVIF/WebP and an explicit remote allowlist
- `optimizePackageImports` for `lucide-react`, `recharts` and `framer-motion`
- Web manifest and SVG favicon

**Documentation**
- `README.md`, `ARCHITECTURE.md`, `PROJECT_STATUS.md`, `CHANGELOG.md`, `TODO.md`, `KNOWN_ISSUES.md`
- `docs/` with design-system, environment and conventions references
- Per-module README files for every feature boundary

### Security
- Server-only environment module throws if imported from client code
- Logger redacts keys matching password, secret, token, API key, authorization, cookie, credential or session
- No secrets committed; `.env.example` documents every variable

---

[0.1.0]: https://github.com/UD-04/MarketPilot-AI/releases/tag/v0.1.0
