import { describe, expect, it } from 'vitest';

import { cn } from '@/utils/cn';
import {
  formatBytes,
  formatCompactNumber,
  getInitials,
  slugify,
  truncate,
} from '@/utils/string';
import { formatDate, formatDuration, toDate } from '@/utils/date';

describe('cn', () => {
  it('merges conditional classes', () => {
    expect(cn('px-2', false && 'hidden', 'py-1')).toBe('px-2 py-1');
  });

  it('resolves conflicting tailwind utilities in favour of the last one', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });
});

describe('string helpers', () => {
  it('slugifies accented and punctuated input', () => {
    expect(slugify('  Márketing Command Center! ')).toBe('marketing-command-center');
  });

  it('truncates on a word boundary', () => {
    expect(truncate('MarketPilot AI command center', 20)).toBe('MarketPilot AI…');
  });

  it('derives initials', () => {
    expect(getInitials('Ada Lovelace')).toBe('AL');
    expect(getInitials('cher')).toBe('C');
  });

  it('formats compact numbers and bytes', () => {
    expect(formatCompactNumber(1250)).toBe('1.3K');
    expect(formatBytes(0)).toBe('0 B');
    expect(formatBytes(2048)).toBe('2.0 KB');
  });
});

describe('date helpers', () => {
  it('rejects invalid dates', () => {
    expect(toDate('not-a-date')).toBeNull();
    expect(formatDate('not-a-date')).toBe('—');
  });

  it('formats a known timestamp deterministically', () => {
    expect(formatDate('2026-01-15T00:00:00.000Z')).toBe('Jan 15, 2026');
  });

  it('formats durations', () => {
    expect(formatDuration(4_320_000)).toBe('1h 12m');
    expect(formatDuration(45_000)).toBe('45s');
  });
});
