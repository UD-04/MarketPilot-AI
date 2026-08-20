# `src/features`

Feature-first modules. Each folder is a self-contained slice of the product and
owns its UI, hooks, server logic, schemas and types.

## Boundaries

| Layer | May import from |
| --- | --- |
| `src/app` | features, components, config, lib |
| `src/features/*` | components, hooks, lib, services, config, types |
| `src/components` | lib, config, types, hooks |
| `src/lib`, `src/utils` | config, types only |

A feature must never import another feature's internals. Promote shared code to
`src/lib`, `src/services` or `src/components` instead.

## Status — Phase 0A.1

Every module below is an intentionally empty boundary. No business logic,
routes, models or APIs exist yet.

- `auth`
- `dashboard`
- `ai`
- `analytics`
- `brands`
- `campaigns`
- `calendar`
- `billing`
- `notifications`
- `settings`
- `admin`
