import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

/**
 * Typography primitives.
 *
 * Variants map 1:1 onto the `.type-*` classes defined in
 * `src/styles/typography.css`, keeping the hierarchy in one place.
 */

const headingVariants = cva('text-foreground', {
  variants: {
    level: {
      'display-lg': 'type-display-lg',
      'display-md': 'type-display-md',
      'display-sm': 'type-display-sm',
      h1: 'type-h1',
      h2: 'type-h2',
      h3: 'type-h3',
      h4: 'type-h4',
      h5: 'type-h5',
      h6: 'type-h6',
    },
  },
  defaultVariants: { level: 'h2' },
});

type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6';

export interface HeadingProps
  extends React.ComponentPropsWithoutRef<'h2'>, VariantProps<typeof headingVariants> {
  /** Semantic element — decoupled from the visual level for correct outlines. */
  as?: HeadingTag;
  asChild?: boolean;
}

const LEVEL_TO_TAG: Record<NonNullable<HeadingProps['level']>, HeadingTag> = {
  'display-lg': 'h1',
  'display-md': 'h1',
  'display-sm': 'h2',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  h5: 'h5',
  h6: 'h6',
};

export function Heading({
  className,
  level = 'h2',
  as,
  asChild,
  ...props
}: HeadingProps) {
  const Component = asChild ? Slot : (as ?? LEVEL_TO_TAG[level ?? 'h2']);

  return (
    <Component
      data-slot="heading"
      className={cn(headingVariants({ level }), className)}
      {...props}
    />
  );
}

const textVariants = cva('', {
  variants: {
    variant: {
      lead: 'type-lead',
      'body-lg': 'type-body-lg',
      body: 'type-body',
      'body-sm': 'type-body-sm',
      label: 'type-label',
      caption: 'type-caption',
      overline: 'type-overline',
    },
    tone: {
      default: 'text-foreground',
      muted: 'text-muted-foreground',
      brand: 'text-primary',
      success: 'text-success',
      warning: 'text-warning',
      destructive: 'text-destructive',
      inverse: 'text-background',
    },
    weight: {
      normal: 'font-normal',
      medium: 'font-medium',
      semibold: 'font-semibold',
      bold: 'font-bold',
    },
  },
  defaultVariants: { variant: 'body', tone: 'default' },
});

export interface TextProps
  extends React.ComponentPropsWithoutRef<'p'>, VariantProps<typeof textVariants> {
  as?: 'p' | 'span' | 'div' | 'strong' | 'small';
  asChild?: boolean;
}

export function Text({
  className,
  variant,
  tone,
  weight,
  as = 'p',
  asChild,
  ...props
}: TextProps) {
  const Component = asChild ? Slot : as;

  return (
    <Component
      data-slot="text"
      className={cn(textVariants({ variant, tone, weight }), className)}
      {...props}
    />
  );
}

export function Code({ className, ...props }: React.ComponentPropsWithoutRef<'code'>) {
  return <code data-slot="code" className={cn('type-code', className)} {...props} />;
}

export { headingVariants, textVariants };
