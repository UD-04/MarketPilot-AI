import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const sectionVariants = cva('w-full', {
  variants: {
    spacing: {
      none: 'py-0',
      sm: 'py-8 sm:py-10',
      md: 'py-12 sm:py-16',
      lg: 'py-16 sm:py-24',
      xl: 'py-20 sm:py-32',
    },
    tone: {
      default: '',
      muted: 'bg-surface-muted',
      inverse: 'bg-foreground text-background',
    },
  },
  defaultVariants: { spacing: 'md', tone: 'default' },
});

export interface SectionProps
  extends
    React.ComponentPropsWithoutRef<'section'>,
    VariantProps<typeof sectionVariants> {}

/** Vertical rhythm primitive for stacked page regions. */
export function Section({ className, spacing, tone, ...props }: SectionProps) {
  return (
    <section
      data-slot="section"
      className={cn(sectionVariants({ spacing, tone }), className)}
      {...props}
    />
  );
}

export { sectionVariants };
