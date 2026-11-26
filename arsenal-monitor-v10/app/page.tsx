import { DefensePostureMap } from "@/components/DefensePostureMap";
import React from 'react';
import Link from 'next/link';
import { GLOBAL_ARSENAL_METRICS, MILITARY_EXPENDITURES, ARMS_TRANSFERS } from '@/lib/arsenal-data';
import { Shield, DollarSign, TrendingUp, AlertTriangle, ArrowUpRight, CheckCircle, Send, Globe } from 'lucide-react';

export default function ArsenalHomePage() {
  const topSpenders = MILITARY_EXPENDITURES.slice(0, 5);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Banner Alert */}
      <div className="bg-slate-900 text-white rounded-xl p-6 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center space-x-2">
            <span className="px-2 py-0.5 rounded bg-blue-500 text-[10px] font-bold tracking-wider uppercase">
              SIPRI 2026 OFFICIAL BENCHMARK
            </span>
            <span className="text-xs text-slate-400">11th Consecutive Year of Real Growth</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black tracking-tight">
            Global Military Expenditure Reaches ${GLOBAL_ARSENAL_METRICS.worldMilitaryExpenditureBillionUsd.toLocaleString()} Billion
          </h1>
          <p className="text-xs text-slate-300">
            Real annual increase of +{GLOBAL_ARSENAL_METRICS.realGrowthPercent}%, driven by European rearmament and Indo-Pacific defense spending.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 text-center font-mono">
            <div className="text-[10px] uppercase text-slate-400">US Share</div>
            <div className="text-lg font-bold text-white">{GLOBAL_ARSENAL_METRICS.topSpenderSharePercent}%</div>
          </div>
          <div className="p-3 bg-slate-800 rounded-lg border border-slate-700 text-center font-mono">
            <div className="text-[10px] uppercase text-slate-400">NATO 2% Guideline</div>
            <div className="text-lg font-bold text-emerald-400">{GLOBAL_ARSENAL_METRICS.natoTargetComplianceCountries} / 32 Allies</div>
          </div>
        </div>
      </div>

      <DefensePostureMap />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Global Defense Outlays</span>
            <DollarSign className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-gray-900 font-mono">
            ${GLOBAL_ARSENAL_METRICS.worldMilitaryExpenditureBillionUsd}B
          </div>
          <div className="mt-1 text-xs text-gray-600">Annual global total (SIPRI)</div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Real Growth Rate</span>
            <TrendingUp className="w-4 h-4 text-blue-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-blue-600 font-mono">
            +{GLOBAL_ARSENAL_METRICS.realGrowthPercent}%
          </div>
          <div className="mt-1 text-xs text-gray-600">Year-over-year inflation-adjusted</div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>United States Outlays</span>
            <Shield className="w-4 h-4 text-slate-700" />
          </div>
          <div className="mt-2 text-3xl font-black text-gray-900 font-mono">$916.0B</div>
          <div className="mt-1 text-xs text-gray-600">3.4% of national GDP</div>
        </div>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="flex justify-between items-center text-xs font-semibold text-gray-500 uppercase tracking-wider">
            <span>Major Transfer Programs</span>
            <Send className="w-4 h-4 text-amber-600" />
          </div>
          <div className="mt-2 text-3xl font-black text-gray-900 font-mono">
            {ARMS_TRANSFERS.length}
          </div>
          <div className="mt-1 text-xs text-gray-600">Active DSCA & inter-state logs</div>
        </div>
      </div>

      {/* Unit Systems Invariant Rule Callout */}
      <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-xs text-amber-950 flex items-start space-x-3">
        <AlertTriangle className="w-5 h-5 text-amber-600 mt-0.5 flex-shrink-0" />
        <div>
          <strong className="font-semibold">Unit Typing Integrity Invariant (§11):</strong>{' '}
          Defense data spans 4 mathematically disjoint unit systems: <strong>Financial Cost ($)</strong>,{' '}
          <strong>SIPRI TIV (Capability Volume)</strong>, <strong>DSCA Authorised Value (Ceiling Caps)</strong>, and{' '}
          <strong>Physical Quantities</strong>. ARSENAL strictly blocks aggregating or averaging across these units. All DSCA notifications are explicitly labeled <em>&ldquo;Notified — not a concluded sale&rdquo;</em>.
        </div>
      </div>

      {/* Grid: Top Spenders + Recent Transfers */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Top 5 Spenders */}
        <div className="bg-white border border-[#E4E9F0] rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-gray-900">Top Military Spenders</h2>
              <p className="text-xs text-gray-500">SIPRI Milex primary benchmark</p>
            </div>
            <Link
              href="/expenditures"
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
            >
              <span>Full Spenders Table</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-[#E4E9F0]">
            {topSpenders.map((item) => (
              <div key={item.country} className="py-3 flex justify-between items-center text-xs">
                <div className="space-y-0.5">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-gray-400 font-semibold w-4">#{item.rank}</span>
                    <span className="font-bold text-gray-900 text-sm">{item.country}</span>
                    <span className="text-[10px] px-1.5 py-0.2 bg-gray-100 rounded text-gray-600 font-mono">
                      {item.iso}
                    </span>
                  </div>
                  <div className="text-[11px] text-gray-500">
                    {item.gdpSharePercent}% of GDP | +{item.realChangePercentYoY}% YoY
                  </div>
                </div>

                <div className="text-right">
                  <div className="font-mono font-bold text-sm text-gray-900">
                    ${item.spendingCurrentBillionUsd.toFixed(1)}B
                  </div>
                  <div className="text-[10px] text-gray-500">{item.globalSharePercent}% global share</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Major Transfers & DSCA Notifications */}
        <div className="bg-white border border-[#E4E9F0] rounded-xl p-5 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-base font-bold text-gray-900">Recent Arms Transfers & DSCA</h2>
              <p className="text-xs text-gray-500">Strictly typed by unit category</p>
            </div>
            <Link
              href="/transfers"
              className="text-xs font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
            >
              <span>All Transfers</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-3">
            {ARMS_TRANSFERS.slice(0, 4).map((t) => (
              <div key={t.id} className="p-3 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg text-xs space-y-1">
                <div className="flex justify-between items-start">
                  <span className="font-bold text-gray-900">
                    {t.supplierCountry} &rarr; {t.recipientCountry}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                      t.notificationStatus === 'NOTIFIED'
                        ? 'bg-amber-50 text-amber-700 border-amber-200'
                        : t.notificationStatus === 'CONCLUDED_SALE'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-blue-50 text-blue-700 border-blue-200'
                    }`}
                  >
                    {t.notificationStatus.replace('_', ' ')}
                  </span>
                </div>

                <div className="text-sm font-semibold text-gray-800">{t.weaponSystem}</div>
                <div className="font-mono font-bold text-blue-700">{t.unitDisplay}</div>

                {t.dscaMandatoryLabel && (
                  <div className="text-[10px] font-bold text-amber-800 bg-amber-100/60 px-2 py-0.5 rounded inline-block">
                    {t.dscaMandatoryLabel}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
