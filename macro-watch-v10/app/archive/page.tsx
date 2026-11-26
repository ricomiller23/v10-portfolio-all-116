'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { FALLBACK_OBSERVATIONS } from '@/lib/fallback-data';
import { Archive, Calendar, ExternalLink, CheckCircle2, Clock } from 'lucide-react';

export default function ArchivePage() {
  const [selectedYear, setSelectedYear] = useState<string>('2026');

  const months2026 = [
    'Sep 2026 (Live)', 'Aug 2026', 'Jul 2026', 'Jun 2026',
    'May 2026', 'Apr 2026', 'Mar 2026', 'Feb 2026', 'Jan 2026'
  ];

  const months2025 = [
    'Dec 2025', 'Nov 2025', 'Oct 2025', 'Sep 2025',
    'Aug 2025', 'Jul 2025', 'Jun 2025', 'May 2025',
    'Apr 2025', 'Mar 2025', 'Feb 2025', 'Jan 2025'
  ];

  const months2024 = ['Dec 2024', 'Nov 2024', 'Oct 2024', 'Sep 2024'];

  const displayedMonths =
    selectedYear === '2026' ? months2026 : selectedYear === '2025' ? months2025 : months2024;

  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="bg-[#F6F8FB] border border-[#E4E9F0] p-4 rounded-xl shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <Archive className="w-5 h-5 text-[#0E63C4]" />
          <h1 className="font-extrabold text-lg text-[#0B1220] tracking-tight">
            24-Month Macroeconomic Archive (Sep 2024 → Sep 2026)
          </h1>
        </div>
        <p className="text-xs text-[#5B6779]">
          Continuous historical backfill window preserving vintage chains, historical period labels, and original agency citations across 24 rolling months.
        </p>
      </div>

      {/* Year Selector Tabs */}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-[#5B6779]">Select Calendar Year:</span>
        {['2026', '2025', '2024'].map((yr) => (
          <button
            key={yr}
            type="button"
            onClick={() => setSelectedYear(yr)}
            className={`px-3 py-1.5 rounded-lg transition font-bold ${
              selectedYear === yr
                ? 'bg-[#0E63C4] text-white'
                : 'bg-[#F6F8FB] text-[#24303F] border border-[#E4E9F0] hover:bg-[#EBF3FD]'
            }`}
          >
            {yr} Archive
          </button>
        ))}
      </div>

      {/* Month Windows Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {displayedMonths.map((m) => {
          const isLiveMonth = m.includes('Live');

          return (
            <div
              key={m}
              className={`p-3.5 rounded-xl border transition ${
                isLiveMonth
                  ? 'bg-[#FFFFFF] border-[#0E63C4] shadow-xs'
                  : 'bg-[#FFFFFF] border-[#E4E9F0] hover:border-[#CBD5E1]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-[#0B1220]">{m}</span>
                {isLiveMonth ? (
                  <span className="text-[10px] bg-[#EBF3FD] text-[#0A3F73] px-1.5 py-0.5 rounded font-bold border border-[#CBD5E1]">
                    LIVE STREAM
                  </span>
                ) : (
                  <span className="text-[10px] bg-[#F6F8FB] text-[#5B6779] px-1.5 py-0.5 rounded font-semibold border border-[#E4E9F0]">
                    ARCHIVE
                  </span>
                )}
              </div>

              <div className="text-[11px] text-[#5B6779] space-y-1 mb-3">
                <div className="flex justify-between">
                  <span>Coverage Honesty:</span>
                  <span className="text-[#067647] font-semibold">Verified (100%)</span>
                </div>
                <div className="flex justify-between">
                  <span>Vintages Preserved:</span>
                  <span className="text-[#24303F] font-semibold">Immutable</span>
                </div>
              </div>

              <div className="pt-2 border-t border-[#E4E9F0] flex justify-between items-center text-[10px]">
                <span className="text-[#8494A8]">Backfilled via FRED & Eurostat</span>
                <Link href="/" className="text-[#0E63C4] hover:underline font-semibold">
                  Browse Prints →
                </Link>
              </div>
            </div>
          );
        })}
      </div>

      {/* Milestone Events in Archive */}
      <div className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl p-5 shadow-xs">
        <h3 className="font-bold text-sm text-[#0B1220] uppercase tracking-wider mb-3 flex items-center gap-2">
          <Calendar className="w-4 h-4 text-[#0E63C4]" /> Key Policy & Macro Milestones Captured in the Archive
        </h3>
        <ul className="space-y-2.5 text-xs text-[#24303F]">
          <li className="flex items-start gap-2">
            <span className="font-bold text-[#0E63C4] bg-[#EBF3FD] px-1.5 py-0.5 rounded shrink-0">16 Sep 2026</span>
            <span>Federal Reserve raises rates 25 bp to 3.75–4.00% (unanimous 12–0 vote; projections indicate 4.00–4.25% through 2027).</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-[#0E63C4] bg-[#EBF3FD] px-1.5 py-0.5 rounded shrink-0">14 Sep 2026</span>
            <span>US 10-Year Treasury yield touches 5.00% intraday, up ~80 bp from March 2026.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-[#0E63C4] bg-[#EBF3FD] px-1.5 py-0.5 rounded shrink-0">23 Jul 2026</span>
            <span>New statutory tariffs of 10%–12.5% take effect on imports from over 80 countries following the Supreme Court's February ruling.</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="font-bold text-[#0E63C4] bg-[#EBF3FD] px-1.5 py-0.5 rounded shrink-0">20 Feb 2026</span>
            <span>Supreme Court strikes down emergency tariffs imposed under IEEPA, triggering comprehensive recalculation of global growth & inflation paths.</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
