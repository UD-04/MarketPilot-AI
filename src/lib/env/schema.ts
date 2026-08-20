import { z } from 'zod';

/**
 * Environment contract for MarketPilot AI.
 *
 * Rules enforced here:
 *  - Every variable is declared exactly once.
 *  - Secrets live in `serverSchema` only and can never leak to the client.
 *  - Anything the browser needs must be `NEXT_PUBLIC_` prefixed.
 *  - Future integrations are declared as optional so Phase 0 boots without them.
 */

const optionalString = z.string().trim().min(1).optional();

const booleanish = z
  .enum(['true', 'false', '1', '0'])
  .default('false')
  .transform((value) => value === 'true' || value === '1');

export const appModeSchema = z.enum(['development', 'demo', 'production']);
export type AppMode = z.infer<typeof appModeSchema>;

export const logLevelSchema = z.enum([
  'fatal',
  'error',
  'warn',
  'info',
  'debug',
  'trace',
]);
export type LogLevel = z.infer<typeof logLevelSchema>;

/** Server-only variables. Never import the parsed result into a client module. */
export const serverSchema = z.object({
  NODE_ENV: z.enum(['development', 'test', 'production']).default('development'),

  // Database
  DATABASE_URL: optionalString,
  DIRECT_DATABASE_URL: optionalString,

  // AI providers
  OPENAI_API_KEY: optionalString,
  ANTHROPIC_API_KEY: optionalString,
  AI_DEFAULT_MODEL: optionalString,
  AI_REQUEST_TIMEOUT_MS: z.coerce.number().int().positive().default(30_000),

  // Storage
  SUPABASE_SERVICE_ROLE_KEY: optionalString,
  SUPABASE_STORAGE_BUCKET: optionalString,

  // Payments
  STRIPE_SECRET_KEY: optionalString,
  STRIPE_WEBHOOK_SECRET: optionalString,

  // Authentication
  AUTH_SECRET: optionalString,
  AUTH_URL: z.url().optional(),
  AUTH_GOOGLE_ID: optionalString,
  AUTH_GOOGLE_SECRET: optionalString,
  AUTH_GITHUB_ID: optionalString,
  AUTH_GITHUB_SECRET: optionalString,

  // Observability
  SENTRY_DSN: optionalString,
  LOG_LEVEL: logLevelSchema.default('info'),
});

/** Variables that are safe to inline into the browser bundle. */
export const clientSchema = z.object({
  NEXT_PUBLIC_APP_MODE: appModeSchema.default('development'),
  NEXT_PUBLIC_APP_NAME: z.string().trim().min(1).default('MarketPilot AI'),
  NEXT_PUBLIC_APP_URL: z.url().default('http://localhost:3000'),
  NEXT_PUBLIC_MAINTENANCE_MODE: booleanish,
  NEXT_PUBLIC_SUPABASE_URL: z
    .url()
    .optional()
    .or(z.literal('').transform(() => undefined)),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: optionalString,
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: optionalString,
  NEXT_PUBLIC_ANALYTICS_ENABLED: booleanish,
  NEXT_PUBLIC_POSTHOG_KEY: optionalString,
  NEXT_PUBLIC_POSTHOG_HOST: z
    .url()
    .optional()
    .or(z.literal('').transform(() => undefined)),
});

export type ServerEnv = z.infer<typeof serverSchema>;
export type ClientEnv = z.infer<typeof clientSchema>;

/** Normalises `""` to `undefined` so blank template values stay optional. */
export function stripEmpty(source: Record<string, string | undefined>) {
  return Object.fromEntries(
    Object.entries(source).filter(([, value]) => value !== undefined && value !== ''),
  );
}

/** Formats a Zod failure into an operator-friendly, secret-free message. */
export function formatEnvError(error: z.ZodError, scope: 'server' | 'client'): string {
  const issues = error.issues
    .map((issue) => `  • ${issue.path.join('.') || '(root)'}: ${issue.message}`)
    .join('\n');

  return `Invalid ${scope} environment configuration:\n${issues}\n\nCheck .env.example for the expected shape.`;
}
