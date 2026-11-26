import { CentralBankPolicyMap } from "@/components/CentralBankPolicyMap";
import React from 'react';
import WorldBoard from '@/components/WorldBoard';
import { FALLBACK_OBSERVATIONS } from '@/lib/fallback-data';

export const revalidate = 60;

export default function HomePage() {
  return (
    <div className="space-y-6">
      {/* Top Hero Banner */}
      <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[#0E63C4] text-white font-bold">
                19 September 2026 Telemetry
              </span>
              <span className="text-xs font-mono text-[#5B6779]">
                Fed 25 bp Hike to 3.75–4.00% (16 Sep) · US 10Y Touched 5.0% · TTF Gas €78.95
              </span>
            </div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#0B1220] tracking-tight font-display">
              Global Macroeconomic & Central-Bank Monitor
            </h1>
            <p className="text-xs text-[#24303F] mt-1 max-w-3xl leading-relaxed">
              Tracking central bank policy reversals, inflation trajectories, labor prints, sovereign yields, and forecast revisions across the world economy. Every observation is anchored with its legal source, publication timestamp, and auditable vintage chain.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-2 font-mono text-xs">
            <div className="p-2.5 rounded bg-[#FFFFFF] border border-[#E4E9F0]">
              <span className="text-[#5B6779] block text-[10px]">GLOBAL GROWTH (IMF WEO)</span>
              <strong className="text-[#0B1220] text-sm">3.0% (2026) · 3.4% (2027)</strong>
            </div>
            <div className="p-2.5 rounded bg-[#FFFFFF] border border-[#E4E9F0]">
              <span className="text-[#5B6779] block text-[10px]">US STATUTORY TARIFF RATE</span>
              <strong className="text-[#0B1220] text-sm">13.5% (WEO Assumption)</strong>
            </div>
          </div>
        </div>
      </div>

      {/* Main World Board Component */}
      <CentralBankPolicyMap />

      <WorldBoard initialObservations={FALLBACK_OBSERVATIONS} />
    </div>
  );
}
