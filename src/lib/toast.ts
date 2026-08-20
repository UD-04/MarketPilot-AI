import { toast as sonnerToast, type ExternalToast } from 'sonner';

/**
 * Toast facade.
 *
 * The rest of the codebase imports from here rather than from `sonner`, so the
 * notification transport can be swapped without touching feature code.
 */

type ToastOptions = ExternalToast;

export const toast = {
  message: (message: string, options?: ToastOptions) => sonnerToast(message, options),
  success: (message: string, options?: ToastOptions) =>
    sonnerToast.success(message, options),
  error: (message: string, options?: ToastOptions) => sonnerToast.error(message, options),
  warning: (message: string, options?: ToastOptions) =>
    sonnerToast.warning(message, options),
  info: (message: string, options?: ToastOptions) => sonnerToast.info(message, options),
  loading: (message: string, options?: ToastOptions) =>
    sonnerToast.loading(message, options),
  dismiss: (id?: string | number) => sonnerToast.dismiss(id),
  promise: sonnerToast.promise,
} as const;

export type { ToastOptions };
