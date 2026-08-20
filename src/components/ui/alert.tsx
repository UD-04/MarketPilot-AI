import { cva, type VariantProps } from 'class-variance-authority';
import * as React from 'react';

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  type LucideIcon,
} from '@/components/icons';
import { cn } from '@/lib/utils';

const alertVariants = cva(
  'relative grid w-full grid-cols-[auto_1fr] items-start gap-x-3 gap-y-1 rounded-lg border px-4 py-3.5 [&>svg]:mt-0.5 [&>svg]:size-4.5',
  {
    variants: {
      tone: {
        neutral:
          'border-border bg-surface-muted text-foreground [&>svg]:text-muted-foreground',
        info: 'border-info/25 bg-info-subtle text-foreground [&>svg]:text-info',
        success:
          'border-success/25 bg-success-subtle text-foreground [&>svg]:text-success',
        warning:
          'border-warning/30 bg-warning-subtle text-foreground [&>svg]:text-warning',
        destructive:
          'border-destructive/25 bg-destructive-subtle text-foreground [&>svg]:text-destructive',
      },
    },
    defaultVariants: {
      tone: 'neutral',
    },
  },
);

const TONE_ICON: Record<
  NonNullable<VariantProps<typeof alertVariants>['tone']>,
  LucideIcon
> = {
  neutral: Info,
  info: Info,
  success: CheckCircle2,
  warning: AlertTriangle,
  destructive: AlertCircle,
};

export interface AlertProps
  extends React.ComponentPropsWithoutRef<'div'>, VariantProps<typeof alertVariants> {
  /** Overrides the tone's default icon. Pass `null` to hide it. */
  icon?: React.ReactNode | null;
}

export function Alert({
  className,
  tone = 'neutral',
  icon,
  children,
  ...props
}: AlertProps) {
  const ToneIcon = TONE_ICON[tone ?? 'neutral'];

  return (
    <div
      data-slot="alert"
      role={tone === 'destructive' ? 'alert' : 'status'}
      className={cn(alertVariants({ tone }), className)}
      {...props}
    >
      {icon === null ? null : (icon ?? <ToneIcon aria-hidden="true" />)}
      <div className="col-start-2 flex flex-col gap-1">{children}</div>
    </div>
  );
}

export function AlertTitle({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'h5'>) {
  return (
    <h5
      data-slot="alert-title"
      className={cn('type-label leading-snug font-semibold', className)}
      {...props}
    />
  );
}

export function AlertDescription({
  className,
  ...props
}: React.ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      data-slot="alert-description"
      className={cn('type-body-sm text-muted-foreground', className)}
      {...props}
    />
  );
}

export { alertVariants };
