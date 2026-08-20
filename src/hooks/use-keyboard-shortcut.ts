'use client';

import * as React from 'react';

export interface KeyboardShortcutOptions {
  /** Requires Cmd on macOS / Ctrl elsewhere. */
  meta?: boolean;
  shift?: boolean;
  alt?: boolean;
  /** Fires even while a form field has focus. */
  allowInInputs?: boolean;
  enabled?: boolean;
  preventDefault?: boolean;
}

const EDITABLE_TAGS = new Set(['INPUT', 'TEXTAREA', 'SELECT']);

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return EDITABLE_TAGS.has(target.tagName) || target.isContentEditable;
}

/** Registers a global keyboard shortcut for the lifetime of the component. */
export function useKeyboardShortcut(
  key: string,
  handler: (event: KeyboardEvent) => void,
  {
    meta = false,
    shift = false,
    alt = false,
    allowInInputs = false,
    enabled = true,
    preventDefault = true,
  }: KeyboardShortcutOptions = {},
): void {
  const handlerRef = React.useRef(handler);
  handlerRef.current = handler;

  React.useEffect(() => {
    if (!enabled) return;

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() !== key.toLowerCase()) return;
      if (meta !== (event.metaKey || event.ctrlKey)) return;
      if (shift !== event.shiftKey) return;
      if (alt !== event.altKey) return;
      if (!allowInInputs && isEditableTarget(event.target)) return;

      if (preventDefault) event.preventDefault();
      handlerRef.current(event);
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [allowInInputs, alt, enabled, key, meta, preventDefault, shift]);
}
