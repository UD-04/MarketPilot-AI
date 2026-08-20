'use client';

import * as React from 'react';

import { AlertTriangle, RefreshCw } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { isDevelopmentMode } from '@/config/app-mode';
import { getUserMessage } from '@/lib/errors';
import { cn } from '@/lib/utils';

export interface ErrorStateProps extends React.ComponentPropsWithoutRef<'div'> {
  title?: string;
  /** Overrides the message derived from `error`. */
  description?: string;
  error?: unknown;
  /** Renders a retry button when provided. */
  onRetry?: () => void;
  retryLabel?: string;
  actions?: React.ReactNode;
  /** Fills the viewport — used by route-level error boundaries. */
  fullHeight?: boolean;
}

/**
 * Friendly, reusable error surface.
 *
 * Technical details are only revealed in development mode; users always see
 * safe copy sourced from the error taxonomy in `@/lib/errors`.
 */
export function ErrorState({
  title = 'Something went wrong',
  description,
  error,
  onRetry,
  retryLabel = 'Try again',
  actions,
  fullHeight = false,
  className,
  ...props
}: ErrorStateProps) {
  const message =
    description ?? (error ? getUserMessage(error) : 'Please try again in a moment.');
  const detail = isDevelopmentMode && error instanceof Error ? error.message : null;

  return (
    <div
      data-slot="error-state"
      role="alert"
      className={cn(
        'flex flex-col items-center justify-center gap-3 px-6 py-12 text-center',
        fullHeight && 'min-h-[60vh]',
        className,
      )}
      {...props}
    >
      <span className="flex size-11 items-center justify-center rounded-full bg-destructive-subtle text-destructive">
        <AlertTriangle className="size-5" aria-hidden="true" />
      </span>

      <div className="flex flex-col gap-1.5">
        <h2 className="type-h5">{title}</h2>
        <p className="type-body-sm max-w-md text-muted-foreground">{message}</p>
      </div>

      {detail ? (
        <pre className="max-w-lg overflow-x-auto rounded-md bg-muted px-3 py-2 text-left font-mono text-xs text-muted-foreground">
          {detail}
        </pre>
      ) : null}

      {onRetry || actions ? (
        <div className="mt-2 flex flex-wrap justify-center gap-2">
          {onRetry ? (
            <Button onClick={onRetry} leadingIcon={<RefreshCw aria-hidden="true" />}>
              {retryLabel}
            </Button>
          ) : null}
          {actions}
        </div>
      ) : null}
    </div>
  );
}
