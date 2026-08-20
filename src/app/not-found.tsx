import type { Metadata } from 'next';
import Link from 'next/link';

import { Container } from '@/components/layout/container';
import { PublicLayout } from '@/components/layout/shells';
import { Button } from '@/components/ui/button';
import { Heading, Text } from '@/components/ui/typography';

export const metadata: Metadata = {
  title: 'Page not found',
  robots: { index: false, follow: false },
};

/** 404 surface. */
export default function NotFound() {
  return (
    <PublicLayout>
      <Container className="flex flex-1 flex-col items-center justify-center gap-6 py-24 text-center">
        <p className="type-overline text-primary">Error 404</p>

        <div className="flex flex-col items-center gap-3">
          <Heading level="display-sm" as="h1">
            We couldn&apos;t find that page
          </Heading>
          <Text tone="muted" className="max-w-md">
            The page you&apos;re looking for may have been moved, renamed, or is not part
            of the platform yet.
          </Text>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          <Button asChild>
            <Link href="/">Back to home</Link>
          </Button>
          <Button variant="outline" asChild>
            <Link href="/design-system">View design system</Link>
          </Button>
        </div>
      </Container>
    </PublicLayout>
  );
}
