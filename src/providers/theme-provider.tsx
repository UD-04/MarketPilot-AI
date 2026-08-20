'use client';

import { ThemeProvider as NextThemesProvider } from 'next-themes';
import * as React from 'react';

import { DEFAULT_THEME, THEME_STORAGE_KEY } from '@/lib/theme';

/**
 * Colour-scheme provider.
 *
 * - Persists the preference under a namespaced storage key
 * - Honours the OS setting when the preference is `system`
 * - Applies the class strategy so Tailwind's `dark:` variant works
 * - Disables transitions during the swap to avoid a full-page repaint flash
 */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme={DEFAULT_THEME}
      enableSystem
      enableColorScheme
      disableTransitionOnChange
      storageKey={THEME_STORAGE_KEY}
      themes={['light', 'dark']}
    >
      {children}
    </NextThemesProvider>
  );
}
