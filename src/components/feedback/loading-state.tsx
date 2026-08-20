import * as React from 'react';

import { Skeleton } from '@/components/ui/skeleton';
import { Spinner } from '@/components/ui/spinner';
import { cn } from '@/lib/utils';

export interface LoadingStateProps extends React.ComponentPropsWithoutRef<'div'> {
  label?: string;
  /** `spinner` for short waits, `skeleton` for content-shaped placeholders. */
  variant?: 'spinner' | 'skeleton';
  fullHeight?: boolean;
  /** Number of skeleton rows when `variant="skeleton"`. */
  rows?: number;
}

export function LoadingState({
  label = 'Loading',
  variant = 'spinner',
  fullHeight = false,
  rows = 3,
  className,
  ...props
}: LoadingStateProps) {
  if (variant === 'skeleton') {
    return (
      <div
        data-slot="loading-state"
        aria-busy="true"
        aria-live="polite"
        className={cn('flex w-full flex-col gap-4', className)}
        {...props}
      >
        <span className="sr-only">{label}</span>
        {Array.from({ length: rows }, (_, index) => (
          <div key={index} className="flex items-center gap-4">
            <Skeleton shape="circle" className="size-10" />
            <div className="flex flex-1 flex-col gap-2">
              <Skeleton className="h-3.5 w-1/3" />
              <Skeleton className="h-3 w-2/3" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div
      data-slot="loading-state"
      aria-busy="true"
      aria-live="polite"
      className={cn(
        'flex flex-col items-center justify-center gap-3 py-12',
        fullHeight && 'min-h-[60vh]',
        className,
      )}
      {...props}
    >
      <Spinner size="lg" tone="brand" label={label} />
      <p className="type-body-sm text-muted-foreground" aria-hidden="true">
        {label}…
      </p>
    </div>
  );
}
