import { AuthLayout } from '@/components/layout/shells';

/**
 * Segment layout for authentication routes — PLACEHOLDER.
 *
 * No routes exist inside this group yet; the auth feature module will add
 * `/sign-in`, `/sign-up` and recovery flows in a later phase.
 */
export default function AuthRouteLayout({ children }: { children: React.ReactNode }) {
  return <AuthLayout>{children}</AuthLayout>;
}
