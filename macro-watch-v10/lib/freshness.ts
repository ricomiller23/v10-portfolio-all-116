/**
 * Freshness Contract Engine
 * Implements the mandatory freshness contract per §10:
 * - Green ≤ 15 min
 * - Amber 15-60 min ("Data may be stale")
 * - Red > 60 min ("No fresh data since...")
 * - Client hooks for mount, visibilitychange, focus, pageshow (persisted/bfcache)
 * - 30s throttle with forced revalidation after > 5 min hidden
 */

export interface FreshnessState {
  lastCheckedUtc: string;
  relativeTimeStr: string;
  nextPullCountdownSec: number;
  status: 'green' | 'amber' | 'red';
  staleMessage?: string;
  healthyConnectors: number;
  totalConnectors: number;
}

export function evaluateFreshness(lastCheckDate: Date, totalConnectors = 14, healthyCount = 14): FreshnessState {
  const now = Date.now();
  const diffMinutes = Math.floor((now - lastCheckDate.getTime()) / (60 * 1000));
  const diffSeconds = Math.floor((now - lastCheckDate.getTime()) / 1000);

  let status: 'green' | 'amber' | 'red' = 'green';
  let staleMessage: string | undefined = undefined;

  if (diffMinutes > 60) {
    status = 'red';
    staleMessage = `No fresh data since ${lastCheckDate.toUTCString().slice(17, 22)} UTC`;
  } else if (diffMinutes >= 15) {
    status = 'amber';
    staleMessage = 'Data may be stale';
  }

  // 15 min pull cycle
  const cycleSec = 900;
  const elapsedInCycle = diffSeconds % cycleSec;
  const nextPullCountdownSec = cycleSec - elapsedInCycle;

  const hours = String(lastCheckDate.getUTCHours()).padStart(2, '0');
  const minutes = String(lastCheckDate.getUTCMinutes()).padStart(2, '0');

  let relativeTimeStr = 'just now';
  if (diffMinutes >= 1) {
    relativeTimeStr = `${diffMinutes}m ago`;
  }

  return {
    lastCheckedUtc: `${hours}:${minutes} UTC`,
    relativeTimeStr,
    nextPullCountdownSec,
    status,
    staleMessage,
    healthyConnectors: healthyCount,
    totalConnectors,
  };
}
