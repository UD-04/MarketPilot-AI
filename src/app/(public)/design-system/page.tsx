import type { Metadata } from 'next';

import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { Badge } from '@/components/ui/badge';
import { Heading, Text } from '@/components/ui/typography';
import { createMetadata } from '@/config/metadata';
import { DesignSystemShowcase } from './_components/design-system-showcase';

export const metadata: Metadata = createMetadata({
  title: 'Design system',
  description:
    'The MarketPilot AI design language: tokens, typography and the reusable component library.',
  robots: { index: false, follow: false },
});

/**
 * Internal design-system reference.
 *
 * This is engineering documentation for the foundation, not a product feature.
 * It exists so the component library can be reviewed and regression-checked.
 */
export default function DesignSystemPage() {
  return (
    <Section spacing="md">
      <Container className="flex flex-col gap-10">
        <header className="flex flex-col gap-3">
          <Badge tone="brand" className="w-fit">
            Internal reference
          </Badge>
          <Heading level="h1" as="h1">
            Design system
          </Heading>
          <Text variant="lead" tone="muted" className="max-w-2xl">
            Every token and primitive available to feature modules. Switch the theme in
            the header to verify both colour schemes.
          </Text>
        </header>

        <DesignSystemShowcase />
      </Container>
    </Section>
  );
}
