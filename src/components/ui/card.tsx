import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import { cn } from '@/lib/utils';

const cardVariants = cva(
  'flex flex-col rounded-xl text-card-foreground transition-shadow',
  {
    variants: {
      variant: {
        elevated: 'border border-border bg-card shadow-sm hover:shadow-md',
        flat: 'border border-border bg-card',
        muted: 'border border-border/70 bg-surface-muted',
        ghost: 'bg-transparent',
        gradient:
          'relative border border-border bg-gradient-to-br from-primary-subtle/60 to-card shadow-sm',
      },
      padding: {
        none: 'p-0',
        sm: 'p-4',
        md: 'p-6',
        lg: 'p-8',
      },
      interactive: {
        true: 'focus-ring cursor-pointer hover:border-border-strong',
      },
    },
    defaultVariants: {
      variant: 'elevated',
      padding: 'none',
    },
  },
);

export interface CardProps
  extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof cardVariants> {}

export function Card({ className, variant, padding, interactive, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      className={cn(cardVariants({ variant, padding, interactive }), className)}
      {...props}
    />
  );
}

export function CardHeader({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="card-header"
      className={cn('flex flex-col gap-1.5 p-6 pb-4', className)}
      {...props}
    />
  );
}

export function CardTitle({ className, ...props }: React.ComponentPropsWithoutRef<'h3'>) {
  return <h3 data-slot="card-title" className={cn('type-h5', className)} {...props} />;
}

export function CardDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'p'>) {
  return (
    <p
      data-slot="card-description"
      className={cn('type-body-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

export function CardAction({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return <div data-slot="card-action" className={cn('ml-auto', className)} {...props} />;
}

export function CardContent({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div data-slot="card-content" className={cn('p-6 pt-0', className)} {...props} />
  );
}

export function CardFooter({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        'mt-auto flex items-center gap-3 border-t border-border/70 p-6',
        className,
      )}
      {...props}
    />
  );
}

export { cardVariants };
