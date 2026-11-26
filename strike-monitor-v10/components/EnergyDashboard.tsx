"use client";

import { useEffect, useState } from "react";
import { EnergyMarketSnapshot } from "@/lib/energy-prices";
import { FacilityItem } from "@/lib/types";
import { Fuel, Flame, Zap, AlertTriangle, TrendingUp, TrendingDown, Factory } from "lucide-react";

export function EnergyDashboard() {
  const [data, setData] = useState<(EnergyMarketSnapshot & { facilities: FacilityItem[] }) | null>(null);

  useEffect(() => {
    fetch("/api/energy")
      .then(res => res.json())
      .then(d => setData(d))
      .catch(() => null);
  }, []);

  if (!data) {
    return <div className="p-8 text-center text-text-muted text-xs">Loading live energy market data...</div>;
  }

  return (
    <div className="space-y-4 sm:space-y-6">
      {/* Benchmark Tiles */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-border shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider">
              Refining Capacity Offline
            </span>
            <span className="text-[9.5px] font-bold text-critical bg-critical-bg border border-critical-bd px-1.5 py-0.5 rounded">
              Contested
            </span>
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-critical tracking-tight">
            ~{data.refining_capacity_offline_pct}%
          </div>
          <p className="text-xs text-text-muted mt-1">
            Range: {data.refining_capacity_offline_range}
          </p>
        </div>

        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-border shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider">
              Ukrainian Power Deficit
            </span>
            <Zap size={14} className="text-medium" />
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-text tracking-tight">
            {data.ukrainian_power_deficit_gw} <small className="text-xs font-normal">GW</small>
          </div>
          <p className="text-xs text-text-muted mt-1">
            Imports active from Poland, Romania, Slovakia
          </p>
        </div>

        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-border shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider">
              Refineries Struck
            </span>
            <Factory size={14} className="text-brand" />
          </div>
          <div className="font-mono text-xl sm:text-2xl font-bold text-brand tracking-tight">
            21 <small className="text-xs font-normal">of 38 large sites</small>
          </div>
          <p className="text-xs text-text-muted mt-1">
            Verified by BBC Verify & commercial satellite BDA
          </p>
        </div>

        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-border shadow-xs">
          <div className="flex items-center justify-between mb-1">
            <span className="text-[10px] uppercase font-bold text-text-muted tracking-wider">
              Russian Fuel Crisis
            </span>
            <AlertTriangle size={14} className="text-high" />
          </div>
          <div className="text-base sm:text-lg font-bold text-high leading-snug">
            44 Regions Rationing
          </div>
          <p className="text-xs text-text-muted mt-1">
            Wholesale export ban extended; SPIMEX at highs
          </p>
        </div>
      </div>

      {/* Live Energy & Commodity Market Board */}
      <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3 sm:mb-4">
          <div>
            <h3 className="font-display font-bold text-sm sm:text-base text-text">
              Live Oil, Gas &amp; Refined Fuel Benchmarks
            </h3>
            <p className="text-xs text-text-muted">
              Auto-rechecked on every page refresh alongside strike intelligence
            </p>
          </div>
          <span className="text-[10.5px] sm:text-[11px] font-mono text-text-body bg-bg-subtle px-2.5 py-1 rounded-md border border-border flex items-center gap-1.5 font-semibold">
            <Clock size={11} className="text-brand" />
            <time dateTime={data.updated_at} suppressHydrationWarning>
              Updated {formatNewsTimestamp(data.updated_at)}
            </time>
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {data.commodities.map((c, i) => (
            <div key={i} className="p-3 sm:p-3.5 rounded-lg border border-border bg-bg-subtle/60 flex flex-col justify-between">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <span className="text-[10px] uppercase font-bold text-text-muted block">
                    {c.name}
                  </span>
                  <div className="font-mono text-base sm:text-lg font-bold text-text">
                    {c.unit.startsWith("$") ? `$${c.price.toFixed(2)}` : c.unit.startsWith("€") ? `€${c.price.toFixed(2)}` : `${c.price.toLocaleString()} RUB`}
                    <small className="text-xs font-normal text-text-muted ml-1">{c.unit}</small>
                  </div>
                </div>

                <span
                  className={`inline-flex items-center text-[11px] sm:text-xs font-bold font-mono px-2 py-0.5 rounded ${
                    c.change_24h_pct >= 0 ? "bg-critical-bg text-critical border border-critical-bd" : "bg-low-bg text-low border border-low-bd"
                  }`}
                >
                  {c.change_24h_pct >= 0 ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
                  {c.change_24h_pct >= 0 ? `+${c.change_24h_pct}%` : `${c.change_24h_pct}%`}
                </span>
              </div>

              <p className="text-[11.5px] sm:text-xs text-text-body mt-2 border-t border-border/70 pt-2 leading-relaxed">
                {c.context_note}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Energy Market News & Disruption Bulletins */}
      {data.headlines && data.headlines.length > 0 && (
        <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
          <div className="flex items-center justify-between mb-3 sm:mb-4">
            <h3 className="font-display font-bold text-sm sm:text-base text-text">
              Energy Infrastructure &amp; Commodity News Bulletins
            </h3>
            <span className="text-[10.5px] font-mono text-text-muted">
              {data.headlines.length} reports
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {data.headlines.map((h: any, i: number) => (
              <div key={i} className="p-3.5 rounded-lg border border-border bg-bg-subtle/50 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-text-muted text-[10.5px] font-mono mb-1.5">
                    <Clock size={11} className="text-brand flex-shrink-0" />
                    <time dateTime={h.published_at} suppressHydrationWarning className="font-semibold text-text-body">
                      {formatNewsTimestamp(h.published_at)}
                    </time>
                  </div>
                  <h4 className="font-bold text-xs sm:text-sm text-text leading-snug mb-1">
                    {h.title}
                  </h4>
                  <p className="text-[11px] sm:text-xs text-text-muted leading-relaxed">
                    {h.impact}
                  </p>
                </div>
                <div className="mt-3 pt-2 border-t border-border/60 flex items-center justify-between text-[10px] font-mono text-text-faint">
                  <span>{h.source}</span>
                  <a href={h.url} target="_blank" rel="noopener noreferrer" className="text-brand hover:underline font-semibold">
                    Source →
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Facilities Table */}
      <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <h3 className="font-display font-bold text-sm sm:text-base text-text">
            Struck Energy &amp; Strategic Facilities Registry
          </h3>
          <span className="sm:hidden text-[10px] font-mono text-brand font-semibold">
            Swipe horizontally →
          </span>
        </div>
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 touch-pan-x">
          <table className="w-full text-left text-xs border-collapse min-w-[650px]">
            <thead>
              <tr className="border-b border-border-strong text-[10px] uppercase font-bold text-text-muted bg-bg-subtle/50">
                <th className="py-2.5 px-3">Facility</th>
                <th className="py-2.5 px-3">Kind</th>
                <th className="py-2.5 px-3">Operator</th>
                <th className="py-2.5 px-3">Region</th>
                <th className="py-2.5 px-3">Capacity</th>
                <th className="py-2.5 px-3">Front Distance</th>
                <th className="py-2.5 px-3 text-center">Strikes</th>
                <th className="py-2.5 px-3">Last Strike</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {data.facilities.map((fac, idx) => (
                <tr key={idx} className="hover:bg-bg-subtle transition-colors">
                  <td className="py-2.5 px-3 font-bold text-text whitespace-nowrap">{fac.name_en}</td>
                  <td className="py-2.5 px-3 uppercase text-[10px] font-semibold text-text-muted">{fac.kind}</td>
                  <td className="py-2.5 px-3 text-text-body">{fac.operator}</td>
                  <td className="py-2.5 px-3 text-text-body">{fac.region}</td>
                  <td className="py-2.5 px-3 font-mono text-text">{fac.capacity_units || "—"}</td>
                  <td className="py-2.5 px-3 font-mono text-text">{fac.distance_km ? `~${fac.distance_km} km` : "—"}</td>
                  <td className="py-2.5 px-3 text-center font-mono font-bold text-brand">{fac.strike_count}</td>
                  <td className="py-2.5 px-3 font-mono text-text-muted whitespace-nowrap">{fac.last_strike_at.split("T")[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
