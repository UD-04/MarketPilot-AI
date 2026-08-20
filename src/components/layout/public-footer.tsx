import * as React from 'react';

import { Container } from '@/components/layout/container';
import { Logo } from '@/components/layout/logo';
import { APP_TAGLINE, APP_VERSION, ORGANIZATION } from '@/config/constants';
import { publicNavigation } from '@/config/navigation';

export function PublicFooter() {
  const year = new Date().getFullYear();
  const legalGroup = publicNavigation.groups.find((group) => group.id === 'legal');

  return (
    <footer className="border-t border-border bg-surface-muted">
      <Container className="flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-2">
          <Logo size="sm" />
          <p className="type-caption max-w-xs">{APP_TAGLINE}</p>
        </div>

        <div className="flex flex-col items-start gap-3 sm:items-end">
          <ul className="flex flex-wrap gap-4">
            {legalGroup?.items.map((item) => (
              <li key={item.id}>
                <span className="type-caption opacity-70" aria-disabled={item.disabled}>
                  {item.label}
                </span>
              </li>
            ))}
          </ul>
          <p className="type-caption">
            © {year} {ORGANIZATION.legalName} · v{APP_VERSION}
          </p>
        </div>
      </Container>
    </footer>
  );
}
