import { LoadingState } from '@/components/feedback/loading-state';

/** Root-level suspense fallback shown while a route segment streams in. */
export default function RootLoading() {
  return <LoadingState fullHeight label="Loading MarketPilot" />;
}
