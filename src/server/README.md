# `src/server`

Server-only code. Nothing in this directory may be imported by a client
component; the environment guard in `@/lib/env/server` enforces the boundary at
runtime.

## Layout

```
server/
├── api/   # Route handlers, server actions and request/response mapping
└── db/    # Prisma client singleton, repositories and query helpers
```

## Status — Phase 0A.1

Empty by design.

- **No API routes.** Creating fake endpoints is explicitly out of scope.
- **No database access.** `prisma/schema.prisma` declares the datasource and
  generator only — there are no models, so no client is instantiated yet.

The Prisma singleton (`server/db/prisma.ts`) will be added in the same phase
that introduces the first model, so the generated client always exists before
anything imports it.
