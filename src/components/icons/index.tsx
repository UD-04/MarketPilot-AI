/**
 * Centralised icon registry.
 *
 * Rules:
 *  1. `lucide-react` is imported in this file and nowhere else.
 *  2. Components import icons from `@/components/icons`.
 *  3. Data/config layers reference icons by their `IconName` string, keeping
 *     configuration serialisable and free of React imports.
 */

import {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsLeft,
  ChevronsRight,
  Circle,
  CircleHelp,
  Code2,
  Command,
  Copy,
  CreditCard,
  ExternalLink,
  Gauge,
  Github,
  Inbox,
  Info,
  Layers,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Megaphone,
  Menu,
  Monitor,
  Moon,
  MoreHorizontal,
  Palette,
  Plus,
  RefreshCw,
  Rocket,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  ToggleRight,
  Users,
  Wrench,
  X,
  Zap,
  type LucideIcon,
  type LucideProps,
} from 'lucide-react';

export const icons = {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsLeft,
  ChevronsRight,
  Circle,
  CircleHelp,
  Code2,
  Command,
  Copy,
  CreditCard,
  ExternalLink,
  Gauge,
  Github,
  Inbox,
  Info,
  Layers,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Megaphone,
  Menu,
  Monitor,
  Moon,
  MoreHorizontal,
  Palette,
  Plus,
  RefreshCw,
  Rocket,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  ToggleRight,
  Users,
  Wrench,
  X,
  Zap,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

export type { LucideIcon, LucideProps };

export const iconNames = Object.keys(icons) as IconName[];

export function getIcon(name: IconName): LucideIcon {
  return icons[name];
}

export interface IconProps extends LucideProps {
  name: IconName;
}

/**
 * Renders an icon by name. Decorative by default — pass an `aria-label` (and
 * the component will unhide itself) when the icon carries meaning.
 */
export function Icon({ name, 'aria-label': ariaLabel, ...props }: IconProps) {
  const Component = icons[name];

  return (
    <Component
      aria-hidden={ariaLabel ? undefined : true}
      aria-label={ariaLabel}
      role={ariaLabel ? 'img' : undefined}
      focusable="false"
      {...props}
    />
  );
}

export {
  Activity,
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Bell,
  BookOpen,
  Building2,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronsLeft,
  ChevronsRight,
  Circle,
  CircleHelp,
  Code2,
  Command,
  Copy,
  CreditCard,
  ExternalLink,
  Gauge,
  Github,
  Inbox,
  Info,
  Layers,
  LayoutDashboard,
  LoaderCircle,
  LogOut,
  Megaphone,
  Menu,
  Monitor,
  Moon,
  MoreHorizontal,
  Palette,
  Plus,
  RefreshCw,
  Rocket,
  ScrollText,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Target,
  ToggleRight,
  Users,
  Wrench,
  X,
  Zap,
};
