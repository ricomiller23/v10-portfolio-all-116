import Link from 'next/link';

export default function SourcesPage() {
  return (
    <div className="space-y-10 py-6 max-w-4xl mx-auto">
      {/* Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
          <Link href="/" className="hover:text-white">Dashboard</Link>
          <span>/</span>
          <span className="text-blue-400 font-bold">Authoritative Sources & Methodology</span>
        </div>
        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">
          Data Integrity Policy & Authoritative Sources
        </h1>
        <p className="text-sm md:text-base text-slate-400 mt-2 leading-relaxed">
          Ballot Watch is designed to eliminate AI-generated hallucinations, fabricated biographies,
          and fake polling. This document specifies our primary sources, tier architecture,
          and verification validators.
        </p>
      </div>

      {/* Tier 1 Sources */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
          <h2 className="text-lg font-bold text-white tracking-tight">Tier 1: U.S. Senate (35 Contests)</h2>
        </div>
        <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
          The 2026 Senate election comprises 33 regular Class II seats and 2 special elections
          for the remainder of terms in Ohio and Florida. Every seat, incumbent, and candidate
          is reconciled against two primary federal authorities:
        </p>
        <div className="space-y-3 pt-2">
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-xs">U.S. Senate Official Class II Roster</span>
              <a
                href="https://www.senate.gov/senators/Class_II.htm"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-400 hover:text-blue-300 font-medium"
              >
                senate.gov ↗
              </a>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Authoritative list of the 33 Class II Senate seats whose current 6-year terms expire at noon on January 3, 2027.
            </p>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <span className="font-bold text-white text-xs">Federal Election Commission (FEC) Form 2 Master Filings</span>
              <a
                href="https://www.fec.gov/data/elections/senate/2026/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-blue-400 hover:text-blue-300 font-medium"
              >
                fec.gov ↗
              </a>
            </div>
            <p className="text-xs text-slate-400 mt-1">
              Official Statements of Candidacy (Form 2) and Campaign Committees (Form 1). Candidates are only listed when filed with the FEC or certified by their state election board.
            </p>
          </div>
        </div>
      </section>

      {/* Nonpartisan Raters */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-purple-400" />
          <h2 className="text-lg font-bold text-white tracking-tight">Nonpartisan Election Analysts</h2>
        </div>
        <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
          We strictly quote verbatim ratings from recognized national nonpartisan handicappers.
          We never blend or synthesize conflicting ratings into pseudo-scientific probabilistic averages:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="font-bold text-white text-xs">The Cook Political Report</div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Founded in 1984. Verbatim ratings: Solid D, Likely D, Lean D, Toss Up, Lean R, Likely R, Solid R.
            </p>
            <a
              href="https://www.cookpolitical.com/ratings/senate-race-ratings"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-blue-400 hover:underline block pt-1"
            >
              cookpolitical.com ↗
            </a>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="font-bold text-white text-xs">Sabato&apos;s Crystal Ball</div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              University of Virginia Center for Politics. Directed by Prof. Larry J. Sabato.
            </p>
            <a
              href="https://centerforpolitics.org/crystalball/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-blue-400 hover:underline block pt-1"
            >
              crystalball.centerforpolitics.org ↗
            </a>
          </div>

          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-4 space-y-2">
            <div className="font-bold text-white text-xs">Inside Elections</div>
            <p className="text-[11px] text-slate-400 leading-relaxed">
              Edited and published by Nathan L. Gonzales. Provides nonpartisan campaign reporting.
            </p>
            <a
              href="https://www.insideelections.com/ratings/senate"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[11px] text-blue-400 hover:underline block pt-1"
            >
              insideelections.com ↗
            </a>
          </div>
        </div>
      </section>

      {/* Tier 6 & Truth in Advertising Standard */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 shadow-xl">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
          <h2 className="text-lg font-bold text-white tracking-tight">Tier 6 (Local Contests) Truth in Advertising</h2>
        </div>
        <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
          No single repository in the United States covers all municipal, township, school board,
          and special-district races. The Census Bureau counts <strong>3,143 counties</strong> and
          over <strong>19,495 incorporated places</strong>.
        </p>

        <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 space-y-3 text-xs text-slate-300">
          <div className="font-bold text-white">Strict Rules Enforced for Tier 6:</div>
          <ul className="space-y-2 list-disc list-inside text-slate-400">
            <li>
              <strong>Verified Filings Only:</strong> A local race is included only after retrieving the certified candidate list directly from the county or municipal clerk office.
            </li>
            <li>
              <strong>Zero Synthetic Names or Bios:</strong> Never hallucinate or infer names, ages, campaign statements, or backgrounds.
            </li>
            <li>
              <strong>No Fabricated Polling:</strong> No public poll exists for the vast majority of local elections; we display zero ratings or polling for Tier 6.
            </li>
            <li>
              <strong>Explicit Coverage Ratio:</strong> Local coverage is always published as &ldquo;X of 3,143 known counties covered&rdquo;.
            </li>
          </ul>
        </div>
      </section>

      {/* Automated Ingestion & Validation Standard */}
      <section className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 md:p-8 space-y-4 shadow-xl">
        <h2 className="text-lg font-bold text-white tracking-tight">Scale Mechanics & Continuous Validation</h2>
        <div className="space-y-2 text-xs text-slate-400 leading-relaxed">
          <p>
            1. <strong>State-by-State Serialization:</strong> Each state is stored with independent timestamp metadata (<code className="text-slate-200">retrieved_at</code>) allowing clean interrupted resumes.
          </p>
          <p>
            2. <strong>Automated Diff Detection:</strong> State certified lists are re-pulled on a scheduled cron (daily pre-election, multi-hourly election week) and diffed to alert on ballot withdrawals, court-ordered removals, and replacements.
          </p>
          <p>
            3. <strong>Prebuild Parity Assertion:</strong> Every deployment runs an automated validation suite that verifies candidate totals against official lists, guarantees district numbers match post-redistricting boundaries, and halts builds on any anomaly.
          </p>
        </div>
      </section>
    </div>
  );
}
