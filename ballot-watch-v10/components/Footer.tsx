export function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 mt-12 py-8">
      <div className="max-w-7xl mx-auto px-4 text-center space-y-3">
        <p className="text-xs text-slate-500 max-w-2xl mx-auto leading-relaxed">
          <strong className="text-slate-400">Data Integrity Policy:</strong>{' '}
          This tracker reports only what it can verify from authoritative sources. 
          Candidate names come from FEC filings or state Secretary of State certified lists. 
          Ratings are quoted verbatim from the rater and never blended. 
          No fabricated polling data, biographies, or fundraising figures appear on this site.
          Coverage percentages reflect actual verified data, not aspirational targets.
        </p>
        <p className="text-[10px] text-slate-600">
          Ballot Watch v2 · Built {new Date().getFullYear()} · Not affiliated with any campaign, party, or government agency
        </p>
      </div>
    </footer>
  );
}
