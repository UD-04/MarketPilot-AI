import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const containerVariants = cva('mx-auto w-full', {
  variants: {
    width: {
      content: 'max-w-content',
      page: 'max-w-page',
      wide: 'max-w-wide',
      full: 'max-w-none',
    },
    gutter: {
      none: 'px-0',
      sm: 'px-4',
      md: 'px-4 sm:px-6 lg:px-8',
      lg: 'px-4 sm:px-8 lg:px-12',
    },
  },
  defaultVariants: {
    width: 'page',
    gutter: 'md',
  },
});

export interface ContainerProps
  extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof containerVariants> {
  as?: 'div' | 'section' | 'main' | 'header' | 'footer' | 'nav';
}

/** Horizontal rhythm primitive — the only place page gutters are defined. */
export function Container({
  className,
  width,
  gutter,
  as = 'div',
  ...props
}: ContainerProps) {
  const Component = as;

  return (
    <Component
      data-slot="container"
      className={cn(containerVariants({ width, gutter }), className)}
      {...props}
    />
  );
}

export { containerVariants };
