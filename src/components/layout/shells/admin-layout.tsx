import * as React from 'react';

import { AppShell } from '@/components/layout/app-shell';
import { Container } from '@/components/layout/container';
import { Logo } from '@/components/layout/logo';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Badge } from '@/components/ui/badge';
import { adminNavigation } from '@/config/navigation';
import { ShellSidebar } from './dashboard-layout';

/**
 * Back-office shell — PLACEHOLDER.
 * Authorisation is NOT implemented; the frame exists so the admin module can
 * be dropped in without restructuring.
 */
export function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell
      header={
        <header className="z-header sticky top-0 border-b border-border bg-background/80 backdrop-blur-md">
          <Container
            width="full"
            className="flex h-16 items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <Logo markOnly className="lg:hidden" />
              <p className="type-h6">Administration</p>
              <Badge tone="warning" size="sm">
                Restricted
              </Badge>
            </div>
            <ThemeToggle />
          </Container>
        </header>
      }
      sidebar={<ShellSidebar navigation={adminNavigation} />}
    >
      <Container width="full" className="flex-1 py-8">
        {children}
      </Container>
    </AppShell>
  );
}
