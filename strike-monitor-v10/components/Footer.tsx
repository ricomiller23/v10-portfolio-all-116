import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-border bg-bg-subtle py-10 text-xs text-text-muted mt-12">
      <div className="max-w-[1460px] mx-auto px-5 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h4 className="font-display font-bold text-sm text-text mb-2">
            STRIKE<span className="text-brand">|</span>MONITOR
          </h4>
          <p className="leading-relaxed mb-3">
            Aggregated from public reporting and official statements across an 18-source roster. A record of what was fired, when, at what, and who says so — with independent verification clearly separated from belligerent claims.
          </p>
          <p className="text-[11px] text-text-faint font-mono">
            Ingestion every 10 min · Wave builder every 30 min · Recompute hourly · Archive backfilled across 24 months.
          </p>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm text-text mb-2">
            Core Monitoring Views
          </h4>
          <ul className="space-y-1.5 font-medium">
            <li><Link href="/" className="hover:text-brand transition-colors">Strikes Feed (Newest First)</Link></li>
            <li><Link href="/archive" className="hover:text-brand transition-colors">24-Month Strike Archive</Link></li>
            <li><Link href="/waves" className="hover:text-brand transition-colors">Wave Log (Overnight Air Attacks)</Link></li>
            <li><Link href="/front" className="hover:text-brand transition-colors">Front Lines &amp; Axis Tempo</Link></li>
            <li><Link href="/energy" className="hover:text-brand transition-colors">Energy War &amp; Live Commodity Prices</Link></li>
            <li><Link href="/claims" className="hover:text-brand transition-colors">Claims &amp; Counter-claims Ledger</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display font-bold text-sm text-text mb-2">
            Methodology &amp; Safety (§16)
          </h4>
          <ul className="space-y-1.5 leading-relaxed text-[11.5px]">
            <li>• Zero operational detail: no real-time unit, aircraft, vessel, or air-defence positions.</li>
            <li>• Both parties quoted; neither treated as neutral.</li>
            <li>• Numbers are displayed as reported, never averaged or reconciled artificially.</li>
            <li>• Live gas, oil, and commodity benchmarks updated on every page refresh.</li>
            <li><Link href="/about" className="text-brand font-semibold hover:underline">Read Full Methodology &amp; Guardrails →</Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
