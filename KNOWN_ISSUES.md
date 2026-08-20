# Known Issues

Current limitations of **MarketPilot AI**.
Last reviewed: v0.1.0 (Phase 0A.1).

> No defects are open. Everything below is an intentional consequence of the
> foundation-only scope, recorded so it is never mistaken for a bug.

---

## Intentional limitations

### 1. Navigation links are inert
Entries in `src/config/navigation/*` are marked `disabled: true` and render as
non-interactive markers.
**Reason:** the target routes do not exist; the specification forbids
implementing navigation behaviour in this phase.
**Resolves in:** the phase that introduces the corresponding routes.

### 2. Empty route groups
`(auth)`, `(dashboard)` and `(admin)` contain a layout but no pages, so their
shells are never rendered at runtime.
**Reason:** shells are required deliverables; pages are not.
**Resolves in:** the first phase to add routes to each group.

### 3. No Prisma client
`prisma/schema.prisma` declares only a datasource and generator. No client
singleton exists and `prisma generate` produces an empty client.
**Reason:** creating fake models is explicitly out of scope, and instantiating a
client before generation would break builds.
**Resolves in:** the data-layer phase.

### 4. Command palette has no commands
⌘K opens an accessible, empty palette.
**Reason:** specified as a placeholder.
**Resolves in:** the phase that introduces command sources.

### 5. Demo mode has no fixtures
`NEXT_PUBLIC_APP_MODE=demo` flips the capability matrix but changes no
behaviour, because no feature reads it yet.
**Reason:** the specification requires configuration only.
**Resolves in:** the AI studio phase.

### 6. Maintenance page is not routed automatically
`NEXT_PUBLIC_MAINTENANCE_MODE` is validated but nothing redirects to
`/maintenance`; the page must be visited directly.
**Reason:** the redirect belongs in edge middleware, which is not registered yet.
**Tracked in:** [TODO.md](./TODO.md) → Foundation follow-ups.

---

## Environment notes

### Content Security Policy not enforced
Only `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` and —
in production — `X-Frame-Options`, `frame-ancestors` and HSTS are sent. A full
CSP requires knowing the runtime dependency surface (auth, analytics, storage)
and nonce plumbing.
**Risk:** low while no third-party scripts are loaded.

### Frame-busting is production-only
`X-Frame-Options` and `frame-ancestors` are omitted in development so preview
tooling can embed the app in an iframe.
**Risk:** none — clickjacking is not a threat model for a local dev server.

### Fonts are vendored
Inter and JetBrains Mono variable woff2 files live in `src/assets/fonts`
(latin subset, ~88 kB total) rather than being fetched from Google Fonts.
**Reason:** deterministic offline builds, no third-party request, better privacy.
**Trade-off:** extending character coverage means adding subset files manually.

---

## Compatibility

| Area | Requirement |
| --- | --- |
| Node.js | 20+ (enforced via `engines`) |
| Browsers | Evergreen Chrome, Edge, Firefox, Safari 16.4+ |
| CSS | Requires `oklch()`, `@layer`, CSS nesting and container-relative units |

Safari below 16.4 will not render the token palette correctly. Tailwind v4
targets modern baseline browsers by design; no polyfill is planned.

---

## Reporting

Open a GitHub issue including: expected behaviour, actual behaviour,
reproduction steps, environment (OS, browser, Node version) and the value of
`NEXT_PUBLIC_APP_MODE`.
