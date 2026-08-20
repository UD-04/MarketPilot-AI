import { APP_LOCALE } from '@/config/constants';

/** URL/ID safe slug. */
export function slugify(value: string): string {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export function titleCase(value: string): string {
  return value
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map(capitalize)
    .join(' ');
}

/** Truncates on a word boundary where possible. */
export function truncate(value: string, maxLength: number, suffix = '…'): string {
  if (value.length <= maxLength) return value;

  const clipped = value.slice(0, maxLength - suffix.length);
  const lastSpace = clipped.lastIndexOf(' ');

  return (
    (lastSpace > maxLength * 0.6 ? clipped.slice(0, lastSpace) : clipped).trimEnd() +
    suffix
  );
}

/** Up to two uppercase initials, used by <Avatar> fallbacks. */
export function getInitials(value: string, maxLength = 2): string {
  return value
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, maxLength)
    .map((part) => part.charAt(0).toUpperCase())
    .join('');
}

export function pluralize(
  count: number,
  singular: string,
  plural = `${singular}s`,
): string {
  return Math.abs(count) === 1 ? singular : plural;
}

export function formatNumber(
  value: number,
  options: Intl.NumberFormatOptions = {},
): string {
  return new Intl.NumberFormat(APP_LOCALE, options).format(value);
}

/** 1_250 → "1.3K" */
export function formatCompactNumber(value: number): string {
  return formatNumber(value, { notation: 'compact', maximumFractionDigits: 1 });
}

export function formatPercent(value: number, fractionDigits = 1): string {
  return formatNumber(value, {
    style: 'percent',
    minimumFractionDigits: 0,
    maximumFractionDigits: fractionDigits,
  });
}

export function formatBytes(bytes: number, fractionDigits = 1): string {
  if (!Number.isFinite(bytes) || bytes < 0) return '—';
  if (bytes === 0) return '0 B';

  const units = ['B', 'KB', 'MB', 'GB', 'TB'] as const;
  const exponent = Math.min(
    Math.floor(Math.log(bytes) / Math.log(1024)),
    units.length - 1,
  );

  return `${(bytes / 1024 ** exponent).toFixed(exponent === 0 ? 0 : fractionDigits)} ${units[exponent]}`;
}

/** Collapses whitespace runs into single spaces. */
export function normalizeWhitespace(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

/** Escapes a string for safe use inside a RegExp. */
export function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
