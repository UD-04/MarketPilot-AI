import type { NavigationConfig } from '@/types/navigation';

/**
 * Marketing site navigation.
 *
 * Configuration only — Phase 0A.1 does not render or activate these routes.
 * Destinations marked `disabled` do not exist yet.
 */
export const publicNavigation: NavigationConfig = {
  scope: 'public',
  groups: [
    {
      id: 'primary',
      items: [
        {
          id: 'product',
          label: 'Product',
          href: '/product',
          description: 'The AI marketing command center',
          icon: 'Sparkles',
          disabled: true,
        },
        {
          id: 'solutions',
          label: 'Solutions',
          href: '/solutions',
          description: 'Built for growth, content and demand teams',
          icon: 'Target',
          disabled: true,
        },
        {
          id: 'pricing',
          label: 'Pricing',
          href: '/pricing',
          description: 'Plans that scale with your team',
          icon: 'CreditCard',
          disabled: true,
        },
        {
          id: 'docs',
          label: 'Docs',
          href: '/docs',
          description: 'Guides and API reference',
          icon: 'BookOpen',
          disabled: true,
        },
      ],
    },
    {
      id: 'legal',
      label: 'Legal',
      items: [
        { id: 'privacy', label: 'Privacy', href: '/privacy', disabled: true },
        { id: 'terms', label: 'Terms', href: '/terms', disabled: true },
        { id: 'security', label: 'Security', href: '/security', disabled: true },
      ],
    },
  ],
};

export const publicActions = {
  signIn: { id: 'sign-in', label: 'Sign in', href: '/sign-in', disabled: true },
  getStarted: {
    id: 'get-started',
    label: 'Get started',
    href: '/sign-up',
    disabled: true,
  },
} as const;
