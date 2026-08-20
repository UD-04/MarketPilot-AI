'use client';

import { Toaster } from 'sonner';
import * as React from 'react';

import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Info,
  LoaderCircle,
} from '@/components/icons';
import { useTheme } from '@/hooks/use-theme';

/**
 * Global toast outlet.
 *
 * Toasts are dispatched imperatively via `toast()` from `@/lib/toast`, so no
 * feature code needs to reach for the underlying library directly.
 */
export function ToastProvider() {
  const { resolvedTheme } = useTheme();

  return (
    <Toaster
      theme={resolvedTheme ?? 'system'}
      position="bottom-right"
      richColors={false}
      closeButton
      gap={10}
      offset={16}
      visibleToasts={4}
      toastOptions={{
        classNames: {
          toast:
            'group !bg-popover !text-popover-foreground !border-border !rounded-lg !shadow-lg !font-sans',
          title: '!type-label !text-foreground',
          description: '!type-body-sm !text-muted-foreground',
          actionButton: '!bg-primary !text-primary-foreground !rounded-md',
          cancelButton: '!bg-muted !text-muted-foreground !rounded-md',
        },
      }}
      icons={{
        success: <CheckCircle2 className="size-4 text-success" aria-hidden="true" />,
        info: <Info className="size-4 text-info" aria-hidden="true" />,
        warning: <AlertTriangle className="size-4 text-warning" aria-hidden="true" />,
        error: <AlertCircle className="size-4 text-destructive" aria-hidden="true" />,
        loading: (
          <LoaderCircle
            className="size-4 animate-spin text-muted-foreground"
            aria-hidden="true"
          />
        ),
      }}
    />
  );
}
