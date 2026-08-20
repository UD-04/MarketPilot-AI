# MarketPilot AI

**Your AI-Powered Marketing Command Center**

An enterprise-grade AI marketing SaaS platform. This repository currently
contains the **project foundation** — the architecture, design system and
application shell that every future feature module plugs into.

> **Current phase:** `0A.1 — Project Foundation & Workspace Initialization`
> No business features are implemented yet. See [PROJECT_STATUS.md](./PROJECT_STATUS.md).

---

## Tech stack

| Layer | Technology |
| --- | --- |
| Framework | Next.js 15 (App Router) · React 19 · TypeScript (strict) |
| Styling | Tailwind CSS v4 · shadcn/ui conventions · Lucide icons · Framer Motion (minimal) |
| Backend | Next.js full-stack (route handlers + server actions) |
| Database | PostgreSQL |
| ORM | Prisma |
| Validation | Zod |
| Forms | React Hook Form |
| Charts | Recharts |
| Storage | Supabase Storage |
| Auth | Auth.js *(future phase)* |
| Payments | Stripe *(future phase)* |
| Deployment | Vercel |

---

## Getting started

### Prerequisites

- Node.js **20+**
- npm 10+
- PostgreSQL 14+ *(not required for this phase)*

### Install and run

```bash
git clone <repository-url>
cd MarketPilot-AI

npm install
cp .env.example .env.local

npm run dev
```

Open <http://localhost:3000>.

The foundation boots with zero configuration — every integration variable is
optional until the phase that introduces it.

### Available scripts

| Script | Purpose |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Production build |
| `npm run start` | Serve the production build |
| `npm run lint` | ESLint across the repository |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run test` | Vitest unit and component tests |
| `npm run format` | Prettier write |
| `npm run verify` | typecheck + lint + test (run before every PR) |
| `npm run prisma:generate` | Generate the Prisma client |

---

## Project structure

```
MarketPilot-AI/
├── prisma/                 # Datasource + generator (no models yet)
├── public/                 # Static assets, web manifest
├── docs/                   # Extended engineering documentation
└── src/
    ├── app/                # App Router: layouts, routes, error/loading UI
    │   ├── (public)/       # Marketing surface
    │   ├── (auth)/         # Auth shell        — placeholder
    │   ├── (dashboard)/    # Product shell     — placeholder
    │   ├── (admin)/        # Back-office shell — placeholder
    │   └── maintenance/    # Static maintenance page
    ├── assets/fonts/       # Self-hosted variable fonts
    ├── components/
    │   ├── ui/             # Design-system primitives
    │   ├── layout/         # Shells, container, header/footer, theme toggle
    │   ├── feedback/       # Empty / error / loading states, error boundary
    │   ├── motion/         # Framer Motion wrappers
    │   └── icons/          # Centralised Lucide registry
    ├── features/           # Feature-first modules (empty boundaries)
    ├── config/             # Constants, tokens, metadata, navigation, app mode
    ├── hooks/              # Shared React hooks
    ├── lib/                # env, logger, errors, theme, toast, utils
    ├── providers/          # Theme, toast, modal, dialog, command palette
    ├── server/             # Server-only code (API, DB) — empty
    ├── services/           # Third-party adapters — empty
    ├── middleware/         # Composable edge middleware — empty
    ├── styles/             # Global CSS, design tokens, typography
    ├── types/              # Shared TypeScript contracts
    ├── utils/              # cn, date, string, validation helpers
    └── tests/              # Vitest suites
```

---

## Key concepts

### Design tokens

All visual decisions live in `src/styles/tokens.css` as two layers: primitive
palette values and semantic role aliases that flip per theme. Components only
consume semantic tokens (`bg-primary`, `text-muted-foreground`, …), never raw
palette values. `src/config/design-tokens.ts` mirrors the scales for TypeScript.

### Theme system

Light, dark and system themes with `localStorage` persistence, OS-preference
support and flash-free switching. Use the `useTheme()` hook from `@/hooks`.

### Environment & security

Configuration is validated with Zod at module load:

- `@/lib/env/client` — `NEXT_PUBLIC_*` only, safe in the browser
- `@/lib/env/server` — secrets, throws immediately if imported client-side

No secret can reach the client bundle. Never read `process.env` directly.

### Application modes

`development` · `demo` · `production` — selected with `NEXT_PUBLIC_APP_MODE`.
Each mode declares capabilities (external AI calls, live payments, diagnostics)
in `src/config/app-mode.ts`. The switch exists; mode-specific behaviour is
implemented by the features that need it.

### Icons

`lucide-react` is imported in exactly one file. Everything else imports from
`@/components/icons`, and configuration references icons by name.

---

## Documentation

| Document | Contents |
| --- | --- |
| [ARCHITECTURE.md](./ARCHITECTURE.md) | Architectural decisions and module boundaries |
| [PROJECT_STATUS.md](./PROJECT_STATUS.md) | What is built, what is not |
| [CHANGELOG.md](./CHANGELOG.md) | Version history |
| [TODO.md](./TODO.md) | Roadmap and backlog |
| [KNOWN_ISSUES.md](./KNOWN_ISSUES.md) | Known limitations |
| [docs/](./docs) | Design system, environment and conventions references |

---

## Contributing

1. Branch from `main`.
2. Run `npm run verify` before opening a pull request.
3. Follow the conventions in [docs/conventions.md](./docs/conventions.md).
4. Implement only the scope of the current engineering specification.

---

© MarketPilot AI. All rights reserved.
