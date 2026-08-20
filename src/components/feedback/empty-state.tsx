import * as React from 'react';

import { Icon, type IconName } from '@/components/icons';
import { cn } from '@/lib/utils';

export interface EmptyStateProps extends React.ComponentPropsWithoutRef<'div'> {
  icon?: IconName;
  title: string;
  description?: string;
  /** Primary and secondary calls to action. */
  actions?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
}

const SIZE_CLASS = {
  sm: 'gap-2 px-4 py-8',
  md: 'gap-3 px-6 py-12',
  lg: 'gap-4 px-6 py-20',
} as const;

/** Neutral placeholder for surfaces that have no content yet. */
export function EmptyState({
  icon = 'Inbox',
  title,
  description,
  actions,
  size = 'md',
  className,
  ...props
}: EmptyStateProps) {
  return (
    <div
      data-slot="empty-state"
      className={cn(
        'flex flex-col items-center justify-center text-center',
        SIZE_CLASS[size],
        className,
      )}
      {...props}
    >
      <span className="mb-1 flex size-11 items-center justify-center rounded-full bg-muted text-muted-foreground">
        <Icon name={icon} className="size-5" />
      </span>
      <h3 className="type-h6">{title}</h3>
      {description ? (
        <p className="type-body-sm max-w-sm text-muted-foreground">{description}</p>
      ) : null}
      {actions ? (
        <div className="mt-2 flex flex-wrap justify-center gap-2">{actions}</div>
      ) : null}
    </div>
  );
}
