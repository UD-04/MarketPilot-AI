import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const skeletonVariants = cva('animate-pulse bg-muted', {
  variants: {
    shape: {
      line: 'h-4 w-full rounded-md',
      block: 'h-24 w-full rounded-lg',
      circle: 'aspect-square rounded-full',
      pill: 'h-6 w-20 rounded-full',
    },
  },
  defaultVariants: {
    shape: 'line',
  },
});

export interface SkeletonProps
  extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof skeletonVariants> {}

export function Skeleton({ className, shape, ...props }: SkeletonProps) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(skeletonVariants({ shape }), className)}
      {...props}
    />
  );
}

/** Convenience helper for multi-line text placeholders. */
export function SkeletonText({
  lines = 3,
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'> & { lines?: number }) {
  return (
    <div className={cn('flex flex-col gap-2', className)} {...props}>
      {Array.from({ length: lines }, (_, index) => (
        <Skeleton
          key={index}
          className={index === lines - 1 && lines > 1 ? 'w-3/5' : undefined}
        />
      ))}
    </div>
  );
}

export { skeletonVariants };
