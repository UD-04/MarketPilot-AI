import Link from 'next/link';
import * as React from 'react';

import { Container } from '@/components/layout/container';
import { Logo } from '@/components/layout/logo';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Button } from '@/components/ui/button';
import { publicNavigation } from '@/config/navigation';

/**
 * Marketing site header — structural shell only.
 *
 * Navigation entries are read from configuration and rendered as inert markers
 * until their routes exist; no active-state or routing logic is implemented in
 * this phase.
 */
export function PublicHeader() {
  const primaryGroup = publicNavigation.groups.find((group) => group.id === 'primary');

  return (
    <header className="z-header sticky top-0 border-b border-border bg-background/80 backdrop-blur-md">
      <Container as="nav" className="flex h-16 items-center justify-between gap-4">
        <Logo />

        <ul className="hidden items-center gap-1 md:flex">
          {primaryGroup?.items.map((item) => (
            <li key={item.id}>
              <span
                aria-disabled={item.disabled}
                className="rounded-md px-3 py-2 text-sm font-medium text-muted-foreground opacity-60"
                title="Available in a future release"
              >
                {item.label}
              </span>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          <Button variant="ghost" size="sm" asChild className="hidden sm:inline-flex">
            <Link href="/design-system">Design system</Link>
          </Button>
        </div>
      </Container>
    </header>
  );
}
