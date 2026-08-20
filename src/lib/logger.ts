import { APP_MODE } from '@/config/app-mode';
import type { LogLevel } from '@/lib/env/schema';

/**
 * Minimal isomorphic logger.
 *
 * Structured on the server (JSON lines, ready for a log drain), readable in the
 * browser console during development. Never logs values marked as secret.
 */

const LEVEL_WEIGHT: Record<LogLevel, number> = {
  fatal: 60,
  error: 50,
  warn: 40,
  info: 30,
  debug: 20,
  trace: 10,
};

const REDACTED = '[redacted]';

const SENSITIVE_KEY_PATTERN =
  /(password|secret|token|api[-_]?key|authorization|cookie|credential|session)/i;

export type LogContext = Record<string, unknown>;

function resolveLevel(): LogLevel {
  const configured = typeof process !== 'undefined' ? process.env.LOG_LEVEL : undefined;

  if (configured && configured in LEVEL_WEIGHT) {
    return configured as LogLevel;
  }

  return APP_MODE === 'production' ? 'info' : 'debug';
}

const activeLevel = resolveLevel();
const isServer = typeof window === 'undefined';

/** Recursively masks sensitive keys before anything reaches a transport. */
function redact(value: unknown, depth = 0): unknown {
  if (depth > 4 || value === null || typeof value !== 'object') return value;

  if (Array.isArray(value)) {
    return value.map((item) => redact(item, depth + 1));
  }

  if (value instanceof Error) {
    return { name: value.name, message: value.message, stack: value.stack };
  }

  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).map(([key, item]) => [
      key,
      SENSITIVE_KEY_PATTERN.test(key) ? REDACTED : redact(item, depth + 1),
    ]),
  );
}

function shouldLog(level: LogLevel): boolean {
  return LEVEL_WEIGHT[level] >= LEVEL_WEIGHT[activeLevel];
}

function emit(level: LogLevel, message: string, context?: LogContext): void {
  if (!shouldLog(level)) return;

  const payload = {
    level,
    time: new Date().toISOString(),
    mode: APP_MODE,
    message,
    ...(context ? { context: redact(context) as LogContext } : {}),
  };

  const consoleMethod =
    level === 'fatal' || level === 'error'
      ? console.error
      : level === 'warn'
        ? console.warn
        : console.log;

  if (isServer) {
    consoleMethod(JSON.stringify(payload));
    return;
  }

  consoleMethod(`[${level}] ${message}`, context ? redact(context) : '');
}

export interface Logger {
  fatal(message: string, context?: LogContext): void;
  error(message: string, context?: LogContext): void;
  warn(message: string, context?: LogContext): void;
  info(message: string, context?: LogContext): void;
  debug(message: string, context?: LogContext): void;
  trace(message: string, context?: LogContext): void;
  /** Returns a logger that prefixes every message with a namespace. */
  child(namespace: string): Logger;
}

function createLogger(namespace?: string): Logger {
  const decorate = (message: string) =>
    namespace ? `${namespace}: ${message}` : message;

  return {
    fatal: (message, context) => emit('fatal', decorate(message), context),
    error: (message, context) => emit('error', decorate(message), context),
    warn: (message, context) => emit('warn', decorate(message), context),
    info: (message, context) => emit('info', decorate(message), context),
    debug: (message, context) => emit('debug', decorate(message), context),
    trace: (message, context) => emit('trace', decorate(message), context),
    child: (childNamespace) =>
      createLogger(namespace ? `${namespace}/${childNamespace}` : childNamespace),
  };
}

export const logger = createLogger();
