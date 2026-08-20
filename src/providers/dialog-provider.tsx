'use client';

import * as React from 'react';

import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export interface ConfirmOptions {
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  /** Styles the confirm action for irreversible operations. */
  destructive?: boolean;
}

export interface AlertOptions {
  title: string;
  description?: string;
  closeLabel?: string;
}

export interface DialogContextValue {
  /** Resolves `true` when confirmed, `false` when dismissed. */
  confirm: (options: ConfirmOptions) => Promise<boolean>;
  /** Resolves once acknowledged. */
  alert: (options: AlertOptions) => Promise<void>;
}

const DialogContext = React.createContext<DialogContextValue | null>(null);

type DialogState =
  | { kind: 'confirm'; options: ConfirmOptions; resolve: (value: boolean) => void }
  | { kind: 'alert'; options: AlertOptions; resolve: () => void }
  | null;

/**
 * Promise-based confirmation service.
 *
 * Replaces ad-hoc `window.confirm` calls with an accessible, themed dialog
 * that any feature can await.
 */
export function DialogProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = React.useState<DialogState>(null);

  const settle = React.useCallback((confirmed: boolean) => {
    setState((current) => {
      if (!current) return null;
      if (current.kind === 'confirm') current.resolve(confirmed);
      else current.resolve();
      return null;
    });
  }, []);

  const value = React.useMemo<DialogContextValue>(
    () => ({
      confirm: (options) =>
        new Promise<boolean>((resolve) =>
          setState({ kind: 'confirm', options, resolve }),
        ),
      alert: (options) =>
        new Promise<void>((resolve) => setState({ kind: 'alert', options, resolve })),
    }),
    [],
  );

  const isConfirm = state?.kind === 'confirm';

  return (
    <DialogContext.Provider value={value}>
      {children}

      <Dialog
        open={state !== null}
        onOpenChange={(open) => {
          if (!open) settle(false);
        }}
      >
        <DialogContent size="sm" role="alertdialog">
          <DialogHeader>
            <DialogTitle>{state?.options.title ?? ''}</DialogTitle>
            {state?.options.description ? (
              <DialogDescription>{state.options.description}</DialogDescription>
            ) : null}
          </DialogHeader>

          <DialogFooter>
            {isConfirm ? (
              <>
                <Button variant="outline" onClick={() => settle(false)}>
                  {state.options.cancelLabel ?? 'Cancel'}
                </Button>
                <Button
                  variant={state.options.destructive ? 'destructive' : 'primary'}
                  onClick={() => settle(true)}
                  autoFocus
                >
                  {state.options.confirmLabel ?? 'Confirm'}
                </Button>
              </>
            ) : (
              <Button onClick={() => settle(true)} autoFocus>
                {state?.kind === 'alert'
                  ? (state.options.closeLabel ?? 'Got it')
                  : 'Got it'}
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DialogContext.Provider>
  );
}

export function useDialog(): DialogContextValue {
  const context = React.useContext(DialogContext);

  if (!context) {
    throw new Error('useDialog must be used within <DialogProvider>.');
  }

  return context;
}
