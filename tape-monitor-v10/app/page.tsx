import { GlobalExchangeMap } from "@/components/GlobalExchangeMap";
import React from 'react';
import Link from 'next/link';
import { GLOBAL_TAPE_METRICS, EQUITIES, FIXED_INCOME, CAPITAL_ISSUANCE } from '@/lib/tape-data';
import { Activity, BarChart3, Landmark, TrendingUp, ArrowUpRight, AlertCircle, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function TapeHomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Alert */}
      <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-5 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold tracking-wider uppercase">
              EXCHANGE TAPE BENCHMARK
            </span>
            <span className="text-xs text-emerald-800 font-mono">27 All-Time High Closes in 2026</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-emerald-950 tracking-tight">
            S&P 500 Closes at {GLOBAL_TAPE_METRICS.sp500ClosePrice.toLocaleString()} | 10Y Yield Touches 5.00%
          </h1>
          <p className="text-xs text-emerald-800">
            US corporate bond issuance surges +{GLOBAL_TAPE_METRICS.sifmaYoyIssuanceGrowthPercent}% YoY to ${GLOBAL_TAPE_METRICS.sifmaYtdCorporateBondIssuanceBillionUsd}B YTD (SIFMA).
          </p>
        </div>

        <div className="flex items-center gap-3 font-mono">
          <div className="p-3 bg-white rounded-lg border border-emerald-200 text-center shadow-sm">
            <div className="text-[10px] uppercase text-gray-500">10Y Peak</div>
            <div className="text-lg font-black text-red-600">{GLOBAL_TAPE_METRICS.us10YearPeakPercent.toFixed(2)}%</div>
          </div>
          <div className="p-3 bg-white rounded-lg border border-emerald-200 text-center shadow-sm">
            <div className="text-[10px] uppercase text-gray-500">SIFMA Debt</div>
            <div className="text-lg font-black text-gray-900">${GLOBAL_TAPE_METRICS.sifmaYtdCorporateBondIssuanceBillionUsd}B</div>
          </div>
        </div>
      </div>

      <GlobalExchangeMap />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>S&P 500 Close</span>
            <TrendingUp className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-gray-900 font-mono">
            {GLOBAL_TAPE_METRICS.sp500ClosePrice.toLocaleString()}
          </div>
          <div className="mt-1 text-xs text-emerald-700 font-semibold">
            {GLOBAL_TAPE_METRICS.sp500RecordCloses2026} Record Closes in 2026
          </div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>US 10-Year Benchmark</span>
            <Activity className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-gray-900 font-mono">
            {GLOBAL_TAPE_METRICS.us10YearYieldPercent.toFixed(2)}%
          </div>
          <div className="mt-1 text-xs text-gray-600">Peak touched 5.00% (14 Sep)</div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>SIFMA Corporate Debt</span>
            <Landmark className="w-4 h-4 text-purple-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-gray-900 font-mono">
            ${GLOBAL_TAPE_METRICS.sifmaYtdCorporateBondIssuanceBillionUsd}B
          </div>
          <div className="mt-1 text-xs text-purple-700 font-semibold">
            +{GLOBAL_TAPE_METRICS.sifmaYoyIssuanceGrowthPercent}% YoY through Aug
          </div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Primary Issuance Series</span>
            <BarChart3 className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-gray-900 font-mono">
            {CAPITAL_ISSUANCE.length}
          </div>
          <div className="mt-1 text-xs text-gray-600">Strict stage-segregated logs</div>
        </div>
      </div>

      {/* Definition Invariant Alert */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs text-blue-900 flex items-start space-x-3">
        <CheckCircle2 className="w-5 h-5 text-blue-600 mt-0.5 flex-shrink-0" />
        <div>
          <strong className="font-semibold">Definition Invariant (§11):</strong>{' '}
          TAPE strictly enforces category segregation across financial metrics. <strong>Price Return</strong> cannot be combined with <strong>Total Return</strong>; <strong>Gross Flows</strong> cannot be aggregated with <strong>Net Flows</strong>; and <strong>Announced</strong>, <strong>Priced</strong>, and <strong>Settled</strong> issuance stages are kept strictly separate.
        </div>
      </div>

      {/* Grid: Equities & Fixed Income */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Equities Table */}
        <div className="bg-white border border-[#E4E9F0] rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-gray-900">Major Equity Benchmarks</h2>
              <p className="text-xs text-gray-500">Strictly Price Return basis</p>
            </div>
            <Link
              href="/equities"
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
            >
              <span>All Equities</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#E4E9F0]">
            {EQUITIES.map((eq) => (
              <div key={eq.id} className="py-3 flex justify-between items-center text-xs">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-gray-900 text-sm">{eq.symbol}</span>
                    <span className="font-medium text-gray-700">{eq.name}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-gray-100 text-gray-600 font-mono">
                      {eq.returnBasis.replace('_', ' ')}
                    </span>
                  </div>
                  <div className="text-[11px] text-gray-500 mt-0.5">
                    {eq.exchange} | {eq.recordsSet2026} ATHs in 2026
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold text-sm text-gray-900">
                    {eq.closePrice.toLocaleString()}
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-emerald-700">
                    +{eq.changeYtdPercent.toFixed(1)}% YTD
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Fixed Income Benchmark Yields */}
        <div className="bg-white border border-[#E4E9F0] rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-gray-900">Benchmark Sovereign Yields</h2>
              <p className="text-xs text-gray-500">US Treasury and European sovereign curves</p>
            </div>
            <Link
              href="/fixed-income"
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
            >
              <span>Full Yield Curve</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#E4E9F0]">
            {FIXED_INCOME.map((fi) => (
              <div key={fi.id} className="py-3 flex justify-between items-center text-xs">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="font-mono font-bold text-gray-900 text-sm">{fi.symbol}</span>
                    <span className="font-medium text-gray-700">{fi.name}</span>
                  </div>
                  <div className="text-[11px] text-gray-500 mt-0.5">
                    Tenor: {fi.tenor} | 2026 Peak: {fi.peakYield2026.toFixed(2)}%
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold text-sm text-gray-900">
                    {fi.yieldPercent.toFixed(2)}%
                  </div>
                  <div className="text-[11px] font-mono font-semibold text-gray-500">
                    {fi.change24hBps >= 0 ? '+' : ''}{fi.change24hBps.toFixed(1)} bps
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* SIFMA Capital Issuance Series */}
      <div className="bg-white border border-[#E4E9F0] rounded-xl p-5 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-base font-bold text-gray-900">Capital Markets Primary Issuance (SIFMA)</h2>
            <p className="text-xs text-gray-500">Strictly segregated by event stage (PRICED vs SETTLED)</p>
          </div>
          <Link
            href="/issuance"
            className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
          >
            <span>All Issuance</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CAPITAL_ISSUANCE.map((ci) => (
            <div key={ci.id} className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-center">
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-gray-200 text-gray-700 font-semibold">
                    {ci.eventStage}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-emerald-700">
                    +{ci.yoyChangePercent.toFixed(1)}% YoY
                  </span>
                </div>

                <h3 className="font-bold text-gray-900 text-sm mt-3">{ci.assetClassName}</h3>
                <div className="text-2xl font-mono font-black text-gray-900 mt-1">
                  ${ci.ytdVolumeBillionUsd.toFixed(1)}B
                </div>
                <p className="text-xs text-gray-600 mt-2 line-clamp-2 leading-relaxed">
                  {ci.description}
                </p>
              </div>

              <div className="mt-4 pt-2 border-t border-[#E4E9F0] text-[11px] text-gray-400">
                {ci.sourceAgency}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
