import { formatEnvError, serverSchema, stripEmpty, type ServerEnv } from './schema';

/**
 * Server-only environment access.
 *
 * Importing this module from a client component is a security bug; the guard
 * below fails loudly instead of silently shipping secrets to the browser.
 */
if (typeof window !== 'undefined') {
  throw new Error(
    '`@/lib/env/server` was imported from client code. Use `@/lib/env/client` instead.',
  );
}

let cache: Readonly<ServerEnv> | undefined;

/**
 * Parses and memoises the server environment. Lazily evaluated so that build
 * steps which never touch secrets do not require them to be present.
 */
export function getServerEnv(): Readonly<ServerEnv> {
  if (cache) return cache;

  const parsed = serverSchema.safeParse(
    stripEmpty(process.env as Record<string, string>),
  );

  if (!parsed.success) {
    throw new Error(formatEnvError(parsed.error, 'server'));
  }

  cache = Object.freeze(parsed.data);
  return cache;
}

/** Throws when a required integration secret has not been provisioned yet. */
export function requireServerEnv<K extends keyof ServerEnv>(
  key: K,
): NonNullable<ServerEnv[K]> {
  const value = getServerEnv()[key];

  if (value === undefined || value === null || value === '') {
    throw new Error(
      `Missing required environment variable "${String(key)}". Add it to .env.local (see .env.example).`,
    );
  }

  return value as NonNullable<ServerEnv[K]>;
}
