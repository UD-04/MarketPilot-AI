/**
 * Typed mirror of the CSS design tokens.
 *
 * CSS remains the source of truth for rendering; this module exists so that
 * TypeScript surfaces (charts, canvas exports, docs) can reference the same
 * scale without hardcoding values.
 */

export const RADIUS_SCALE = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const;
export type RadiusToken = (typeof RADIUS_SCALE)[number];

export const SHADOW_SCALE = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', 'glow'] as const;
export type ShadowToken = (typeof SHADOW_SCALE)[number];

export const SPACING_SCALE = [
  0, 0.5, 1, 1.5, 2, 3, 4, 5, 6, 8, 10, 12, 16, 20, 24, 32,
] as const;
export type SpacingToken = (typeof SPACING_SCALE)[number];

export const TYPOGRAPHY_SCALE = [
  'type-display-lg',
  'type-display-md',
  'type-display-sm',
  'type-h1',
  'type-h2',
  'type-h3',
  'type-h4',
  'type-h5',
  'type-h6',
  'type-lead',
  'type-body-lg',
  'type-body',
  'type-body-sm',
  'type-label',
  'type-caption',
  'type-overline',
  'type-button',
  'type-code',
] as const;
export type TypographyToken = (typeof TYPOGRAPHY_SCALE)[number];

export const SEMANTIC_COLOR_TOKENS = [
  'background',
  'foreground',
  'surface',
  'surface-muted',
  'card',
  'popover',
  'primary',
  'secondary',
  'muted',
  'accent',
  'success',
  'warning',
  'destructive',
  'info',
  'border',
  'input',
  'ring',
] as const;
export type SemanticColorToken = (typeof SEMANTIC_COLOR_TOKENS)[number];

export const CHART_COLORS = [
  'var(--chart-1)',
  'var(--chart-2)',
  'var(--chart-3)',
  'var(--chart-4)',
  'var(--chart-5)',
] as const;

export const CONTAINER_WIDTHS = {
  content: '48rem',
  page: '80rem',
  wide: '96rem',
} as const;
export type ContainerWidth = keyof typeof CONTAINER_WIDTHS;

export const EASING = {
  outQuart: 'cubic-bezier(0.25, 1, 0.5, 1)',
  inOutQuart: 'cubic-bezier(0.76, 0, 0.24, 1)',
  spring: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
} as const;
