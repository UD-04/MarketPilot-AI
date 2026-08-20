'use client';

import { useTheme as useNextTheme } from 'next-themes';
import * as React from 'react';

import { getNextTheme, isThemePreference, suspendThemeTransitions } from '@/lib/theme';
import type { ResolvedTheme, ThemePreference } from '@/types/theme';
import { useMounted } from './use-mounted';

export interface UseThemeResult {
  /** The user's stored preference. */
  theme: ThemePreference;
  /** The scheme currently painted. `undefined` until hydration completes. */
  resolvedTheme: ResolvedTheme | undefined;
  systemTheme: ResolvedTheme | undefined;
  setTheme: (theme: ThemePreference) => void;
  /** Cycles light → dark → system. */
  cycleTheme: () => void;
  /** False during SSR/first paint — use it to avoid hydration mismatches. */
  mounted: boolean;
}

/**
 * Typed wrapper around next-themes.
 *
 * Adds preference validation, a transition suspension so switching does not
 * animate the whole page, and a hydration-safe `mounted` flag.
 */
export function useTheme(): UseThemeResult {
  const { theme, setTheme, resolvedTheme, systemTheme } = useNextTheme();
  const mounted = useMounted();

  const preference: ThemePreference = isThemePreference(theme) ? theme : 'system';

  const applyTheme = React.useCallback(
    (next: ThemePreference) => {
      suspendThemeTransitions();
      setTheme(next);
    },
    [setTheme],
  );

  const cycleTheme = React.useCallback(() => {
    applyTheme(getNextTheme(preference));
  }, [applyTheme, preference]);

  return {
    theme: preference,
    resolvedTheme: resolvedTheme as ResolvedTheme | undefined,
    systemTheme: systemTheme as ResolvedTheme | undefined,
    setTheme: applyTheme,
    cycleTheme,
    mounted,
  };
}
