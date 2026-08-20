'use client';

import * as React from 'react';

import { logger } from '@/lib/logger';

/** Copies text to the clipboard and exposes a transient "copied" flag. */
export function useCopyToClipboard(resetAfterMs = 2000) {
  const [copied, setCopied] = React.useState(false);
  const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(
    () => () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const copy = React.useCallback(
    async (value: string): Promise<boolean> => {
      if (typeof navigator === 'undefined' || !navigator.clipboard) return false;

      try {
        await navigator.clipboard.writeText(value);
        setCopied(true);

        if (timeoutRef.current) clearTimeout(timeoutRef.current);
        timeoutRef.current = setTimeout(() => setCopied(false), resetAfterMs);

        return true;
      } catch (error) {
        logger.warn('Clipboard write failed', { error });
        return false;
      }
    },
    [resetAfterMs],
  );

  return { copied, copy } as const;
}
