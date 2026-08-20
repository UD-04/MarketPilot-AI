import { PublicLayout } from '@/components/layout/shells';

/** Segment layout for unauthenticated, publicly reachable routes. */
export default function PublicRouteLayout({ children }: { children: React.ReactNode }) {
  return <PublicLayout>{children}</PublicLayout>;
}
