'use client';

import * as React from 'react';

import { Modal } from '@/components/ui/modal';

type ModalSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ModalDescriptor {
  id: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  content?: React.ReactNode;
  footer?: React.ReactNode;
  size?: ModalSize;
  /** Blocks the escape key / overlay click. */
  dismissible?: boolean;
  onClose?: () => void;
}

export interface ModalContextValue {
  /** Pushes a modal onto the stack and returns its id. */
  open: (modal: Omit<ModalDescriptor, 'id'> & { id?: string }) => string;
  /** Closes a specific modal, or the topmost one when no id is given. */
  close: (id?: string) => void;
  closeAll: () => void;
  /** Ids of the currently mounted modals, bottom to top. */
  stack: readonly string[];
}

const ModalContext = React.createContext<ModalContextValue | null>(null);

let modalCounter = 0;

/**
 * Imperative modal orchestration.
 *
 * Features declare *what* to show; the provider owns mounting, stacking and
 * focus restoration. Nothing about the product domain lives here.
 */
export function ModalProvider({ children }: { children: React.ReactNode }) {
  const [modals, setModals] = React.useState<ModalDescriptor[]>([]);

  const close = React.useCallback((id?: string) => {
    setModals((current) => {
      if (current.length === 0) return current;

      const target = id
        ? current.find((modal) => modal.id === id)
        : current[current.length - 1];

      if (!target) return current;

      target.onClose?.();
      return current.filter((modal) => modal.id !== target.id);
    });
  }, []);

  const open = React.useCallback(
    (modal: Omit<ModalDescriptor, 'id'> & { id?: string }) => {
      modalCounter += 1;
      const id = modal.id ?? `modal-${modalCounter}`;

      setModals((current) => [
        ...current.filter((item) => item.id !== id),
        { ...modal, id },
      ]);

      return id;
    },
    [],
  );

  const closeAll = React.useCallback(() => {
    setModals((current) => {
      current.forEach((modal) => modal.onClose?.());
      return [];
    });
  }, []);

  const value = React.useMemo<ModalContextValue>(
    () => ({ open, close, closeAll, stack: modals.map((modal) => modal.id) }),
    [close, closeAll, modals, open],
  );

  return (
    <ModalContext.Provider value={value}>
      {children}
      {modals.map((modal) => (
        <Modal
          key={modal.id}
          open
          onOpenChange={(next) => {
            if (!next && modal.dismissible !== false) close(modal.id);
          }}
          title={modal.title}
          description={modal.description}
          footer={modal.footer}
          size={modal.size ?? 'md'}
          hideCloseButton={modal.dismissible === false}
        >
          {modal.content}
        </Modal>
      ))}
    </ModalContext.Provider>
  );
}

export function useModal(): ModalContextValue {
  const context = React.useContext(ModalContext);

  if (!context) {
    throw new Error('useModal must be used within <ModalProvider>.');
  }

  return context;
}
