import Link from 'next/link';
import { SenateMap } from '@/components/SenateMap';
import { SenateRaceTable } from '@/components/SenateRaceTable';
import { ControlArithmetic } from '@/components/ControlArithmetic';
import { CoverageGauge } from '@/components/CoverageGauge';
import { daysUntilElection } from '@/lib/utils';
import { SENATE_2026 } from '@/lib/senate-data';
import { getCompetitiveRaces } from '@/lib/coverage';

export default function Home() {
  const days = daysUntilElection();
  const competitiveCount = getCompetitiveRaces().length;

  return (
    <div className="space-y-10 py-6">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border border-slate-800 p-8 md:p-12 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl space-y-6">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-400 border border-blue-500/30">
              <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              General Election: November 3, 2026
            </span>
            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
              ✓ Tier 1 Live & Audited
            </span>
            <span className="text-xs font-mono text-slate-400">
              {days} Days Remaining
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight">
            Verified 2026 Election Intelligence.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400">
              Zero Synthetic Data.
            </span>
          </h1>

          <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-3xl">
            A nationwide election tracker built on strict truth-in-advertising standards.
            We ship verified coverage tier by tier—starting with all 35 U.S. Senate seats.
            No fabricated candidates, no synthetic polls, and no false claims of covering
            &ldquo;every race in America.&rdquo;
          </p>

          {/* Quick Metrics Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tier 1 Senate</div>
              <div className="text-2xl font-black text-white mt-1">35 / 35</div>
              <div className="text-[11px] text-emerald-400 font-medium">100% Verified Seats</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Battlegrounds</div>
              <div className="text-2xl font-black text-purple-400 mt-1">{competitiveCount}</div>
              <div className="text-[11px] text-slate-400">Toss-Up & Lean Seats</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">119th Senate</div>
              <div className="text-2xl font-black text-white mt-1">53R - 47D</div>
              <div className="text-[11px] text-slate-400">Current Composition</div>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Tier 6 Counties</div>
              <div className="text-2xl font-black text-amber-400 mt-1">0 / 3,143</div>
              <div className="text-[11px] text-amber-300/80">Planned (No Fake Names)</div>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              href="/senate"
              className="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-blue-600/30 transition-all text-sm"
            >
              Explore 35 Senate Races →
            </Link>
            <Link
              href="/coverage"
              className="inline-flex items-center gap-2 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-5 py-2.5 rounded-xl border border-slate-700 transition-all text-sm"
            >
              State Coverage Matrix
            </Link>
            <Link
              href="/sources"
              className="inline-flex items-center gap-2 bg-slate-900/60 hover:bg-slate-800 text-slate-400 hover:text-slate-200 font-semibold px-4 py-2.5 rounded-xl border border-slate-800 transition-all text-sm"
            >
              Authoritative Sources & Audit
            </Link>
          </div>
        </div>
      </section>

      {/* Senate Control Arithmetic */}
      <section>
        <ControlArithmetic />
      </section>

      {/* Interactive Map */}
      <section>
        <SenateMap />
      </section>

      {/* Senate Race Directory Table */}
      <section>
        <div className="mb-4">
          <h2 className="text-xl font-bold text-white tracking-tight">Full 2026 Senate Contest Directory</h2>
          <p className="text-xs text-slate-400 mt-1">
            Search, filter by competitiveness, inspect official candidates, and review nonpartisan ratings.
          </p>
        </div>
        <SenateRaceTable />
      </section>

      {/* Nationwide Coverage Gauge */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <CoverageGauge />
        </div>

        {/* Coverage Integrity Pledge Card */}
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
              <h3 className="font-bold text-white text-base">The Truth-in-Advertising Standard</h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed mb-3">
              No single database covers every town council, school board, or municipal contest in the United States.
              Rather than scrape random placeholders or generate synthetic candidates, Ballot Watch enforces strict audit rules:
            </p>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">1.</span>
                <span><strong>Tier Ingestion:</strong> Each tier must be clean and verified before the next tier ships.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">2.</span>
                <span><strong>No Fake Data:</strong> Never fabricate names, ages, campaign bios, or polling numbers.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">3.</span>
                <span><strong>Census Benchmarks:</strong> Local coverage is tracked as &ldquo;X of 3,143 known counties&rdquo;.</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">4.</span>
                <span><strong>Verbatim Ratings:</strong> Cook, Sabato, and Inside Elections ratings are quoted verbatim.</span>
              </li>
            </ul>
          </div>

          <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
            <span className="text-[11px] text-slate-500 font-mono">Build: Tier 1 Complete</span>
            <Link href="/sources" className="text-xs text-blue-400 hover:text-blue-300 font-semibold">
              Read Full Methodology →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
