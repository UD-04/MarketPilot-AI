import Link from 'next/link';

import { Icon, type IconName } from '@/components/icons';
import { Container } from '@/components/layout/container';
import { Section } from '@/components/layout/section';
import { FadeIn } from '@/components/motion';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Heading, Text } from '@/components/ui/typography';
import { APP_NAME, APP_TAGLINE, APP_VERSION } from '@/config/constants';

interface FoundationPillar {
  icon: IconName;
  title: string;
  description: string;
}

const PILLARS: readonly FoundationPillar[] = [
  {
    icon: 'Palette',
    title: 'Design tokens',
    description:
      'Colour, typography, spacing, radius, shadow, motion and z-index scales defined once and consumed everywhere.',
  },
  {
    icon: 'Layers',
    title: 'Component library',
    description:
      'Accessible primitives built on Radix and shadcn conventions with consistent variants across the product.',
  },
  {
    icon: 'Sun',
    title: 'Theme system',
    description:
      'Light, dark and system themes with persistence, OS preference support and flash-free switching.',
  },
  {
    icon: 'LayoutDashboard',
    title: 'Layout shells',
    description:
      'Public, auth, dashboard and admin frames ready for feature modules to plug into without restructuring.',
  },
  {
    icon: 'ShieldCheck',
    title: 'Environment & security',
    description:
      'Zod-validated configuration with a strict server/client boundary — no secret can reach the browser.',
  },
  {
    icon: 'Code2',
    title: 'Engineering standards',
    description:
      'Strict TypeScript, feature-first structure, linting, formatting and unit tests wired from day one.',
  },
] as const;

const NEXT_UP = [
  'Authentication with Auth.js',
  'Prisma schema and data layer',
  'AI generation studio',
  'Campaign and analytics modules',
] as const;

export default function HomePage() {
  return (
    <>
      <Section spacing="xl" className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="grid-backdrop pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)] opacity-[0.35]"
        />

        <Container className="relative flex flex-col items-center gap-6 text-center">
          <FadeIn>
            <Badge tone="brand" dot>
              Phase 0A.1 · Foundation complete
            </Badge>
          </FadeIn>

          <FadeIn delay={0.05} className="flex flex-col items-center gap-4">
            <Heading level="display-md" as="h1" className="max-w-3xl">
              <span className="text-gradient-brand">{APP_NAME}</span>
              <br />
              {APP_TAGLINE}
            </Heading>

            <Text variant="lead" tone="muted" className="max-w-2xl">
              The engineering foundation is in place: a production-grade design system,
              theme architecture, global providers and layout shells — ready for feature
              modules to plug into.
            </Text>
          </FadeIn>

          <FadeIn
            delay={0.1}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            <Button size="lg" asChild>
              <Link href="/design-system">
                Explore the design system
                <Icon name="ArrowRight" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" disabled>
              Product tour
              <Badge tone="neutral" size="sm">
                Soon
              </Badge>
            </Button>
          </FadeIn>

          <Text variant="caption">
            Version {APP_VERSION} · No business features are implemented in this phase.
          </Text>
        </Container>
      </Section>

      <Section spacing="lg" tone="muted">
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <p className="type-overline text-primary">What exists today</p>
            <Heading level="h2">Built to scale from the first commit</Heading>
          </div>

          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {PILLARS.map((pillar) => (
              <li key={pillar.title} className="flex">
                <Card className="w-full">
                  <CardHeader>
                    <span className="mb-2 flex size-9 items-center justify-center rounded-lg bg-primary-subtle text-accent-foreground">
                      <Icon name={pillar.icon} className="size-4.5" />
                    </span>
                    <CardTitle>{pillar.title}</CardTitle>
                    <CardDescription>{pillar.description}</CardDescription>
                  </CardHeader>
                </Card>
              </li>
            ))}
          </ul>
        </Container>
      </Section>

      <Section spacing="lg">
        <Container width="content" className="flex flex-col gap-6 text-center">
          <Heading level="h3">Next up</Heading>
          <ul className="flex flex-wrap justify-center gap-2">
            {NEXT_UP.map((item) => (
              <li key={item}>
                <Badge tone="outline" size="lg">
                  {item}
                </Badge>
              </li>
            ))}
          </ul>
          <Text variant="body-sm" tone="muted">
            Each module plugs into the existing architecture — no restructuring required.
          </Text>
        </Container>
      </Section>
    </>
  );
}
