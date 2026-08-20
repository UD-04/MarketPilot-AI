import { clientEnv } from '@/lib/env/client';
import type { AppMode } from '@/lib/env/schema';

/**
 * Runtime mode architecture.
 *
 * - `development` — local engineering, verbose logging, all diagnostics on.
 * - `demo`        — publicly shareable build backed by deterministic fixtures
 *                   instead of paid providers. Fixtures arrive in a later phase.
 * - `production`  — live commercial deployment.
 *
 * Phase 0A.1 provides the switch only; no mode-specific behaviour is wired up.
 */

export interface AppModeCapabilities {
  /** Real calls to paid AI providers are permitted. */
  readonly allowExternalAiCalls: boolean;
  /** Real payment intents may be created. */
  readonly allowLivePayments: boolean;
  /** Writes to the primary database are permitted. */
  readonly allowPersistentWrites: boolean;
  /** Developer diagnostics (query timings, debug panels) are rendered. */
  readonly showDiagnostics: boolean;
  /** A persistent banner marks the environment as non-production. */
  readonly showEnvironmentBanner: boolean;
  /** Telemetry is dispatched to analytics providers. */
  readonly enableAnalytics: boolean;
}

const CAPABILITIES: Readonly<Record<AppMode, AppModeCapabilities>> = Object.freeze({
  development: {
    allowExternalAiCalls: true,
    allowLivePayments: false,
    allowPersistentWrites: true,
    showDiagnostics: true,
    showEnvironmentBanner: true,
    enableAnalytics: false,
  },
  demo: {
    allowExternalAiCalls: false,
    allowLivePayments: false,
    allowPersistentWrites: false,
    showDiagnostics: false,
    showEnvironmentBanner: true,
    enableAnalytics: false,
  },
  production: {
    allowExternalAiCalls: true,
    allowLivePayments: true,
    allowPersistentWrites: true,
    showDiagnostics: false,
    showEnvironmentBanner: false,
    enableAnalytics: true,
  },
});

export const APP_MODE: AppMode = clientEnv.NEXT_PUBLIC_APP_MODE;

export const appModeCapabilities: AppModeCapabilities = CAPABILITIES[APP_MODE];

export const isDevelopmentMode = APP_MODE === 'development';
export const isDemoMode = APP_MODE === 'demo';
export const isProductionMode = APP_MODE === 'production';

export const isMaintenanceMode = clientEnv.NEXT_PUBLIC_MAINTENANCE_MODE;

export const APP_MODE_LABEL: Readonly<Record<AppMode, string>> = Object.freeze({
  development: 'Development',
  demo: 'Demo',
  production: 'Production',
});

/** Guard used by future feature gates. */
export function can(capability: keyof AppModeCapabilities): boolean {
  return appModeCapabilities[capability];
}
