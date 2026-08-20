import { describe, expect, it } from 'vitest';

import { getNextTheme, isThemePreference, resolveTheme } from '@/lib/theme';
import { AppError, getUserMessage, toAppError } from '@/lib/errors';
import { safeParse } from '@/utils/validation';
import { emailSchema, slugSchema } from '@/utils/validation';

describe('theme helpers', () => {
  it('validates stored preferences', () => {
    expect(isThemePreference('dark')).toBe(true);
    expect(isThemePreference('sepia')).toBe(false);
  });

  it('cycles light → dark → system', () => {
    expect(getNextTheme('light')).toBe('dark');
    expect(getNextTheme('dark')).toBe('system');
    expect(getNextTheme('system')).toBe('light');
  });

  it('resolves explicit preferences without touching the system', () => {
    expect(resolveTheme('dark')).toBe('dark');
  });
});

describe('error taxonomy', () => {
  it('wraps unknown throwables', () => {
    const error = toAppError('boom');
    expect(error).toBeInstanceOf(AppError);
    expect(error.code).toBe('unknown');
  });

  it('exposes safe user copy', () => {
    const error = new AppError('Prisma connection string missing', {
      code: 'configuration',
    });
    expect(getUserMessage(error)).toBe('This feature is not configured yet.');
    expect(getUserMessage(error)).not.toContain('Prisma');
  });
});

describe('validation primitives', () => {
  it('normalises emails', () => {
    const result = safeParse(emailSchema, '  Ada@Example.COM ');
    expect(result).toEqual({ ok: true, data: 'ada@example.com' });
  });

  it('returns field errors for invalid slugs', () => {
    const result = safeParse(slugSchema, 'Not A Slug');
    expect(result.ok).toBe(false);
  });
});
