'use client';

import * as React from 'react';

/**
 * True once the component has hydrated on the client.
 * Guards rendering that depends on browser-only state (theme, media queries).
 */
export function useMounted(): boolean {
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    setMounted(true);
  }, []);

  return mounted;
}
