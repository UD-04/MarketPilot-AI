'use client';

import * as React from 'react';

import { Badge } from '@/components/ui/badge';
import { APP_MODE, APP_MODE_LABEL, appModeCapabilities } from '@/config/app-mode';

/**
 * Persistent, dismissible marker for non-production environments so nobody
 * mistakes a demo or development build for the live product.
 */
export function EnvironmentBanner() {
  const [dismissed, setDismissed] = React.useState(false);

  if (!appModeCapabilities.showEnvironmentBanner || dismissed) return null;

  return (
    <div
      role="status"
      className="flex items-center justify-center gap-2 border-b border-border bg-surface-muted px-4 py-1.5 text-xs text-muted-foreground"
    >
      <Badge tone="brand" size="sm" dot>
        {APP_MODE_LABEL[APP_MODE]}
      </Badge>
      <span className="hidden sm:inline">
        This environment is not connected to production data.
      </span>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="focus-ring ml-2 rounded-sm underline underline-offset-2 hover:text-foreground"
      >
        Dismiss
      </button>
    </div>
  );
}
