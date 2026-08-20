import { STORAGE_KEYS } from '@/config/constants';
import type { ResolvedTheme, ThemeOption, ThemePreference } from '@/types/theme';

/** Persistence key shared by the provider and the anti-flash script. */
export const THEME_STORAGE_KEY = STORAGE_KEYS.theme;

export const DEFAULT_THEME: ThemePreference = 'system';

export const THEME_OPTIONS: readonly ThemeOption[] = [
  { value: 'light', label: 'Light' },
  { value: 'dark', label: 'Dark' },
  { value: 'system', label: 'System' },
] as const;

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === 'light' || value === 'dark' || value === 'system';
}

/** Reads the OS colour-scheme preference. Defaults to light on the server. */
export function getSystemTheme(): ResolvedTheme {
  if (typeof window === 'undefined') return 'light';
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

/** Collapses a preference into the scheme that will actually be painted. */
export function resolveTheme(preference: ThemePreference): ResolvedTheme {
  return preference === 'system' ? getSystemTheme() : preference;
}

/** Cycles light → dark → system, used by the keyboard-accessible toggle. */
export function getNextTheme(current: ThemePreference): ThemePreference {
  const order: ThemePreference[] = ['light', 'dark', 'system'];
  const index = order.indexOf(current);
  return order[(index + 1) % order.length] ?? DEFAULT_THEME;
}

/**
 * Temporarily disables colour transitions so switching themes does not animate
 * every element on the page (a common source of jank on large layouts).
 */
export function suspendThemeTransitions(durationMs = 120): void {
  if (typeof document === 'undefined') return;

  const { documentElement } = document;
  documentElement.classList.add('theme-transition-suspended');

  window.setTimeout(() => {
    documentElement.classList.remove('theme-transition-suspended');
  }, durationMs);
}
