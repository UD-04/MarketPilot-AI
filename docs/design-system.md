# Design System

A live reference is available at `/design-system` while the dev server is running.

---

## Token layers

| Layer | Where | Example | Consumed by |
| --- | --- | --- | --- |
| Primitive | `@theme` in `tokens.css` | `--color-brand-600` | semantic layer only |
| Semantic | `:root` / `.dark` | `--primary`, `--muted-foreground` | the bridge |
| Bridge | `@theme inline` | `--color-primary` → `bg-primary` | components |

**Rule:** components use bridge utilities (`bg-primary`, `text-muted-foreground`).
Never reference a primitive palette value in a component.

---

## Scales

### Colour

Semantic roles: `background`, `foreground`, `surface`, `surface-muted`, `card`,
`popover`, `primary`, `secondary`, `muted`, `accent`, `success`, `warning`,
`destructive`, `info`, `border`, `border-strong`, `input`, `ring`,
`chart-1…5`, `sidebar*`.

Most roles ship a `-foreground` pair and the status roles add a `-subtle`
background variant. All values are `oklch()` for perceptually even ramps.

### Typography

| Class | Use |
| --- | --- |
| `type-display-lg/md/sm` | Marketing hero copy |
| `type-h1` … `type-h6` | Section hierarchy |
| `type-lead` | Introductory paragraph |
| `type-body-lg/body/body-sm` | Running text |
| `type-label` | Form labels, dense UI |
| `type-caption` | Secondary metadata |
| `type-overline` | Uppercase eyebrow |
| `type-button` | Interactive labels |
| `type-code` | Inline code |

Prefer the `<Heading>` and `<Text>` primitives — they keep the semantic element
and the visual level independent, so heading outlines stay correct.

### Spacing

4px grid driven by Tailwind's `--spacing` base. Use `gap-*` and flex/grid
layouts; avoid margins on shared components so parents control rhythm.

### Radius · Shadow · Motion · Z-index

- **Radius:** `xs` → `3xl`, all derived from `--radius` (0.75rem).
- **Shadow:** `xs` → `2xl` plus `glow` for brand emphasis.
- **Motion:** durations `instant` (75ms) → `slower` (600ms); easings `out-quart`, `in-out-quart`, `spring`.
- **Z-index:** named scale from `hide` (-1) to `max` (9999). Never hardcode a z-index — extend the scale.

### Breakpoints (mobile-first)

| Token | Width | Tier |
| --- | --- | --- |
| `xs` | 384px | Large phone |
| `sm` | 640px | Landscape phone |
| `md` | 768px | Tablet |
| `lg` | 1024px | Laptop |
| `xl` | 1280px | Desktop |
| `2xl` | 1536px | Large desktop |

Use `useBreakpoint()` / `useDeviceTier()` only when CSS cannot express the need.

### Containers

`content` (48rem) · `page` (80rem) · `wide` (96rem) — applied through
`<Container width="…">`, the only place page gutters are defined.

---

## Component inventory

### Primitives — `@/components/ui`

| Component | Notable API |
| --- | --- |
| `Button` | `variant` ×7, `size` ×7, `loading`, `asChild`, leading/trailing icons |
| `Input` / `Textarea` | `inputSize`, `aria-invalid` styling, `autoResize` |
| `Label` | `required` marker with screen-reader text |
| `Card` | `variant` ×5, `padding`, `interactive` + header/content/footer parts |
| `Badge` | `tone` ×8, `size` ×3, optional status `dot` |
| `Alert` | `tone` ×5 with automatic tone icon |
| `Avatar` | sizes, `ring`, `AvatarGroup` with `max` overflow |
| `Spinner` / `Loader` | inline vs block, with `overlay` mode |
| `Skeleton` | `shape` ×4 plus `SkeletonText` |
| `Separator` | horizontal/vertical, optional centred `label` |
| `Tooltip` | `TooltipHint` convenience wrapper |
| `DropdownMenu` | items, checkbox, radio, sub-menus, shortcuts |
| `Tabs` | `pill` and `underline` variants |
| `Dialog` / `Modal` | sizes, always labelled and described |
| `Drawer` | four sides, header/body/footer parts |
| `Accordion` | animated, single or multiple |
| `Breadcrumb` | parts plus `BreadcrumbTrail` renderer |
| `Pagination` | ellipsis logic exported as `buildPageRange` |
| `Heading` / `Text` / `Code` | typography primitives |

### States — `@/components/feedback`

`EmptyState` · `ErrorState` · `LoadingState` · `ErrorBoundary`

### Layout — `@/components/layout`

`AppShell` · `Container` · `Section` · `Logo` · `SkipLink` · `ThemeToggle` ·
`EnvironmentBanner` · `PublicHeader` · `PublicFooter` ·
shells: `PublicLayout`, `AuthLayout`, `DashboardLayout`, `AdminLayout`

---

## Authoring rules

1. **Variants via CVA.** Every visual option is a typed variant, not a prop soup.
2. **Forward native props.** Spread the rest onto the root element.
3. **Expose `data-slot`.** Enables styling and testing without class coupling.
4. **Compose, don't fork.** Feature UI wraps primitives; it never copies them.
5. **Tone vocabulary is shared.** `neutral | brand | success | warning | destructive | info`.
6. **Accessibility is not optional.** Labels, roles, focus states and keyboard paths ship with the component.

---

## Icons

```tsx
import { Icon, Sparkles } from '@/components/icons';

<Sparkles className="size-4" aria-hidden="true" />
<Icon name="Sparkles" aria-label="AI generated" />
```

`lucide-react` is imported in `src/components/icons/index.tsx` and nowhere else.
Configuration files reference icons by `IconName` so they stay serialisable.

To add an icon: import it in the registry, add it to the `icons` object and the
re-export block. The `IconName` union updates automatically.

---

## Theming

```tsx
const { theme, resolvedTheme, setTheme, cycleTheme, mounted } = useTheme();
```

Always guard theme-dependent rendering with `mounted` to avoid hydration
mismatches. Transitions are suspended during a switch so the page does not
animate every element at once.
