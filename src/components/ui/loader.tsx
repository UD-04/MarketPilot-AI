import * as React from 'react';

import { cn } from '@/lib/utils';
import { Spinner } from './spinner';

export interface LoaderProps extends React.ComponentPropsWithoutRef<'div'> {
  label?: string;
  /** Centres the loader in the available space. */
  fullHeight?: boolean;
  /** Dims and blurs the content behind the loader. */
  overlay?: boolean;
}

/**
 * Block-level loading indicator. Use <Spinner> for inline affordances and
 * <LoadingState> when the surface also needs supporting copy.
 */
export function Loader({
  className,
  label = 'Loading',
  fullHeight = false,
  overlay = false,
  ...props
}: LoaderProps) {
  return (
    <div
      data-slot="loader"
      className={cn(
        'flex flex-col items-center justify-center gap-3 py-10',
        fullHeight && 'min-h-[50vh]',
        overlay && 'absolute inset-0 z-10 bg-background/70 backdrop-blur-sm',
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
