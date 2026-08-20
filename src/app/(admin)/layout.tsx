import { AdminLayout } from '@/components/layout/shells';

/**
 * Segment layout for back-office routes — PLACEHOLDER.
 *
 * No routes and no authorisation checks exist yet.
 */
export default function AdminRouteLayout({ children }: { children: React.ReactNode }) {
  return <AdminLayout>{children}</AdminLayout>;
}
