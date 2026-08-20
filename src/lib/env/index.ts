/**
 * Environment barrel.
 *
 * Only the client-safe surface is re-exported. Server secrets must be imported
 * explicitly from `@/lib/env/server` so the boundary stays greppable.
 */
export { clientEnv } from './client';
export {
  appModeSchema,
  logLevelSchema,
  type AppMode,
  type ClientEnv,
  type LogLevel,
  type ServerEnv,
} from './schema';
