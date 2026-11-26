'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { STATE_MATRIX, getMatrixTotals } from '@/lib/state-coverage-matrix';
import { buildCoverageReport } from '@/lib/coverage';

export default function CoveragePage() {
  const [search, setSearch] = useState('');
  const [filterSystem, setFilterSystem] = useState<string>('all');
  const totals = getMatrixTotals();
  const report = buildCoverageReport();

  const filteredStates = useMemo(() => {
    return STATE_MATRIX.filter(s => {
      const matchesSearch = s.state.toLowerCase().includes(search.toLowerCase()) ||
                            s.stateAbbr.toLowerCase().includes(search.toLowerCase());
      const matchesSystem = filterSystem === 'all' || s.votingSystem === filterSystem;
      return matchesSearch && matchesSystem;
    });
  }, [search, filterSystem]);

  return (
    <div className="space-y-10 py-6">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
          <Link href="/" className="hover:text-white">Dashboard</Link>
          <span>/</span>
          <span className="text-blue-400 font-bold">Nationwide Coverage Matrix</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          Nationwide Coverage & Truth-in-Advertising Audit
        </h1>
        <p className="text-sm md:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
          Every election tier, state-by-state. If our dataset differs from the state election authority&apos;s
          certified candidate count, the state is strictly marked <strong className="text-amber-400">INCOMPLETE</strong>.
          No synthetic fillers, no simulated local races.
        </p>
      </div>

      {/* KPI Overview Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">T1 · Senate</div>
          <div className="text-2xl font-black text-emerald-400 mt-1">35 / 35</div>
          <div className="text-[10px] text-emerald-300 font-medium">100% Verified (Live)</div>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">T2 · Governors</div>
          <div className="text-2xl font-black text-slate-400 mt-1">0 / 36</div>
          <div className="text-[10px] text-slate-500 font-medium">Planned Tier</div>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">T3 · U.S. House</div>
          <div className="text-2xl font-black text-slate-400 mt-1">0 / 435</div>
          <div className="text-[10px] text-slate-500 font-medium">Redistricting Audit</div>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">T4 · State Leg</div>
          <div className="text-2xl font-black text-slate-400 mt-1">0 / 6.2k</div>
          <div className="text-[10px] text-slate-500 font-medium">Planned Tier</div>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">T5 · Measures</div>
          <div className="text-2xl font-black text-slate-400 mt-1">0 / ~140</div>
          <div className="text-[10px] text-slate-500 font-medium">Planned Tier</div>
        </div>
        <div className="bg-slate-900/80 border border-slate-800 rounded-xl p-4">
          <div className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">T6 · Counties</div>
          <div className="text-2xl font-black text-amber-400 mt-1">0 / 3,143</div>
          <div className="text-[10px] text-amber-300 font-medium">Census Benchmark</div>
        </div>
      </div>

      {/* Truth in Advertising Policy Box */}
      <div className="bg-gradient-to-r from-slate-900 to-slate-950 border border-slate-800 rounded-2xl p-6 space-y-3">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Per-State Completion Standard</h2>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
          For each of the 50 states plus DC, candidate rosters must agree 100% with the official state election division.
          Special electoral architectures are explicitly accommodated:
          <span className="text-blue-300 font-semibold"> Ranked-Choice Voting (AK, ME)</span>,
          <span className="text-blue-300 font-semibold"> Top-Two Nonpartisan Primaries (CA, WA)</span>, and
          <span className="text-blue-300 font-semibold"> Majority 50%+1 General Runoffs (GA, LA)</span>.
          States with pending downstream tiers remain marked <strong>INCOMPLETE</strong> to ensure complete transparency.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-72">
          <input
            type="text"
            placeholder="Search state name or abbreviation..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl px-4 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-xs text-slate-400 font-semibold">System:</span>
          {['all', 'Standard', 'Ranked-Choice', 'Top-Two Primary', 'Majority/Runoff'].map(sys => (
            <button
              key={sys}
              onClick={() => setFilterSystem(sys)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-all ${
                filterSystem === sys
                  ? 'bg-blue-600 text-white border-blue-500 font-bold'
                  : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'
              }`}
            >
              {sys === 'all' ? 'All Systems' : sys}
            </button>
          ))}
        </div>
      </div>

      {/* State Coverage Table */}
      <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-950 text-slate-400 uppercase tracking-wider text-[10px] border-b border-slate-800">
              <tr>
                <th className="py-3 px-4 font-bold">State / Jurisdiction</th>
                <th className="py-3 px-3 font-bold">Voting System</th>
                <th className="py-3 px-3 font-bold text-center">T1: Senate</th>
                <th className="py-3 px-3 font-bold text-center">T2: Gov/State</th>
                <th className="py-3 px-3 font-bold text-center">T3: House</th>
                <th className="py-3 px-3 font-bold text-center">T6: Counties</th>
                <th className="py-3 px-4 font-bold text-center">Reconciliation Status</th>
                <th className="py-3 px-4 font-bold text-right">Official Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 font-mono">
              {filteredStates.map(st => (
                <tr key={st.stateAbbr} className="hover:bg-slate-800/30 transition-colors">
                  <td className="py-3 px-4 font-sans font-semibold text-white">
                    <div className="flex items-center gap-2">
                      <span>{st.state}</span>
                      <span className="text-slate-500 text-[11px] font-mono">({st.stateAbbr})</span>
                    </div>
                  </td>

                  <td className="py-3 px-3 font-sans">
                    <span className={`text-[10px] px-2 py-0.5 rounded font-semibold ${
                      st.votingSystem === 'Ranked-Choice' ? 'bg-purple-950/60 text-purple-300 border border-purple-800/50' :
                      st.votingSystem === 'Top-Two Primary' ? 'bg-cyan-950/60 text-cyan-300 border border-cyan-800/50' :
                      st.votingSystem === 'Majority/Runoff' ? 'bg-amber-950/60 text-amber-300 border border-amber-800/50' :
                      'text-slate-400'
                    }`}>
                      {st.votingSystem}
                    </span>
                  </td>

                  <td className="py-3 px-3 text-center">
                    {st.tier1Expected > 0 ? (
                      <span className="text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-900/50 px-2 py-0.5 rounded">
                        {st.tier1Verified} / {st.tier1Expected}
                      </span>
                    ) : (
                      <span className="text-slate-600">—</span>
                    )}
                  </td>

                  <td className="py-3 px-3 text-center text-slate-500">
                    {st.tier2Expected > 0 ? `${st.tier2Verified} / ${st.tier2Expected}` : '—'}
                  </td>

                  <td className="py-3 px-3 text-center font-sans">
                    <div className="flex items-center justify-center gap-1">
                      <span className="text-slate-500 font-mono">{st.tier3Expected}</span>
                      {st.redistrictingStatus === 'Court Review' && (
                        <span className="text-[9px] bg-amber-900/40 text-amber-400 border border-amber-800/40 px-1 rounded">
                          Review
                        </span>
                      )}
                    </div>
                  </td>

                  <td className="py-3 px-3 text-center text-slate-500">
                    0 / {st.censusCounties}
                  </td>

                  <td className="py-3 px-4 text-center font-sans">
                    <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/30">
                      {st.stateStatus}
                    </span>
                  </td>

                  <td className="py-3 px-4 text-right font-sans">
                    <a
                      href={st.officialPortal}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:text-blue-300 text-[11px] font-medium"
                    >
                      Election Portal ↗
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
