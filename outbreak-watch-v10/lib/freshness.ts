"use client";

import { useEffect, useState, useCallback, useRef } from "react";

export interface FreshnessState {
  lastRefreshed: Date;
  isStale: boolean;
  timeSinceRefresh: string;
  refresh: () => void;
}

/**
 * 5-Point Freshness Contract:
 * 1. On first mount
 * 2. On visibilitychange -> visible
 * 3. On focus on window
 * 4. On pageshow (persisted/bfcache check bypasses throttle)
 * 5. 30s automatic throttle (manual user refresh bypasses)
 * 6. >5 min hidden force refresh
 */
export function useRefreshOnOpen(onRefreshCallback?: () => void): FreshnessState {
  const [lastRefreshed, setLastRefreshed] = useState<Date>(new Date());
  const [isStale, setIsStale] = useState<boolean>(false);
  const [timeSinceRefresh, setTimeSinceRefresh] = useState<string>("just now");

  const lastFetchRef = useRef<number>(Date.now());
  const hiddenTimestampRef = useRef<number>(0);

  const executeRefresh = useCallback((force = false) => {
    const now = Date.now();
    const elapsed = now - lastFetchRef.current;

    // 30s throttle unless forced
    if (!force && elapsed < 30000) {
      return;
    }

    lastFetchRef.current = now;
    const newDate = new Date();
    setLastRefreshed(newDate);
    setIsStale(false);

    try {
      sessionStorage.setItem("last_seen_at", newDate.toISOString());
    } catch {
      // safe storage fallback
    }

    if (onRefreshCallback) {
      onRefreshCallback();
    }
  }, [onRefreshCallback]);

  useEffect(() => {
    // 1. Initial mount fetch
    executeRefresh(true);

    // 2. visibilitychange
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        hiddenTimestampRef.current = Date.now();
      } else if (document.visibilityState === "visible") {
        const hiddenDuration = Date.now() - hiddenTimestampRef.current;
        // >5 min hidden force refresh
        if (hiddenDuration > 300000) {
          executeRefresh(true);
        } else {
          executeRefresh(false);
        }
      }
    };

    // 3. window focus
    const handleFocus = () => {
      executeRefresh(false);
    };

    // 4. pageshow (bfcache check)
    const handlePageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        executeRefresh(true);
      } else {
        executeRefresh(false);
      }
    };

    window.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("focus", handleFocus);
    window.addEventListener("pageshow", handlePageShow);

    // Interval to calculate relative time label
    const interval = setInterval(() => {
      const now = Date.now();
      const diffSec = Math.floor((now - lastFetchRef.current) / 1000);
      if (diffSec < 60) {
        setTimeSinceRefresh("just now");
      } else if (diffSec < 3600) {
        setTimeSinceRefresh(`${Math.floor(diffSec / 60)}m ago`);
      } else {
        setTimeSinceRefresh(`${Math.floor(diffSec / 3600)}h ago`);
      }

      // Check if data is older than 24 hours
      if (diffSec > 86400) {
        setIsStale(true);
      }
    }, 5000);

    return () => {
      window.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("pageshow", handlePageShow);
      clearInterval(interval);
    };
  }, [executeRefresh]);

  return {
    lastRefreshed,
    isStale,
    timeSinceRefresh,
    refresh: () => executeRefresh(true)
  };
}
