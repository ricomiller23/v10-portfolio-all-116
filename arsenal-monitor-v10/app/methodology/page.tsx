import React from 'react';
import Link from 'next/link';
import { Shield, BookOpen, AlertTriangle, Layers, CheckCircle2 } from 'lucide-react';

export default function ArsenalMethodologyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-gray-800">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>Accounting Standards & Invariants</span>
        </div>
        <h1 className="text-3xl font-black text-gray-900 tracking-tight mt-1">
          ARSENAL Methodology: 4-Unit System Typing
        </h1>
        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
          Why defence metrics cannot be mashed into composite financial charts without mathematical violation.
        </p>
      </div>

      {/* The 4 Unit Systems */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900">The 4 Mathematically Disjoint Unit Systems (§11)</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-2">
            <h3 className="font-bold text-gray-900 text-sm">1. Financial Cost (`money`)</h3>
            <p className="text-gray-600 leading-relaxed">
              Actual financial expenditures, national defense budgets, and corporate revenue in current or constant USD.
            </p>
            <div className="font-mono text-[11px] text-emerald-700 bg-emerald-50 px-2 py-1 rounded border border-emerald-200">
              Unit: Million / Billion USD
            </div>
          </div>

          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-2">
            <h3 className="font-bold text-gray-900 text-sm">2. SIPRI TIV (`tiv`)</h3>
            <p className="text-gray-600 leading-relaxed">
              Trend-Indicator Value calculated by SIPRI to measure the volume of military resource transfer, based on known production costs of core weapon platforms. It does NOT represent financial price paid.
            </p>
            <div className="font-mono text-[11px] text-blue-700 bg-blue-50 px-2 py-1 rounded border border-blue-200">
              Unit: SIPRI TIV Index
            </div>
          </div>

          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-2">
            <h3 className="font-bold text-gray-900 text-sm">3. Authorised Value (`authorised_value`)</h3>
            <p className="text-gray-600 leading-relaxed">
              Congressional ceiling notifications under the US Arms Export Control Act (AECA). These are maximum potential procurement caps, not finalized contracts or delivered monies.
            </p>
            <div className="font-mono text-[11px] text-amber-700 bg-amber-50 px-2 py-1 rounded border border-amber-200">
              Mandatory Notice: &ldquo;Notified — not a concluded sale&rdquo;
            </div>
          </div>

          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-2">
            <h3 className="font-bold text-gray-900 text-sm">4. Physical Quantity (`quantity`)</h3>
            <p className="text-gray-600 leading-relaxed">
              The count of physical pieces of military equipment delivered or ordered (e.g. 180 tanks, 32 aircraft).
            </p>
            <div className="font-mono text-[11px] text-slate-700 bg-slate-100 px-2 py-1 rounded border border-slate-300">
              Unit: Hardware airframe / hull counts
            </div>
          </div>
        </div>
      </div>

      {/* Programmatic Enforcement */}
      <div className="p-5 bg-blue-50 border border-blue-200 rounded-xl text-xs space-y-2 text-blue-900">
        <div className="font-bold text-sm text-blue-950 flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-blue-600" />
          <span>Programmatic Enforcement via `assertComparable()`</span>
        </div>
        <p className="leading-relaxed">
          The application codebase strictly executes type guards preventing any arithmetic operation (addition, averaging, ratio comparisons) across different unit domains. If code attempts to sum TIV and Dollars, an unhandled `UnitMismatchError` is raised immediately.
        </p>
      </div>
    </div>
  );
}
