'use client';

import * as React from 'react';

import { ErrorState } from '@/components/feedback/error-state';
import { Button } from '@/components/ui/button';
import { logger } from '@/lib/logger';
import Link from 'next/link';

/**
 * Route-level error boundary.
 * Catches render/data failures for every segment below the root layout.
 */
export default function GlobalRouteError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    logger.error('Unhandled route error', { digest: error.digest, error });
  }, [error]);

  return (
    <ErrorState
      fullHeight
      error={error}
      onRetry={reset}
      actions={
        <Button variant="outline" asChild>
          <Link href="/">Back to home</Link>
        </Button>
      }
    />
  );
}
