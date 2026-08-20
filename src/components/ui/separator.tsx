'use client';

import * as SeparatorPrimitive from '@radix-ui/react-separator';
import * as React from 'react';

import { cn } from '@/lib/utils';

export interface SeparatorProps extends React.ComponentPropsWithoutRef<
  typeof SeparatorPrimitive.Root
> {
  /** Optional centred label, e.g. "or". */
  label?: React.ReactNode;
}

export function Separator({
  className,
  orientation = 'horizontal',
  decorative = true,
  label,
  ...props
}: SeparatorProps) {
  if (label && orientation === 'horizontal') {
    return (
      <div
        className={cn('flex items-center gap-3', className)}
        data-slot="separator-labelled"
      >
        <SeparatorPrimitive.Root
          decorative={decorative}
          orientation="horizontal"
          className="h-px flex-1 bg-border"
          {...props}
        />
        <span className="type-caption shrink-0">{label}</span>
        <SeparatorPrimitive.Root
          decorative
          orientation="horizontal"
          className="h-px flex-1 bg-border"
        />
      </div>
    );
  }

  return (
    <SeparatorPrimitive.Root
      data-slot="separator"
      decorative={decorative}
      orientation={orientation}
      className={cn(
        'shrink-0 bg-border',
        orientation === 'horizontal' ? 'h-px w-full' : 'h-full w-px',
        className,
      )}
      {...props}
    />
  );
}
