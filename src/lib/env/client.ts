import { clientSchema, formatEnvError, stripEmpty, type ClientEnv } from './schema';

/**
 * Public environment — safe on both the server and in the browser.
 *
 * Next.js statically replaces `process.env.NEXT_PUBLIC_*` at build time, so
 * each key must be referenced literally (destructuring `process.env` would
 * break the substitution).
 */
const rawClientEnv = stripEmpty({
  NEXT_PUBLIC_APP_MODE: process.env.NEXT_PUBLIC_APP_MODE,
  NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
  NEXT_PUBLIC_MAINTENANCE_MODE: process.env.NEXT_PUBLIC_MAINTENANCE_MODE,
  NEXT_PUBLIC_SUPABASE_URL: process.env.NEXT_PUBLIC_SUPABASE_URL,
  NEXT_PUBLIC_SUPABASE_ANON_KEY: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  NEXT_PUBLIC_ANALYTICS_ENABLED: process.env.NEXT_PUBLIC_ANALYTICS_ENABLED,
  NEXT_PUBLIC_POSTHOG_KEY: process.env.NEXT_PUBLIC_POSTHOG_KEY,
  NEXT_PUBLIC_POSTHOG_HOST: process.env.NEXT_PUBLIC_POSTHOG_HOST,
});

const parsed = clientSchema.safeParse(rawClientEnv);

if (!parsed.success) {
  throw new Error(formatEnvError(parsed.error, 'client'));
}

export const clientEnv: Readonly<ClientEnv> = Object.freeze(parsed.data);
