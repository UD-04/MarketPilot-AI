import localFont from 'next/font/local';

/**
 * Font loading strategy.
 *
 * The variable font files are vendored into `src/assets/fonts` and served from
 * our own origin. Compared to fetching from Google Fonts this:
 *   - removes a third-party request (privacy + one less DNS/TLS round trip)
 *   - makes builds deterministic and offline-capable
 *   - keeps `next/font` benefits: preloading, self-hosting and CSS inlining
 *
 * `size-adjust` fallback metrics are declared so swapping from the system font
 * causes no cumulative layout shift.
 *
 * Variables are consumed by the token layer (`--font-sans` / `--font-mono` in
 * `src/styles/tokens.css`).
 */

export const fontSans = localFont({
  src: './../assets/fonts/inter-latin-variable.woff2',
  variable: '--font-inter',
  display: 'swap',
  weight: '100 900',
  style: 'normal',
  preload: true,
  fallback: [
    'ui-sans-serif',
    'system-ui',
    '-apple-system',
    'Segoe UI',
    'Roboto',
    'sans-serif',
  ],
  adjustFontFallback: 'Arial',
});

export const fontMono = localFont({
  src: './../assets/fonts/jetbrains-mono-latin-variable.woff2',
  variable: '--font-jetbrains-mono',
  display: 'swap',
  weight: '100 800',
  style: 'normal',
  preload: false,
  fallback: ['ui-monospace', 'SFMono-Regular', 'Menlo', 'Consolas', 'monospace'],
});

export const fontVariables = `${fontSans.variable} ${fontMono.variable}`;
