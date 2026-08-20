# Feature: `dashboard`

Workspace overview: summary widgets and activity surfaces.

**Status:** not implemented (Phase 0A.1 reserves the module boundary only).

## Expected structure

```
dashboard/
├── components/   # Feature-scoped UI (composed from @/components/ui)
├── hooks/        # Feature-scoped React hooks
├── server/       # Server actions and data access
├── lib/          # Pure feature logic
├── schemas/      # Zod contracts
└── types.ts      # Feature-scoped types
```

## Rules

- Never import from another feature's internals — cross-feature code belongs in
  `src/lib`, `src/services` or `src/components`.
- Shared primitives come from `@/components/ui`; do not fork them here.
- Route files under `src/app` stay thin and delegate to this module.
