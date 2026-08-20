import * as React from 'react';

import { EnvironmentBanner } from './environment-banner';
import { SkipLink } from './skip-link';
import { cn } from '@/lib/utils';

export interface AppShellProps {
  /** Sticky region above the main landmark. */
  header?: React.ReactNode;
  /** Persistent side navigation, rendered on `lg` and above. */
  sidebar?: React.ReactNode;
  footer?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

/**
 * Outermost application frame.
 *
 * Every layout shell composes this so the skip link, environment banner and
 * main landmark behave identically across public, app and admin surfaces.
 */
export function AppShell({
  header,
  sidebar,
  footer,
  children,
  className,
  contentClassName,
}: AppShellProps) {
  return (
    <div className={cn('flex min-h-dvh flex-col', className)}>
      <SkipLink />
      <EnvironmentBanner />
      {header}

      <div className="flex flex-1 flex-col lg:flex-row">
        {sidebar}
        <main
          id="main-content"
          tabIndex={-1}
          className={cn('flex min-w-0 flex-1 flex-col outline-none', contentClassName)}
        >
          {children}
        </main>
      </div>

      {footer}
    </div>
  );
}
