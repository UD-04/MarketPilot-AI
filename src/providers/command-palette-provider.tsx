'use client';

import { Command } from 'cmdk';
import * as React from 'react';

import { Search } from '@/components/icons';
import { KEYBOARD_SHORTCUTS } from '@/config/constants';
import { useKeyboardShortcut } from '@/hooks/use-keyboard-shortcut';
import { cn } from '@/lib/utils';

export interface CommandPaletteContextValue {
  open: boolean;
  setOpen: (open: boolean) => void;
  toggle: () => void;
}

const CommandPaletteContext = React.createContext<CommandPaletteContextValue | null>(
  null,
);

/**
 * Command palette shell — PLACEHOLDER.
 *
 * Phase 0A.1 wires up the ⌘K trigger, the accessible dialog and the empty
 * state only. Command sources (navigation, actions, search) are registered by
 * later phases through this same provider.
 */
export function CommandPaletteProvider({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = React.useState(false);

  useKeyboardShortcut(
    KEYBOARD_SHORTCUTS.commandPalette.key,
    () => setOpen((prev) => !prev),
    {
      meta: true,
      allowInInputs: true,
    },
  );

  const value = React.useMemo<CommandPaletteContextValue>(
    () => ({ open, setOpen, toggle: () => setOpen((prev) => !prev) }),
    [open],
  );

  return (
    <CommandPaletteContext.Provider value={value}>
      {children}

      <Command.Dialog
        open={open}
        onOpenChange={setOpen}
        label="Command palette"
        shouldFilter
        overlayClassName="z-overlay bg-foreground/40 fixed inset-0 backdrop-blur-[2px]"
        contentClassName={cn(
          'z-command fixed top-[15vh] left-1/2 w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-border bg-popover text-popover-foreground shadow-xl',
        )}
      >
        <div className="flex items-center gap-2 border-b border-border px-4">
          <Search className="size-4 shrink-0 text-muted-foreground" aria-hidden="true" />
          <Command.Input
            placeholder="Search commands…"
            className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden rounded border border-border px-1.5 py-0.5 font-mono text-[0.625rem] text-muted-foreground sm:inline-block">
            Esc
          </kbd>
        </div>

        <Command.List className="max-h-80 overflow-y-auto p-2">
          <Command.Empty className="px-3 py-8 text-center text-sm text-muted-foreground">
            No commands available yet.
          </Command.Empty>
        </Command.List>
      </Command.Dialog>
    </CommandPaletteContext.Provider>
  );
}

export function useCommandPalette(): CommandPaletteContextValue {
  const context = React.useContext(CommandPaletteContext);

  if (!context) {
    throw new Error('useCommandPalette must be used within <CommandPaletteProvider>.');
  }

  return context;
}
