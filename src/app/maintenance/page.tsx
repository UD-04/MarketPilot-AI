import type { Metadata } from 'next';

import { Logo } from '@/components/layout/logo';
import { Wrench } from '@/components/icons';
import { Heading, Text } from '@/components/ui/typography';
import { ORGANIZATION } from '@/config/constants';

export const metadata: Metadata = {
  title: 'Scheduled maintenance',
  robots: { index: false, follow: false },
};

/**
 * Maintenance placeholder.
 *
 * Static and dependency-free so it can be served even when downstream services
 * are unavailable. Routing to it is controlled by NEXT_PUBLIC_MAINTENANCE_MODE
 * once the edge middleware lands.
 */
export default function MaintenancePage() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-16 text-center">
      <Logo />

      <span className="flex size-12 items-center justify-center rounded-full bg-warning-subtle text-warning-foreground">
        <Wrench className="size-6" aria-hidden="true" />
      </span>

      <div className="flex max-w-md flex-col gap-3">
        <Heading level="h2" as="h1">
          We&apos;ll be back shortly
        </Heading>
        <Text tone="muted">
          MarketPilot AI is undergoing scheduled maintenance. Your data is safe and the
          platform will return automatically once the update completes.
        </Text>
      </div>

      <Text variant="caption">
        Need help in the meantime? Contact {ORGANIZATION.supportEmail}
      </Text>
    </main>
  );
}
