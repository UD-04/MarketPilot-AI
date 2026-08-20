import { DashboardLayout } from '@/components/layout/shells';

/**
 * Segment layout for the authenticated product — PLACEHOLDER.
 *
 * No routes exist inside this group yet. Route protection is added with the
 * auth module; this file only fixes the shell composition.
 */
export default function DashboardRouteLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <DashboardLayout>{children}</DashboardLayout>;
}
