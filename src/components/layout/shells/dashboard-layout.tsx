import * as React from 'react';

import { AppShell } from '@/components/layout/app-shell';
import { Container } from '@/components/layout/container';
import { Logo } from '@/components/layout/logo';
import { ThemeToggle } from '@/components/layout/theme-toggle';
import { Icon } from '@/components/icons';
import { Badge } from '@/components/ui/badge';
import { appNavigation } from '@/config/navigation';
import type { NavigationConfig } from '@/types/navigation';
import { cn } from '@/lib/utils';

interface ShellNavProps {
  navigation: NavigationConfig;
  className?: string;
}

/**
 * Static sidebar rendering. Interactivity (active route, collapse, mobile
 * drawer) is intentionally deferred — this phase only fixes the structure.
 */
function ShellSidebar({ navigation, className }: ShellNavProps) {
  return (
    <aside
      className={cn(
        'hidden w-64 shrink-0 flex-col gap-6 border-r border-sidebar-border bg-sidebar px-3 py-6 lg:flex',
        className,
      )}
    >
      <nav aria-label={`${navigation.scope} navigation`} className="flex flex-col gap-6">
        {navigation.groups.map((group) => (
          <div key={group.id} className="flex flex-col gap-1">
            {group.label ? (
              <p className="type-overline px-3 pb-1 text-muted-foreground">
                {group.label}
              </p>
            ) : null}

            <ul className="flex flex-col gap-0.5">
              {group.items.map((item) => (
                <li key={item.id}>
                  <span
                    aria-disabled={item.disabled}
                    className="flex items-center gap-2.5 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground opacity-70"
                  >
                    {item.icon ? <Icon name={item.icon} className="size-4" /> : null}
                    <span className="truncate">{item.label}</span>
                    {item.badge ? (
                      <Badge tone={item.badge.tone} size="sm" className="ml-auto">
                        {item.badge.label}
                      </Badge>
                    ) : null}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

function ShellHeader({ title }: { title: string }) {
  return (
    <header className="z-header sticky top-0 border-b border-border bg-background/80 backdrop-blur-md">
      <Container width="full" className="flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Logo markOnly className="lg:hidden" />
          <p className="type-h6">{title}</p>
        </div>
        <ThemeToggle />
      </Container>
    </header>
  );
}

export interface DashboardLayoutProps {
  children: React.ReactNode;
  title?: string;
}

/**
 * Authenticated product shell — PLACEHOLDER.
 * Renders the navigation frame only; no data, no routing behaviour.
 */
export function DashboardLayout({ children, title = 'Workspace' }: DashboardLayoutProps) {
  return (
    <AppShell
      header={<ShellHeader title={title} />}
      sidebar={<ShellSidebar navigation={appNavigation} />}
    >
      <Container width="full" className="flex-1 py-8">
        {children}
      </Container>
    </AppShell>
  );
}

export { ShellSidebar };
