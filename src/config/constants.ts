import { clientEnv } from '@/lib/env/client';

/**
 * Product-level constants. Anything a marketer or designer might want to
 * change lives here rather than being scattered through components.
 */

export const APP_NAME = clientEnv.NEXT_PUBLIC_APP_NAME;
export const APP_TAGLINE = 'Your AI-Powered Marketing Command Center';
export const APP_DESCRIPTION =
  'MarketPilot AI unifies campaign planning, AI content generation, and performance analytics into a single marketing command center.';
export const APP_URL = clientEnv.NEXT_PUBLIC_APP_URL;
export const APP_VERSION = '0.1.0';
export const APP_LOCALE = 'en-US';
export const APP_TIMEZONE = 'UTC';

export const ORGANIZATION = {
  name: 'MarketPilot',
  legalName: 'MarketPilot AI',
  supportEmail: 'support@marketpilot.ai',
} as const;

export const siteConfig = {
  name: APP_NAME,
  tagline: APP_TAGLINE,
  description: APP_DESCRIPTION,
  url: APP_URL,
  version: APP_VERSION,
  locale: APP_LOCALE,
  ogImage: '/og-image.png',
  keywords: [
    'AI marketing platform',
    'marketing automation',
    'campaign management',
    'AI content generation',
    'marketing analytics',
    'SaaS',
  ],
} as const;

/** Breakpoints mirrored from `src/styles/tokens.css` (px). */
export const BREAKPOINTS = {
  xs: 384,
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
} as const;

/** Named device tiers used by the responsive standards. */
export const DEVICE_TIERS = {
  mobile: { min: 0, max: BREAKPOINTS.md - 1 },
  tablet: { min: BREAKPOINTS.md, max: BREAKPOINTS.lg - 1 },
  laptop: { min: BREAKPOINTS.lg, max: BREAKPOINTS.xl - 1 },
  desktop: { min: BREAKPOINTS.xl, max: Number.POSITIVE_INFINITY },
} as const;

/** Z-index scale mirrored from `src/styles/tokens.css`. */
export const Z_INDEX = {
  hide: -1,
  base: 0,
  raised: 10,
  sticky: 100,
  header: 200,
  drawer: 300,
  overlay: 400,
  modal: 500,
  popover: 600,
  toast: 700,
  tooltip: 800,
  command: 900,
  max: 9999,
} as const;

/** Motion durations in milliseconds, mirrored from the CSS motion scale. */
export const DURATION = {
  instant: 75,
  fast: 150,
  normal: 250,
  slow: 400,
  slower: 600,
} as const;

/** Keys used for browser persistence. Namespaced to avoid collisions. */
export const STORAGE_KEYS = {
  theme: 'marketpilot.theme',
  sidebarCollapsed: 'marketpilot.sidebar.collapsed',
  commandPaletteRecents: 'marketpilot.command.recents',
} as const;

/** Global keyboard shortcuts registered by the foundation. */
export const KEYBOARD_SHORTCUTS = {
  commandPalette: { key: 'k', meta: true, label: '⌘K' },
  closeOverlay: { key: 'Escape', meta: false, label: 'Esc' },
} as const;

export const PAGINATION_DEFAULTS = {
  page: 1,
  pageSize: 20,
  pageSizeOptions: [10, 20, 50, 100],
} as const;

export const HTTP_STATUS = {
  ok: 200,
  created: 201,
  noContent: 204,
  badRequest: 400,
  unauthorized: 401,
  forbidden: 403,
  notFound: 404,
  conflict: 409,
  unprocessable: 422,
  tooManyRequests: 429,
  serverError: 500,
} as const;
