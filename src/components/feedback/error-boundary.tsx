'use client';

import * as React from 'react';

import { logger } from '@/lib/logger';
import { ErrorState } from './error-state';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  /** Custom fallback; receives the error and a reset callback. */
  fallback?: (error: Error, reset: () => void) => React.ReactNode;
  /** Reported alongside the error for triage. */
  scope?: string;
  onError?: (error: Error, info: React.ErrorInfo) => void;
}

interface ErrorBoundaryState {
  error: Error | null;
}

/**
 * Client-side error boundary for component subtrees.
 *
 * Route-level failures are handled by `app/error.tsx`; use this for isolating
 * widgets so one broken panel cannot take down a whole page.
 */
export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  override state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  override componentDidCatch(error: Error, info: React.ErrorInfo) {
    logger.error('Client error boundary caught an exception', {
      scope: this.props.scope ?? 'unknown',
      error,
      componentStack: info.componentStack,
    });

    this.props.onError?.(error, info);
  }

  private readonly reset = () => {
    this.setState({ error: null });
  };

  override render() {
    const { error } = this.state;

    if (!error) return this.props.children;

    if (this.props.fallback) return this.props.fallback(error, this.reset);

    return <ErrorState error={error} onRetry={this.reset} />;
  }
}
