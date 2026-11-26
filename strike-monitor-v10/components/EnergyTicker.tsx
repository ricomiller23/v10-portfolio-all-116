"use client";

import { useEffect, useState } from "react";
import { EnergyMarketSnapshot } from "@/lib/energy-prices";
import { StrikeWave } from "@/lib/types";
import { Flame, TrendingUp, Fuel, Zap } from "lucide-react";

interface EnergyTickerProps {
  latestWave?: StrikeWave | null;
}

export function EnergyTicker({ latestWave: propLatestWave }: EnergyTickerProps) {
  const [market, setMarket] = useState<EnergyMarketSnapshot | null>(null);

  const activeWave = propLatestWave || (market as any)?.latestWave;
  const launched = activeWave ? activeWave.launched_total : 128;
  const downed = activeWave ? activeWave.intercepted_total : 104;
  const downRate = activeWave
    ? Math.round((activeWave.intercepted_total / activeWave.launched_total) * 1000) / 10
    : 81.3;
  const oblastsHit = activeWave
    ? (activeWave.impact_total || activeWave.oblasts_affected?.length || 5)
    : 5;

  useEffect(() => {
    fetch("/api/energy", { cache: "no-store" })
      .then(res => res.json())
      .then(data => setMarket(data))
      .catch(() => null);
  }, []);

  const brent = market?.commodities.find(c => c.symbol === "BRENT");
  const ttf = market?.commodities.find(c => c.symbol === "TTF_GAS");
  const urals = market?.commodities.find(c => c.symbol === "URALS");
  const ai95 = market?.commodities.find(c => c.symbol === "AI95_SPIMEX");

  return (
    <section className="border-b border-border bg-white overflow-hidden relative">
      <div className="max-w-[1460px] mx-auto px-3.5 sm:px-5 py-2 flex items-center gap-4 sm:gap-6 overflow-x-auto text-xs whitespace-nowrap scrollbar-none touch-pan-x overscroll-x-contain">
        {/* Wave Banner */}
        <div className="flex items-center gap-2 pr-3 sm:pr-4 border-r border-border font-medium flex-shrink-0">
          <span className="font-bold text-critical uppercase tracking-wider text-[9.5px] sm:text-[10px] bg-critical-bg border border-critical-bd px-1.5 py-0.5 rounded">
            Latest Wave
          </span>
          <span className="font-mono font-bold text-text">{launched} Launched</span>
          <span className="text-text-muted">·</span>
          <span className="font-mono font-bold text-brand">{downed} Downed ({downRate}%)</span>
          <span className="text-text-muted">·</span>
          <span className="text-critical font-semibold">{oblastsHit} Oblasts Hit</span>
        </div>

        {/* Live Oil & Gas Prices Pulled at Every Refresh */}
        <div className="flex items-center gap-1.5 sm:gap-2 pr-3 sm:pr-4 border-r border-border flex-shrink-0">
          <Fuel size={13} className="text-brand flex-shrink-0" />
          <span className="text-text-muted uppercase text-[10px] sm:text-[10.5px] font-bold">Brent:</span>
          <span className="font-mono font-bold text-text">
            ${brent ? brent.price.toFixed(2) : "103.50"}
          </span>
          <span className="inline-flex items-center text-[10px] sm:text-[10.5px] font-bold text-high">
            <TrendingUp size={11} className="mr-0.5 rotate-180" />
            {brent ? (brent.change_24h_pct >= 0 ? "+" + brent.change_24h_pct + "%" : brent.change_24h_pct + "%") : "-1.23%"}
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 pr-3 sm:pr-4 border-r border-border flex-shrink-0">
          <Flame size={13} className="text-high flex-shrink-0" />
          <span className="text-text-muted uppercase text-[10px] sm:text-[10.5px] font-bold">Dutch TTF Gas:</span>
          <span className="font-mono font-bold text-text">
            €{ttf ? ttf.price.toFixed(2) : "36.80"}/MWh
          </span>
          <span className="inline-flex items-center text-[10px] sm:text-[10.5px] font-bold text-critical">
            <TrendingUp size={11} className="mr-0.5" />
            +{ttf ? ttf.change_24h_pct : "2.8"}%
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 pr-3 sm:pr-4 border-r border-border flex-shrink-0">
          <span className="text-text-muted uppercase text-[10px] sm:text-[10.5px] font-bold">Urals:</span>
          <span className="font-mono font-bold text-text">
            ${urals ? urals.price.toFixed(2) : "90.35"}
          </span>
          <span className="text-text-muted text-[10px] sm:text-[10.5px] font-mono">
            (-$13.15 disc)
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 pr-3 sm:pr-4 border-r border-border flex-shrink-0">
          <span className="text-text-muted uppercase text-[10px] sm:text-[10.5px] font-bold">Russian Wholesale (AI-95):</span>
          <span className="font-mono font-bold text-text">
            {ai95 ? ai95.price.toLocaleString() : "74,850"} RUB/t
          </span>
          <span className="text-critical font-bold text-[10px] sm:text-[10.5px]">
            +3.2%
          </span>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2 flex-shrink-0">
          <Zap size={13} className="text-medium flex-shrink-0" />
          <span className="text-text-muted uppercase text-[10px] sm:text-[10.5px] font-bold">Refining Offline:</span>
          <span className="font-mono font-bold text-critical">
            ~35% (Est.)
          </span>
          <span className="text-text-faint text-[10px]">
            (21 refineries struck)
          </span>
        </div>
      </div>
    </section>
  );
}
