/**
 * Application error taxonomy.
 *
 * Boundaries convert unknown throwables into these types so the UI can render
 * a friendly message without ever exposing internal details to the user.
 */

export type ErrorCode =
  | 'unknown'
  | 'validation'
  | 'not_found'
  | 'unauthorized'
  | 'forbidden'
  | 'conflict'
  | 'rate_limited'
  | 'configuration'
  | 'upstream';

export interface AppErrorOptions {
  code?: ErrorCode;
  /** Copy that is safe to show to an end user. */
  userMessage?: string;
  status?: number;
  cause?: unknown;
  context?: Record<string, unknown>;
}

export class AppError extends Error {
  readonly code: ErrorCode;
  readonly status: number;
  readonly userMessage: string;
  readonly context?: Record<string, unknown>;

  constructor(message: string, options: AppErrorOptions = {}) {
    super(message, { cause: options.cause });
    this.name = 'AppError';
    this.code = options.code ?? 'unknown';
    this.status = options.status ?? 500;
    this.userMessage = options.userMessage ?? DEFAULT_USER_MESSAGE[this.code];
    this.context = options.context;
  }
}

const DEFAULT_USER_MESSAGE: Record<ErrorCode, string> = {
  unknown: 'Something went wrong on our end. Please try again.',
  validation: 'Please review the highlighted fields and try again.',
  not_found: 'We could not find what you were looking for.',
  unauthorized: 'Please sign in to continue.',
  forbidden: 'You do not have access to this resource.',
  conflict: 'That action conflicts with the current state. Refresh and retry.',
  rate_limited: 'Too many requests. Please wait a moment and try again.',
  configuration: 'This feature is not configured yet.',
  upstream: 'An upstream service is unavailable. Please try again shortly.',
};

export function isAppError(value: unknown): value is AppError {
  return value instanceof AppError;
}

/** Normalises any throwable into an AppError. */
export function toAppError(value: unknown): AppError {
  if (isAppError(value)) return value;

  if (value instanceof Error) {
    return new AppError(value.message, { cause: value });
  }

  return new AppError('Unhandled non-error throwable', {
    context: { value: String(value) },
  });
}

/** User-facing copy for any throwable — never leaks stack traces. */
export function getUserMessage(value: unknown): string {
  return toAppError(value).userMessage;
}
