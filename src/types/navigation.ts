import type { IconName } from '@/components/icons';

/** Where a navigation tree is rendered. */
export type NavigationScope = 'public' | 'app' | 'admin';

/** A single navigation destination. */
export interface NavItem {
  /** Stable identifier — used for keys, analytics and active-state matching. */
  id: string;
  label: string;
  href: string;
  description?: string;
  icon?: IconName;
  /** Opens in a new tab and receives rel="noreferrer". */
  external?: boolean;
  /** Rendered but not yet reachable. */
  disabled?: boolean;
  badge?: NavBadge;
  /** Nested destinations (one level is supported by the shells). */
  items?: NavItem[];
}

export interface NavBadge {
  label: string;
  tone: 'neutral' | 'brand' | 'success' | 'warning' | 'info';
}

/** A labelled cluster of navigation items. */
export interface NavGroup {
  id: string;
  label?: string;
  items: NavItem[];
}

/** Complete navigation definition for one scope. */
export interface NavigationConfig {
  scope: NavigationScope;
  groups: NavGroup[];
}

/** Breadcrumb trail entry. */
export interface BreadcrumbItem {
  label: string;
  href?: string;
}
