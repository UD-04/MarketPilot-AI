# Coding Conventions

---

## TypeScript

- `strict` is on, plus `noUncheckedIndexedAccess` and `noImplicitOverride`.
- **No `any`.** Use `unknown` and narrow. If unavoidable, justify it in a comment.
- Prefer `type` for unions and `interface` for object shapes that may be extended.
- Use inline type imports: `import { type Foo, bar } from '…'` (enforced by ESLint).
- Export types alongside the component or function they describe.
- Derive types instead of duplicating them: `type X = (typeof CONST)[number]`.

## Naming

| Kind | Convention | Example |
| --- | --- | --- |
| Files | kebab-case | `use-media-query.ts` |
| Components | PascalCase | `ThemeToggle` |
| Hooks | `use` prefix | `useBreakpoint` |
| Constants | SCREAMING_SNAKE | `STORAGE_KEYS` |
| Types | PascalCase, no `I` prefix | `NavItem` |
| Booleans | `is` / `has` / `can` / `should` | `isDemoMode` |
| Event handlers | `handle*` internally, `on*` as props | `handleSubmit`, `onSelect` |

## React

- Server Components by default. Add `'use client'` only where interactivity lives, as deep in the tree as possible.
- Function declarations for components, not `React.FC`.
- One component per file; co-locate tiny helpers used only by that component.
- Derive state during render instead of syncing it in effects.
- Effects are for subscriptions and imperative browser APIs — not data flow.
- Keys must be stable identifiers, never array indexes for reorderable lists.

## Styling

- Compose classes with `cn()` exclusively.
- Semantic tokens only — no hex values, no raw palette variables in components.
- Mobile-first: base styles target the smallest viewport, then layer `sm:`, `md:`, …
- Never hardcode a z-index; use the named scale.
- Variants belong in CVA, not in conditional class strings.

## Imports

Order (Prettier and ESLint keep this stable):

1. External packages
2. `@/components`
3. `@/hooks`, `@/lib`, `@/utils`
4. `@/config`, `@/types`
5. Relative imports

Always use the `@/` alias for cross-directory imports; reserve relative paths
for siblings.

## Comments

Explain **why**, never **what**. Document non-obvious constraints, security
boundaries and deliberate trade-offs. Delete commented-out code. No TODOs
without a matching entry in [TODO.md](../TODO.md).

## Accessibility checklist

- [ ] Reachable and operable by keyboard alone
- [ ] Visible focus indicator
- [ ] Semantic element (`button` for actions, `a` for navigation)
- [ ] Accessible name on every control
- [ ] Icon-only controls carry `aria-label`; decorative icons are `aria-hidden`
- [ ] Colour is never the sole signal
- [ ] Contrast meets AA (4.5:1 body, 3:1 large text and UI)
- [ ] Live regions announce async state changes

## Testing

- Query by role and accessible name; avoid test-ids and class selectors.
- Test behaviour and contracts, not implementation details.
- Every exported utility with branching logic gets a unit test.
- Bug fixes ship with a regression test.

## Git

Conventional Commits:

```
feat(ai): add streaming response handler
fix(theme): prevent flash on first paint
docs(architecture): record the font hosting decision
```

Types: `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`.

## Pull request checklist

- [ ] `npm run verify` passes (typecheck + lint + tests)
- [ ] Scope matches the current engineering specification — nothing extra
- [ ] No secrets, keys or `.env` files committed
- [ ] New environment variables added to the schema and `.env.example`
- [ ] Documentation updated when behaviour or architecture changed
- [ ] Verified in both light and dark themes
- [ ] Verified at mobile, tablet and desktop widths
