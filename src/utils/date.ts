import { APP_LOCALE, APP_TIMEZONE } from '@/config/constants';

/** Anything that can be coerced into a Date. */
export type DateInput = Date | string | number;

/** Safely converts an input into a Date, returning null when invalid. */
export function toDate(value: DateInput): Date | null {
  const date = value instanceof Date ? value : new Date(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function isValidDate(value: unknown): value is Date {
  return value instanceof Date && !Number.isNaN(value.getTime());
}

interface FormatOptions extends Intl.DateTimeFormatOptions {
  locale?: string;
  fallback?: string;
}

/** Locale-aware date formatting with a deterministic fallback. */
export function formatDate(
  value: DateInput,
  { locale = APP_LOCALE, fallback = '—', ...options }: FormatOptions = {},
): string {
  const date = toDate(value);
  if (!date) return fallback;

  return new Intl.DateTimeFormat(locale, {
    dateStyle: 'medium',
    timeZone: APP_TIMEZONE,
    ...options,
  }).format(date);
}

export function formatDateTime(value: DateInput, options: FormatOptions = {}): string {
  return formatDate(value, { dateStyle: 'medium', timeStyle: 'short', ...options });
}

/** Machine-readable ISO string, safe for `<time dateTime>`. */
export function toIsoString(value: DateInput): string | null {
  return toDate(value)?.toISOString() ?? null;
}

const RELATIVE_UNITS: ReadonlyArray<[Intl.RelativeTimeFormatUnit, number]> = [
  ['year', 31_536_000_000],
  ['month', 2_592_000_000],
  ['week', 604_800_000],
  ['day', 86_400_000],
  ['hour', 3_600_000],
  ['minute', 60_000],
  ['second', 1000],
];

/** "3 days ago" / "in 2 hours". */
export function formatRelativeTime(
  value: DateInput,
  { locale = APP_LOCALE, now = Date.now() }: { locale?: string; now?: number } = {},
): string {
  const date = toDate(value);
  if (!date) return '—';

  const diff = date.getTime() - now;
  const formatter = new Intl.RelativeTimeFormat(locale, { numeric: 'auto' });

  for (const [unit, ms] of RELATIVE_UNITS) {
    if (Math.abs(diff) >= ms || unit === 'second') {
      return formatter.format(Math.round(diff / ms), unit);
    }
  }

  return formatter.format(0, 'second');
}

/** Milliseconds → "1h 12m" style duration. */
export function formatDuration(milliseconds: number): string {
  if (!Number.isFinite(milliseconds) || milliseconds < 0) return '—';

  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) return `${hours}h ${minutes}m`;
  if (minutes > 0) return `${minutes}m ${seconds}s`;
  return `${seconds}s`;
}
