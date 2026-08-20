'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import * as React from 'react';

import { usePrefersReducedMotion } from '@/hooks/use-media-query';

export interface FadeInProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  /** Seconds to wait before the animation starts. */
  delay?: number;
  /** Travel distance in pixels. */
  offset?: number;
  children?: React.ReactNode;
}

/**
 * Minimal entrance animation.
 *
 * Framer Motion is used sparingly by design: only for entrance transitions
 * that improve perceived performance, and never when the user has requested
 * reduced motion.
 */
export function FadeIn({ delay = 0, offset = 12, children, ...props }: FadeInProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <div {...(props as React.ComponentPropsWithoutRef<'div'>)}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: offset }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay, ease: [0.25, 1, 0.5, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
