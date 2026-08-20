'use client';

import { BREAKPOINTS } from '@/config/constants';
import type { Breakpoint } from '@/types/ui';
import { useMediaQuery } from './use-media-query';

/** True when the viewport is at or above the given breakpoint (mobile-first). */
export function useBreakpoint(breakpoint: Breakpoint): boolean {
  return useMediaQuery(`(min-width: ${BREAKPOINTS[breakpoint]}px)`);
}

/** Convenience flags for the four supported device tiers. */
export function useDeviceTier() {
  const isTabletUp = useBreakpoint('md');
  const isLaptopUp = useBreakpoint('lg');
  const isDesktopUp = useBreakpoint('xl');

  return {
    isMobile: !isTabletUp,
    isTablet: isTabletUp && !isLaptopUp,
    isLaptop: isLaptopUp && !isDesktopUp,
    isDesktop: isDesktopUp,
    isTabletUp,
    isLaptopUp,
    isDesktopUp,
  } as const;
}
