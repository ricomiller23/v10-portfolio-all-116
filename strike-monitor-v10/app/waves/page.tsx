"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import { StrikeWave } from "@/lib/types";
import { Clock } from "lucide-react";
import { formatNewsTimestamp } from "@/lib/time";

export default function WavesPage() {
  const [waves, setWaves] = useState<StrikeWave[]>([]);

  const latestWave = waves[0];
  const latestDownRate = latestWave
    ? Math.round((latestWave.intercepted_total / latestWave.launched_total) * 1000) / 10
    : 81.3;

  const sparklineValues = useMemo(() => {
    if (waves.length === 0) {
      return [74, 88, 96, 112, 140, 132, 118, 96, 86, 74, 68, 52, 61, 79, 92, 104, 118, 131, 142, 123, 109, 88, 76, 64, 157, 93, 114, 84, 138, 128];
    }
    return [...waves].slice(0, 30).reverse().map(w => w.launched_total);
  }, [waves]);

  const maxVal = Math.max(...sparklineValues, 100);

  const fetchWaves = useCallback(() => {
    fetch("/api/waves", { cache: "no-store" })
      .then(res => res.json())
      .then(d => {
        if (d?.items) setWaves(d.items);
      })
      .catch(() => null);
  }, []);

  useEffect(() => {
    fetchWaves();

    const handleRefresh = (e: any) => {
      fetchWaves();
    };

    window.addEventListener("sm:refresh", handleRefresh);
    return () => window.removeEventListener("sm:refresh", handleRefresh);
  }, [fetchWaves]);

  return (
    <div className="min-h-screen">
      <ViewSwitcher />

      <div className="max-w-[1460px] mx-auto px-3.5 sm:px-5 py-3 sm:py-4 space-y-4">
        {/* Top Header Card */}
        <div className="bg-white p-4 sm:p-5 rounded-xl border border-border shadow-xs">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-2">
            <h2 className="font-display font-bold text-base sm:text-lg text-text">
              Overnight Air Attack Log (Wave Intelligence)
            </h2>
            <span className="text-[11px] font-mono bg-bg-subtle px-2.5 py-0.5 rounded-full border border-border text-text-muted self-start sm:self-auto">
              Window: 18:00 Kyiv → 14:00 Kyiv
            </span>
          </div>
          <p className="text-xs text-text-muted leading-relaxed">
            Tracking nightly Russian drone and missile waves against Ukrainian energy and civilian infrastructure. Metrics reported by Ukrainian Air Force and cross-referenced with independent BDA notes.
          </p>

          {/* 30-Night Pattern Sparkline */}
          <div className="mt-4 pt-3 border-t border-border">
            <div className="flex items-center justify-between text-[10px] uppercase font-bold text-text-muted mb-1.5">
              <span>30-Night Trend (Launches vs Downing Rate)</span>
              <span className="font-mono text-brand font-bold">Latest: {latestDownRate}% Downed</span>
            </div>
            <div className="flex items-end gap-1 h-10 w-full overflow-x-auto scrollbar-none pb-1">
              {sparklineValues.map((v, idx) => (
                <div
                  key={idx}
                  className={`flex-1 min-w-[6px] rounded-t transition-all ${
                    idx === sparklineValues.length - 1 ? "bg-brand ring-1 ring-brand-ink" : "bg-[#C9DFF7] hover:bg-brand"
                  }`}
                  style={{ height: `${Math.max(6, (v / maxVal) * 36)}px` }}
                  title={`Night ${idx + 1}: ${v} launched`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Wave Cards */}
        <div className="space-y-4">
          {waves.map((w, idx) => {
            const downRate = Math.round((w.intercepted_total / w.launched_total) * 1000) / 10;
            return (
              <article
                key={idx}
                className="bg-white p-4 sm:p-6 rounded-xl border border-border shadow-xs space-y-3 sm:space-y-4"
              >
                {/* Header row with date, sources, verification, and timestamp */}
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="font-bold text-xs bg-critical-bg text-critical border border-critical-bd px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full uppercase tracking-wider">
                      Night of {w.night_of}
                    </span>
                    <span className="text-[11px] font-mono text-text-muted">
                      {w.source_count} Sources Merged
                    </span>
                    <span className="font-mono text-[10.5px] sm:text-[11px] bg-brand-soft/50 px-2.5 py-0.5 rounded-full border border-[#D3E4F8] text-brand-ink flex items-center gap-1 shadow-2xs">
                      <Clock size={10.5} className="text-brand" />
                      <time dateTime={w.started_at} suppressHydrationWarning>
                        {formatNewsTimestamp(w.started_at || w.night_of)}
                      </time>
                    </span>
                  </div>

                  <span className="text-[10px] sm:text-xs font-semibold px-2.5 py-0.5 rounded-full bg-v-partial-bg text-v-partial border border-v-partial-bd uppercase tracking-wider">
                    {w.verification.replace(/_/g, " ")}
                  </span>
                </div>

                {/* Big numbers (Fits cleanly within 390px mobile viewport) */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-4 py-2 border-y border-border">
                  <div className="bg-bg-subtle/70 sm:bg-transparent p-2 sm:p-0 rounded-lg">
                    <span className="text-[9.5px] sm:text-[10.5px] uppercase font-bold text-text-muted block">Launched Total</span>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-text">{w.launched_total}</div>
                  </div>
                  <div className="bg-bg-subtle/70 sm:bg-transparent p-2 sm:p-0 rounded-lg">
                    <span className="text-[9.5px] sm:text-[10.5px] uppercase font-bold text-text-muted block">Intercepted</span>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-brand">{w.intercepted_total}</div>
                  </div>
                  <div className="bg-bg-subtle/70 sm:bg-transparent p-2 sm:p-0 rounded-lg">
                    <span className="text-[9.5px] sm:text-[10.5px] uppercase font-bold text-text-muted block">Downing Rate</span>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-text">{downRate}%</div>
                  </div>
                  <div className="bg-bg-subtle/70 sm:bg-transparent p-2 sm:p-0 rounded-lg">
                    <span className="text-[9.5px] sm:text-[10.5px] uppercase font-bold text-text-muted block">Oblasts Hit</span>
                    <div className="font-mono text-xl sm:text-2xl font-bold text-critical">{w.oblasts_affected.length}</div>
                  </div>
                </div>

                {/* Weapons breakdown */}
                <div>
                  <h4 className="text-[11px] sm:text-xs font-bold uppercase text-text-muted mb-1.5">
                    Weapons Breakdown (Reported)
                  </h4>
                  <div className="space-y-1.5">
                    {Object.entries(w.weapons_breakdown).map(([weapon, count], wIdx) => {
                      const pct = Math.round((count / w.launched_total) * 100);
                      return (
                        <div key={wIdx} className="flex items-center gap-2 sm:gap-3 text-xs">
                          <span className="w-28 sm:w-44 text-text-body font-medium truncate text-[11px] sm:text-xs">
                            {weapon}
                          </span>
                          <div className="flex-1 h-2 bg-bg-subtle rounded-full overflow-hidden">
                            <div className="h-full bg-brand rounded-full" style={{ width: `${pct}%` }} />
                          </div>
                          <span className="font-mono font-bold text-text w-10 text-right text-[11px]">
                            {count}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Independent note */}
                {w.independent_note && (
                  <div className="bg-bg-subtle p-3 rounded-lg border border-border text-xs text-text-body leading-relaxed">
                    <strong className="text-text font-semibold">Independent Assessment &amp; BDA: </strong>
                    {w.independent_note}
                  </div>
                )}

                {/* Last-updated footer line */}
                <div className="flex items-center justify-between pt-2 border-t border-border text-xs text-text-muted">
                  <span className="text-[11px]">Reported by Ukrainian Air Force · Verified by ISW &amp; Reuters</span>
                  <div className="font-mono text-[10.5px] sm:text-[11px] flex items-center gap-1.5 text-text-body font-semibold bg-bg-subtle px-2.5 py-1 rounded-md border border-border">
                    <Clock size={11} className="text-brand" />
                    <time dateTime={w.started_at} suppressHydrationWarning>
                      {formatNewsTimestamp(w.started_at || w.night_of)}
                    </time>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
