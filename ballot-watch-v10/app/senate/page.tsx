import Link from 'next/link';
import { SENATE_2026 } from '@/lib/senate-data';
import { SenateMap } from '@/components/SenateMap';
import { SenateRaceTable } from '@/components/SenateRaceTable';
import { ControlArithmetic } from '@/components/ControlArithmetic';
import { ratingBgClass, ratingLabel, confidenceBadge, partyColor } from '@/lib/utils';

export default function SenateOverviewPage() {
  const tossUps = SENATE_2026.filter(r => r.ratings.some(rt => rt.value === 'toss_up'));
  const leanDems = SENATE_2026.filter(r => r.ratings.some(rt => rt.value === 'lean_d'));
  const leanReps = SENATE_2026.filter(r => r.ratings.some(rt => rt.value === 'lean_r'));

  return (
    <div className="space-y-10 py-6">
      <div className="border-b border-slate-800 pb-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <Link href="/" className="text-xs text-slate-400 hover:text-white">Dashboard</Link>
          <span className="text-xs text-slate-600">/</span>
          <span className="text-xs text-blue-400 font-bold">Tier 1: U.S. Senate</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          2026 U.S. Senate Class II & Special Elections
        </h1>
        <p className="text-sm md:text-base text-slate-400 mt-2 max-w-3xl leading-relaxed">
          35 contests across 34 states: 33 regular Class II seats plus 2 special elections
          for the remainder of terms in Ohio (JD Vance vacancy) and Florida (Marco Rubio vacancy).
          Republicans are defending 22 seats; Democrats are defending 13 seats.
        </p>
      </div>

      {/* Battleground Quick Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-purple-950/20 border border-purple-800/40 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-purple-400">Pure Toss-Ups</span>
            <span className="text-xs font-mono font-bold bg-purple-900/60 text-purple-200 px-2 py-0.5 rounded">
              {tossUps.length} Seats
            </span>
          </div>
          <div className="space-y-3">
            {tossUps.map(r => (
              <div key={r.raceId} className="bg-slate-950/60 rounded-xl p-3 border border-purple-900/30">
                <div className="flex items-center justify-between">
                  <Link href={`/senate/${r.raceId}`} className="text-sm font-bold text-white hover:text-purple-300">
                    {r.state}
                  </Link>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-purple-500 text-white">
                    Toss-Up
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Incumbent: {r.candidates.find(c => c.incumbent)?.name || 'None'} ({r.candidates.find(c => c.incumbent)?.party})
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-950/20 border border-blue-800/40 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">Lean Democratic</span>
            <span className="text-xs font-mono font-bold bg-blue-900/60 text-blue-200 px-2 py-0.5 rounded">
              {leanDems.length} Seats
            </span>
          </div>
          <div className="space-y-3">
            {leanDems.map(r => (
              <div key={r.raceId} className="bg-slate-950/60 rounded-xl p-3 border border-blue-900/30">
                <div className="flex items-center justify-between">
                  <Link href={`/senate/${r.raceId}`} className="text-sm font-bold text-white hover:text-blue-300">
                    {r.state}
                  </Link>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-blue-500 text-white">
                    Lean D
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Incumbent: {r.candidates.find(c => c.incumbent)?.name || 'None'} ({r.candidates.find(c => c.incumbent)?.party})
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-red-950/20 border border-red-800/40 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-bold uppercase tracking-wider text-red-400">Lean Republican</span>
            <span className="text-xs font-mono font-bold bg-red-900/60 text-red-200 px-2 py-0.5 rounded">
              {leanReps.length} Seats
            </span>
          </div>
          <div className="space-y-3">
            {leanReps.map(r => (
              <div key={r.raceId} className="bg-slate-950/60 rounded-xl p-3 border border-red-900/30">
                <div className="flex items-center justify-between">
                  <Link href={`/senate/${r.raceId}`} className="text-sm font-bold text-white hover:text-red-300">
                    {r.state}
                  </Link>
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-red-500 text-white">
                    Lean R
                  </span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Incumbent: {r.candidates.find(c => c.incumbent)?.name || 'None'} ({r.candidates.find(c => c.incumbent)?.party})
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Control Arithmetic Component */}
      <ControlArithmetic />

      {/* Interactive Map Component */}
      <SenateMap />

      {/* Full Race Directory Table */}
      <div className="space-y-4">
        <h2 className="text-xl font-bold text-white tracking-tight">Complete 35-Seat Roster & Candidate Filings</h2>
        <SenateRaceTable />
      </div>
    </div>
  );
}
