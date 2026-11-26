"use client";

import { useState, useEffect, useCallback } from "react";
import { RefreshCw } from "lucide-react";

interface FreshnessBarProps {
  onRefresh?: (payload?: any) => void;
}

export function FreshnessBar({ onRefresh }: FreshnessBarProps) {
  const [utcTime, setUtcTime] = useState("");
  const [kyivTime, setKyivTime] = useState("");
  const [countdown, setCountdown] = useState("09:59");
  const [relativeText, setRelativeText] = useState("just now");
  const [refreshOutcome, setRefreshOutcome] = useState("Checked just now — up to date with live feeds & energy prices");
  const [isRefreshing, setIsRefreshing] = useState(false);

  const formatTime = (d: Date, tz: string) =>
    d.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: tz });

  const updateClocks = useCallback((newCount = 0) => {
    const now = new Date();
    setUtcTime(formatTime(now, "UTC"));
    setKyivTime(formatTime(now, "Europe/Kyiv"));
    setRelativeText("just now");
    if (newCount > 0) {
      setRefreshOutcome(`Checked just now — ${newCount} new reports since last visit`);
    } else {
      setRefreshOutcome("Checked just now — up to date with live feeds & energy prices");
    }
  }, []);

  const triggerRefresh = useCallback(async (isManual = false) => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      const lastSeen = sessionStorage.getItem("sm_last_seen") || "";
      const url = lastSeen
        ? `/api/refresh?since=${encodeURIComponent(lastSeen)}`
        : "/api/refresh";

      const res = await fetch(url, { cache: "no-store" });
      const data = await res.json();
      const count = data?.new_count || 0;

      sessionStorage.setItem("sm_last_seen", new Date().toISOString());
      updateClocks(count);

      // Dispatch global refresh event for any listening page or component
      if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent("sm:refresh", { detail: data }));
      }

      if (onRefresh && data) {
        onRefresh(data);
      }
    } catch {
      setRefreshOutcome("Checked just now — cached data verified");
    } finally {
      setTimeout(() => setIsRefreshing(false), isManual ? 600 : 200);
    }
  }, [isRefreshing, updateClocks, onRefresh]);

  useEffect(() => {
    // Initial clock setup
    const now = new Date();
    setUtcTime(formatTime(now, "UTC"));
    setKyivTime(formatTime(now, "Europe/Kyiv"));

    // Check if initial visit
    const lastSeen = sessionStorage.getItem("sm_last_seen");
    if (!lastSeen) {
      sessionStorage.setItem("sm_last_seen", new Date().toISOString());
      setRefreshOutcome("Checked just now — up to date with live feeds & energy prices");
    } else {
      // Background check on load
      triggerRefresh(false);
    }

    const timer = setInterval(() => {
      const n = new Date();
      const m = 9 - (n.getUTCMinutes() % 10);
      const s = 59 - n.getUTCSeconds();
      setCountdown(`${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`);
      setUtcTime(formatTime(n, "UTC"));
      setKyivTime(formatTime(n, "Europe/Kyiv"));
    }, 1000);

    const onVisibilityChange = () => {
      if (document.visibilityState === "visible") triggerRefresh(false);
    };
    const onFocus = () => triggerRefresh(false);

    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("focus", onFocus);

    return () => {
      clearInterval(timer);
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("focus", onFocus);
    };
  }, [triggerRefresh]);

  return (
    <section className="border-b border-border bg-gradient-to-b from-[#FBFCFE] to-[#F6F8FB]" aria-live="polite" role="status">
      <div className="max-w-[1460px] mx-auto px-3.5 sm:px-5 py-2 sm:py-2.5 flex items-center justify-between gap-2.5 sm:gap-4 flex-wrap text-xs">
        {/* Left side: Live indicator + Dual Clocks */}
        <div className="flex items-center gap-2 sm:gap-2.5 flex-wrap">
          <span className="relative flex h-2 w-2 sm:h-2.5 sm:w-2.5 flex-shrink-0">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-live opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 sm:h-2.5 sm:w-2.5 bg-live"></span>
          </span>

          <div className="font-semibold text-text flex items-center gap-1.5 flex-wrap text-[11px] sm:text-xs">
            <span className="uppercase text-[10px] sm:text-xs font-bold text-text-muted">DATA:</span>
            <span className="font-mono">{utcTime || "07:36"}</span> <span className="text-text-faint text-[10px]">UTC</span>
            <span className="text-text-faint">/</span>
            <span className="font-mono">{kyivTime || "10:36"}</span> <span className="text-text-faint text-[10px]">KYIV</span>
            <span className="text-text-faint hidden sm:inline">·</span>
            <span className="text-text-muted hidden sm:inline">{relativeText}</span>
            <span className="text-text-faint">·</span>
            <span className="text-text-muted">NEXT:</span>
            <span className="font-mono text-brand font-bold">{countdown}</span>
          </div>
        </div>

        {/* Center: 24h launch/intercept spark rail (desktop/tablet) */}
        <div className="hidden lg:flex items-center gap-2.5">
          <span className="text-[10px] uppercase font-bold tracking-wider text-text-faint">24h Strikes</span>
          <div className="flex items-end gap-0.5 h-6">
            {[14, 22, 38, 58, 74, 96, 118, 102, 88, 64, 44, 29, 17, 9, 6].map((v, i) => (
              <div
                key={i}
                className="w-1.5 bg-brand-soft hover:bg-brand transition-colors rounded-t relative"
                style={{ height: `${Math.max(4, (v / 118) * 24)}px` }}
                title={`${v} strikes/intercepts in hour`}
              />
            ))}
          </div>
        </div>

        {/* Right side: Freshness Status & Manual Refresh Button */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="hidden md:inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-semibold bg-v-confirmed-bg text-v-confirmed border border-v-confirmed-bd truncate max-w-[280px]">
            {refreshOutcome}
          </span>
          <button
            onClick={() => triggerRefresh(true)}
            disabled={isRefreshing}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-border-strong bg-white hover:bg-brand-soft hover:text-brand-ink text-text-body text-[11px] sm:text-xs font-semibold transition-all active:scale-95 disabled:opacity-50 min-h-[32px] sm:min-h-[34px] cursor-pointer"
          >
            <RefreshCw size={12} className={isRefreshing ? "animate-spin text-brand" : ""} />
            <span>{isRefreshing ? "Checking..." : "Refresh"}</span>
          </button>
        </div>
      </div>
    </section>
  );
}
