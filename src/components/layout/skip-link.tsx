import * as React from 'react';

import { cn } from '@/lib/utils';

export interface SkipLinkProps extends React.ComponentPropsWithoutRef<'a'> {
  targetId?: string;
}

/**
 * WCAG 2.4.1 bypass block. Visually hidden until focused, then pinned to the
 * top-left so keyboard users can jump straight to the main landmark.
 */
export function SkipLink({
  targetId = 'main-content',
  className,
  children = 'Skip to main content',
  ...props
}: SkipLinkProps) {
  return (
    <a
      href={`#${targetId}`}
      className={cn(
        'focus-ring sr-only rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[9999]',
        className,
      )}
      {...props}
    >
      {children}
    </a>
  );
}
