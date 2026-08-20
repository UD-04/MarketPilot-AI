import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { LoaderCircle } from '@/components/icons';
import { cn } from '@/lib/utils';

const spinnerVariants = cva('animate-spin', {
  variants: {
    size: {
      xs: 'size-3',
      sm: 'size-4',
      md: 'size-5',
      lg: 'size-6',
      xl: 'size-8',
    },
    tone: {
      current: 'text-current',
      brand: 'text-primary',
      muted: 'text-muted-foreground',
    },
  },
  defaultVariants: {
    size: 'md',
    tone: 'current',
  },
});

export interface SpinnerProps
  extends
    Omit<React.ComponentPropsWithoutRef<'span'>, 'children'>,
    VariantProps<typeof spinnerVariants> {
  /** Announced to assistive tech; rendered visually hidden. */
  label?: string;
}

export function Spinner({
  className,
  size,
  tone,
  label = 'Loading',
  ...props
}: SpinnerProps) {
  return (
    <span
      data-slot="spinner"
      role="status"
      className={cn('inline-flex items-center justify-center', className)}
      {...props}
    >
      <LoaderCircle className={cn(spinnerVariants({ size, tone }))} aria-hidden="true" />
      <span className="sr-only">{label}</span>
    </span>
  );
}

export { spinnerVariants };
