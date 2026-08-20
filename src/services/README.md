# `src/services`

Adapters for third-party systems. Each service exposes a narrow, typed
interface so feature code never talks to a vendor SDK directly — which keeps
providers swappable and makes demo mode possible.

## Planned adapters

| Service | Provider | Phase |
| --- | --- | --- |
| `ai` | OpenAI / Anthropic | AI studio |
| `storage` | Supabase Storage | Brand assets |
| `payments` | Stripe | Billing |
| `email` | Transactional provider | Notifications |
| `analytics` | PostHog | Instrumentation |

## Contract

Every adapter must:

1. Read configuration through `@/lib/env/server` — never `process.env` directly.
2. Return a `Result<T>` (see `@/types/common`) rather than throwing raw vendor errors.
3. Respect `appModeCapabilities` so demo mode never issues billable calls.

## Status — Phase 0A.1

Empty by design. No credentials are consumed and no network calls are made.
