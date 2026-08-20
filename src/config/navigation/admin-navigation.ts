import type { NavigationConfig } from '@/types/navigation';

/**
 * Back-office navigation. Access control is intentionally not modelled yet —
 * authorisation arrives with the auth module.
 */
export const adminNavigation: NavigationConfig = {
  scope: 'admin',
  groups: [
    {
      id: 'operations',
      label: 'Operations',
      items: [
        {
          id: 'admin-overview',
          label: 'Overview',
          href: '/admin',
          icon: 'Gauge',
          disabled: true,
        },
        {
          id: 'admin-users',
          label: 'Users',
          href: '/admin/users',
          icon: 'Users',
          disabled: true,
        },
        {
          id: 'admin-organizations',
          label: 'Organizations',
          href: '/admin/organizations',
          icon: 'Building2',
          disabled: true,
        },
      ],
    },
    {
      id: 'platform',
      label: 'Platform',
      items: [
        {
          id: 'admin-usage',
          label: 'AI Usage',
          href: '/admin/usage',
          icon: 'Activity',
          disabled: true,
        },
        {
          id: 'admin-flags',
          label: 'Feature Flags',
          href: '/admin/flags',
          icon: 'ToggleRight',
          disabled: true,
        },
        {
          id: 'admin-audit',
          label: 'Audit Log',
          href: '/admin/audit',
          icon: 'ScrollText',
          disabled: true,
        },
      ],
    },
  ],
};
