# Environment Configuration

Copy `.env.example` to `.env.local` and fill in only what the current phase
needs. The foundation boots with **no configuration at all**.

---

## How it works

| Module | Scope | Behaviour |
| --- | --- | --- |
| `src/lib/env/schema.ts` | Both | Single declaration of every variable |
| `src/lib/env/client.ts` | Client + server | Parsed at import; `NEXT_PUBLIC_*` only |
| `src/lib/env/server.ts` | Server only | Lazy, memoised; throws if imported in the browser |

**Rules**

1. Never read `process.env` outside `src/lib/env`.
2. Anything without the `NEXT_PUBLIC_` prefix is a secret.
3. Add new variables to the schema *and* to `.env.example` in the same commit.
4. Use `requireServerEnv('KEY')` when a feature genuinely cannot run without it.

Invalid configuration fails fast with a readable, secret-free message.

---

## Variables

### Application

| Variable | Required | Default | Notes |
| --- | --- | --- | --- |
| `NODE_ENV` | no | `development` | Set by the runtime |
| `NEXT_PUBLIC_APP_MODE` | no | `development` | `development` · `demo` · `production` |
| `NEXT_PUBLIC_APP_NAME` | no | `MarketPilot AI` | Product name in UI and metadata |
| `NEXT_PUBLIC_APP_URL` | no | `http://localhost:3000` | Absolute base for metadata and OG tags |
| `NEXT_PUBLIC_MAINTENANCE_MODE` | no | `false` | Reserved for the maintenance redirect |

### Database — required from the data-layer phase

| Variable | Notes |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string (pooled in production) |
| `DIRECT_DATABASE_URL` | Direct connection used by Prisma Migrate |

### AI providers — required from the AI studio phase

`OPENAI_API_KEY` · `ANTHROPIC_API_KEY` · `AI_DEFAULT_MODEL` ·
`AI_REQUEST_TIMEOUT_MS` (default `30000`)

### Storage — Supabase

`NEXT_PUBLIC_SUPABASE_URL` · `NEXT_PUBLIC_SUPABASE_ANON_KEY` ·
`SUPABASE_SERVICE_ROLE_KEY` *(secret — server only)* · `SUPABASE_STORAGE_BUCKET`

### Payments — Stripe

`STRIPE_SECRET_KEY` · `STRIPE_WEBHOOK_SECRET` ·
`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`

### Authentication — Auth.js

`AUTH_SECRET` · `AUTH_URL` · `AUTH_GOOGLE_ID` · `AUTH_GOOGLE_SECRET` ·
`AUTH_GITHUB_ID` · `AUTH_GITHUB_SECRET`

Generate a secret with `openssl rand -base64 32`.

### Analytics & observability

`NEXT_PUBLIC_ANALYTICS_ENABLED` · `NEXT_PUBLIC_POSTHOG_KEY` ·
`NEXT_PUBLIC_POSTHOG_HOST` · `SENTRY_DSN` ·
`LOG_LEVEL` (`fatal` … `trace`, default `info`)

---

## Application modes

| Capability | development | demo | production |
| --- | :---: | :---: | :---: |
| External AI calls | ✅ | ❌ | ✅ |
| Live payments | ❌ | ❌ | ✅ |
| Persistent writes | ✅ | ❌ | ✅ |
| Diagnostics | ✅ | ❌ | ❌ |
| Environment banner | ✅ | ✅ | ❌ |
| Analytics | ❌ | ❌ | ✅ |

```ts
import { can, isDemoMode } from '@/config/app-mode';

if (can('allowExternalAiCalls')) { /* … */ }
```

Gate on capabilities, never on `NODE_ENV`.

---

## Secret handling

- `.env*` files are git-ignored except `.env.example`.
- Production secrets live in Vercel environment variables, scoped per environment.
- The logger redacts keys matching password, secret, token, API key, authorization, cookie, credential or session.
- Rotate any credential that has ever appeared in a log, screenshot or pull request.

---

## Deployment (Vercel)

1. Import the repository and set the framework preset to Next.js.
2. Add environment variables for Production, Preview and Development.
3. Set `NEXT_PUBLIC_APP_URL` to the deployment URL.
4. Set `NEXT_PUBLIC_APP_MODE=production` for the production environment.
5. Point `DIRECT_DATABASE_URL` at the non-pooled connection so migrations work.
