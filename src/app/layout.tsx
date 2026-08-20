import type { Metadata, Viewport } from 'next';

import '@/styles/globals.css';

import { baseMetadata, baseViewport } from '@/config/metadata';
import { AppProviders } from '@/providers/app-providers';
import { fontVariables } from './fonts';

export const metadata: Metadata = baseMetadata;
export const viewport: Viewport = baseViewport;

/**
 * Root layout.
 *
 * Owns the document shell, font variables and the global provider tree.
 * `suppressHydrationWarning` is required because the theme provider writes the
 * colour-scheme class onto <html> before React hydrates.
 */
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" dir="ltr" suppressHydrationWarning className={fontVariables}>
      <body className="min-h-dvh bg-background text-foreground antialiased">
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
