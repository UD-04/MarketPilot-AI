import * as React from 'react';

import { AppShell } from '@/components/layout/app-shell';
import { PublicFooter } from '@/components/layout/public-footer';
import { PublicHeader } from '@/components/layout/public-header';

/** Marketing / unauthenticated surface shell. */
export function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <AppShell header={<PublicHeader />} footer={<PublicFooter />}>
      {children}
    </AppShell>
  );
}
