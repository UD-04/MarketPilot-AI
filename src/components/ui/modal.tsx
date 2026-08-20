'use client';

import * as React from 'react';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  type DialogContentProps,
} from './dialog';

export interface ModalProps extends Pick<DialogContentProps, 'size' | 'hideCloseButton'> {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: React.ReactNode;
  description?: React.ReactNode;
  /** Rendered in the footer; omit for content-only modals. */
  footer?: React.ReactNode;
  children?: React.ReactNode;
  className?: string;
}

/**
 * Composed modal built on the Dialog primitive.
 *
 * Always labelled: `title` becomes the accessible name and `description` the
 * accessible description, so screen readers announce the modal correctly.
 */
export function Modal({
  open,
  onOpenChange,
  title,
  description,
  footer,
  children,
  className,
  size = 'md',
  hideCloseButton,
}: ModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent size={size} hideCloseButton={hideCloseButton} className={className}>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description ? <DialogDescription>{description}</DialogDescription> : null}
        </DialogHeader>
        {children}
        {footer ? <DialogFooter>{footer}</DialogFooter> : null}
      </DialogContent>
    </Dialog>
  );
}
