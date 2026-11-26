import React from 'react';
import Link from 'next/link';
import { ShieldCheck, BookOpen, AlertOctagon, Scale, FileText, CheckCircle2 } from 'lucide-react';

export default function MethodologyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 text-gray-800">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <BookOpen className="w-4 h-4 text-blue-600" />
          <span>Operational Standard & Invariants</span>
        </div>
        <h1 className="text-3xl font-black text-gray-900 tracking-tight mt-1">
          THEATER Methodology & The Non-Averaging Invariant
        </h1>
        <p className="text-sm text-gray-600 mt-2 leading-relaxed">
          How THEATER monitors global armed conflict data without unscientific compromises or political editorializing.
        </p>
      </div>

      {/* Core Principle: Invariant §11 */}
      <div className="p-6 bg-red-50 border border-red-200 rounded-xl space-y-3">
        <div className="flex items-center space-x-2 text-red-900 font-bold text-base">
          <AlertOctagon className="w-5 h-5 text-red-600" />
          <span>The Non-Averaging Rule (§11 Invariant)</span>
        </div>
        <p className="text-xs text-red-900 leading-relaxed">
          In contemporary conflict, casualty counts, troop losses, and civilian casualty figures are routinely weaponized by opposing information apparatuses or measured using fundamentally incompatible investigative criteria (e.g. strict forensic body identification vs statistical epidemiological sampling).
        </p>
        <p className="text-xs text-red-900 leading-relaxed font-semibold">
          Antigravity and THEATER strictly forbid calculating arithmetic midpoints, composite averages, or artificial consensus figures between conflicting sources. Any code path attempting to average divergent claims will fail programmatic assertion tests.
        </p>
      </div>

      {/* The 4 Principles of Disagreement Representation */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
          <Scale className="w-5 h-5 text-blue-600" />
          <span>Disagreement Architecture</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-1">
            <h3 className="font-bold text-gray-900">1. Side-by-Side Attribution</h3>
            <p className="text-gray-600 leading-relaxed">
              Every data point must carry its originating institutional attribution, date of issuance, and link to the source document.
            </p>
          </div>

          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-1">
            <h3 className="font-bold text-gray-900">2. Empirical Spread Ranges</h3>
            <p className="text-gray-600 leading-relaxed">
              When numbers diverge, the system represents them as an empirical spread (`[min, max]`) bounded by reporting institutions, not a statistical average.
            </p>
          </div>

          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-1">
            <h3 className="font-bold text-gray-900">3. Distinct Casualty Categories</h3>
            <p className="text-gray-600 leading-relaxed">
              Military combatant fatalities, confirmed civilian deaths, and combined figures are categorized separately and never aggregated together.
            </p>
          </div>

          <div className="p-4 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg space-y-1">
            <h3 className="font-bold text-gray-900">4. Methodology Transparency</h3>
            <p className="text-gray-600 leading-relaxed">
              Each claim includes a methodology note explaining whether the figure reflects strict body counts, hospital registers, or signals intelligence estimates.
            </p>
          </div>
        </div>
      </div>

      {/* Primary Agencies Monitored */}
      <div className="space-y-4">
        <h2 className="text-lg font-bold text-gray-900 flex items-center space-x-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          <span>Monitored Primary Agencies & Data Feeds</span>
        </h2>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl text-xs space-y-3">
          <div>
            <span className="font-bold text-gray-900">ACLED (Armed Conflict Location & Event Data):</span>
            <p className="text-gray-600">Disaggregated conflict event records, tactical encounters, and reported fatalities across 150+ countries.</p>
          </div>
          <div>
            <span className="font-bold text-gray-900">United Nations OCHA & OHCHR:</span>
            <p className="text-gray-600">Verified humanitarian displacement metrics, cluster coordination updates, and verified civilian casualty registers.</p>
          </div>
          <div>
            <span className="font-bold text-gray-900">Council on Foreign Relations (CFR):</span>
            <p className="text-gray-600">Center for Preventive Action *Conflicts to Watch 2026* risk and priority classifications.</p>
          </div>
          <div>
            <span className="font-bold text-gray-900">National Ministries of Defence & Allied Commands:</span>
            <p className="text-gray-600">Official combat operational logs from UK MoD, US CENTCOM, Ukraine AFU General Staff, and Taiwan MND.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
