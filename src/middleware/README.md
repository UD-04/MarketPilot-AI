# `src/middleware`

Composable edge-middleware units.

Next.js executes a single `src/middleware.ts` entrypoint. To keep that file
readable as the platform grows, individual concerns live here and are composed
into one chain.

## Planned units

| Unit | Responsibility | Phase |
| --- | --- | --- |
| `maintenance` | Redirect to `/maintenance` when `NEXT_PUBLIC_MAINTENANCE_MODE` is on | Foundation follow-up |
| `auth` | Session validation and route protection | Auth |
| `rate-limit` | Per-IP and per-account throttling | AI studio |
| `locale` | Locale negotiation | Internationalisation |

## Status — Phase 0A.1

No middleware entrypoint is registered. Security headers are applied statically
via `headers()` in `next.config.ts`, which costs nothing at the edge and needs
no runtime.
