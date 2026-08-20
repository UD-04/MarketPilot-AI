import Link from 'next/link';
import * as React from 'react';

import { APP_NAME, APP_TAGLINE } from '@/config/constants';
import { cn } from '@/lib/utils';

export interface LogoProps extends React.ComponentPropsWithoutRef<'a'> {
  /** Hides the wordmark, keeping only the mark. */
  markOnly?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

const MARK_SIZE = {
  sm: 'size-7 rounded-md',
  md: 'size-8 rounded-lg',
  lg: 'size-10 rounded-xl',
} as const;

const WORDMARK_SIZE = {
  sm: 'text-sm',
  md: 'text-base',
  lg: 'text-lg',
} as const;

/** Brand lockup. The only component allowed to render the product wordmark. */
export function Logo({ className, markOnly = false, size = 'md', ...props }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label={`${APP_NAME} — ${APP_TAGLINE}`}
      className={cn('focus-ring group flex items-center gap-2.5 rounded-md', className)}
      {...props}
    >
      <span
        aria-hidden="true"
        className={cn(
          'gradient-brand grid place-items-center font-bold text-primary-foreground shadow-sm transition-transform group-hover:scale-105',
          MARK_SIZE[size],
        )}
      >
        <svg viewBox="0 0 24 24" fill="none" className="size-[60%]" aria-hidden="true">
          <path
            d="M4 19 12 5l8 14-8-4-8 4Z"
            fill="currentColor"
            fillOpacity="0.95"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      </span>

      {markOnly ? (
        <span className="sr-only">{APP_NAME}</span>
      ) : (
        <span className={cn('font-semibold tracking-tight', WORDMARK_SIZE[size])}>
          {APP_NAME}
        </span>
      )}
    </Link>
  );
}
