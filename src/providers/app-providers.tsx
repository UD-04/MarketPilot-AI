'use client';

import * as React from 'react';

import { TooltipProvider } from '@/components/ui/tooltip';
import { CommandPaletteProvider } from './command-palette-provider';
import { DialogProvider } from './dialog-provider';
import { ModalProvider } from './modal-provider';
import { ThemeProvider } from './theme-provider';
import { ToastProvider } from './toast-provider';

/**
 * Single composition root for every global provider.
 *
 * Order matters: theme is outermost so overlay surfaces inherit the resolved
 * colour scheme; the toast outlet renders last so it always paints on top.
 */
export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider delayDuration={200} skipDelayDuration={300}>
        <DialogProvider>
          <ModalProvider>
            <CommandPaletteProvider>
              {children}
              <ToastProvider />
            </CommandPaletteProvider>
          </ModalProvider>
        </DialogProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}
