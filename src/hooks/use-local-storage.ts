'use client';

import * as React from 'react';

import { logger } from '@/lib/logger';

/**
 * Persisted state backed by `localStorage`.
 *
 * Reads lazily (never during SSR), tolerates disabled storage, and keeps
 * multiple hook instances in sync across tabs.
 */
export function useLocalStorage<T>(
  key: string,
  initialValue: T,
): [T, (value: T | ((previous: T) => T)) => void, () => void] {
  const readValue = React.useCallback((): T => {
    if (typeof window === 'undefined') return initialValue;

    try {
      const item = window.localStorage.getItem(key);
      return item ? (JSON.parse(item) as T) : initialValue;
    } catch (error) {
      logger.warn('Failed to read from localStorage', { key, error });
      return initialValue;
    }
  }, [initialValue, key]);

  const [storedValue, setStoredValue] = React.useState<T>(initialValue);

  React.useEffect(() => {
    setStoredValue(readValue());
  }, [readValue]);

  const setValue = React.useCallback(
    (value: T | ((previous: T) => T)) => {
      setStoredValue((previous) => {
        const next = value instanceof Function ? value(previous) : value;

        try {
          window.localStorage.setItem(key, JSON.stringify(next));
          window.dispatchEvent(new StorageEvent('storage', { key }));
        } catch (error) {
          logger.warn('Failed to write to localStorage', { key, error });
        }

        return next;
      });
    },
    [key],
  );

  const remove = React.useCallback(() => {
    try {
      window.localStorage.removeItem(key);
    } catch (error) {
      logger.warn('Failed to remove from localStorage', { key, error });
    }
    setStoredValue(initialValue);
  }, [initialValue, key]);

  React.useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (event.key === key) setStoredValue(readValue());
    };

    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, [key, readValue]);

  return [storedValue, setValue, remove];
}
