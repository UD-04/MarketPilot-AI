import * as React from 'react';

import { Logo } from '@/components/layout/logo';
import { SkipLink } from '@/components/layout/skip-link';
import { APP_TAGLINE } from '@/config/constants';
import { cn } from '@/lib/utils';

export interface AuthLayoutProps {
  children: React.ReactNode;
  /** Optional supporting copy rendered beneath the brand lockup. */
  eyebrow?: React.ReactNode;
  className?: string;
}

/**
 * Authentication shell — PLACEHOLDER.
 *
 * Provides the split-panel frame only. Sign-in, sign-up and recovery flows are
 * implemented by the auth feature module in a later phase.
 */
export function AuthLayout({ children, eyebrow, className }: AuthLayoutProps) {
  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <SkipLink />

      <aside
        aria-hidden="true"
        className="gradient-brand relative hidden overflow-hidden text-primary-foreground lg:flex lg:w-[42%] lg:flex-col lg:justify-between lg:p-12"
      >
        <div className="grid-backdrop absolute inset-0 opacity-10" />
        <div className="relative">
          <Logo className="text-primary-foreground" />
        </div>
        <p className="type-h3 relative max-w-sm text-balance">{APP_TAGLINE}</p>
      </aside>

      <main
        id="main-content"
        tabIndex={-1}
        className={cn(
          'flex flex-1 flex-col items-center justify-center px-4 py-12 outline-none sm:px-8',
          className,
        )}
      >
        <div className="w-full max-w-sm">
          <div className="mb-8 flex flex-col items-center gap-3 lg:hidden">
            <Logo />
          </div>
          {eyebrow}
          {children}
        </div>
      </main>
    </div>
  );
}
