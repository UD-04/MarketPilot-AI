import type { NavigationConfig } from '@/types/navigation';

/**
 * Authenticated product navigation.
 *
 * Each entry maps 1:1 to a feature module in `src/features/*`. Routes are
 * declared ahead of implementation so shells, breadcrumbs and the command
 * palette can be built against a stable contract.
 */
export const appNavigation: NavigationConfig = {
  scope: 'app',
  groups: [
    {
      id: 'overview',
      label: 'Overview',
      items: [
        {
          id: 'dashboard',
          label: 'Dashboard',
          href: '/dashboard',
          icon: 'LayoutDashboard',
          disabled: true,
        },
        {
          id: 'analytics',
          label: 'Analytics',
          href: '/analytics',
          icon: 'BarChart3',
          disabled: true,
        },
      ],
    },
    {
      id: 'create',
      label: 'Create',
      items: [
        {
          id: 'ai-studio',
          label: 'AI Studio',
          href: '/ai',
          icon: 'Sparkles',
          disabled: true,
          badge: { label: 'Soon', tone: 'brand' },
        },
        {
          id: 'campaigns',
          label: 'Campaigns',
          href: '/campaigns',
          icon: 'Megaphone',
          disabled: true,
        },
        {
          id: 'calendar',
          label: 'Calendar',
          href: '/calendar',
          icon: 'CalendarDays',
          disabled: true,
        },
      ],
    },
    {
      id: 'workspace',
      label: 'Workspace',
      items: [
        {
          id: 'brands',
          label: 'Brands',
          href: '/brands',
          icon: 'Palette',
          disabled: true,
        },
        {
          id: 'notifications',
          label: 'Notifications',
          href: '/notifications',
          icon: 'Bell',
          disabled: true,
        },
      ],
    },
    {
      id: 'account',
      label: 'Account',
      items: [
        {
          id: 'billing',
          label: 'Billing',
          href: '/billing',
          icon: 'CreditCard',
          disabled: true,
        },
        {
          id: 'settings',
          label: 'Settings',
          href: '/settings',
          icon: 'Settings',
          disabled: true,
        },
      ],
    },
  ],
};
