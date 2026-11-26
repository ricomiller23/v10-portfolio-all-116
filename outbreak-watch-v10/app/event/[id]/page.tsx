import Link from "next/link";
import { notFound } from "next/navigation";
import { FALLBACK_OUTBREAK_EVENTS } from "@/lib/fallback-data";
import { calculateCFR } from "@/lib/definitions";
import { ArrowLeft, ExternalLink, ShieldCheck } from "lucide-react";

export default function EventDetailPage({ params }: { params: { id: string } }) {
  const event = FALLBACK_OUTBREAK_EVENTS.find((e) => e.id === params.id || e.slug === params.id);
  if (!event) {
    notFound();
  }

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center text-xs font-mono text-brand hover:underline">
        <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Live Board
      </Link>

      <div className="bg-white border border-border rounded-lg p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-amber-50 text-amber-800 border border-amber-200">
            Seed
          </span>
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-blue-50 text-brand border border-blue-200">
            {event.jurisdiction}
          </span>
          <span className="px-2 py-0.5 rounded text-xs font-mono italic bg-purple-50 text-purple-700 border border-purple-200">
            {event.pathogenSpecies}
          </span>
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase">
            {event.status}
          </span>
        </div>

        <h1 className="text-2xl font-display font-extrabold text-text mt-1">{event.title}</h1>
        <p className="text-xs text-text-muted mt-2 font-mono">
          First recognized: {event.firstReportedAt.slice(0, 10)} • Latest bulletin: {event.lastUpdatedAt.slice(0, 10)} • Official Document:{" "}
          <a href={event.documentUrl} target="_blank" rel="noreferrer" className="text-brand hover:underline">
            {event.documentUrl}
          </a>
        </p>
      </div>

      {/* Comparison Detail */}
      <div className="bg-white border border-border rounded-lg p-6">
        <h2 className="text-base font-display font-bold text-text mb-2">
          Official Authority Observations & Reporting Lag
        </h2>
        <p className="text-xs text-text-muted mb-4">
          Authorities report on differing cut-off dates and apply distinct laboratory verification thresholds. Observations are shown in isolation.
        </p>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-xs">
            <thead>
              <tr className="bg-bg-subtle text-left text-text-muted font-mono">
                <th className="px-4 py-2.5">Authority</th>
                <th className="px-4 py-2.5">Tier</th>
                <th className="px-4 py-2.5">As of Date</th>
                <th className="px-4 py-2.5">Published At</th>
                <th className="px-4 py-2.5">Reporting Lag</th>
                <th className="px-4 py-2.5">Confirmed Cases</th>
                <th className="px-4 py-2.5">Deaths</th>
                <th className="px-4 py-2.5">Case-Fatality Ratio</th>
                <th className="px-4 py-2.5">Citation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border font-mono">
              {event.observations.map((obs) => {
                const cfr = calculateCFR(obs.confirmed, obs.deaths);
                return (
                  <tr key={obs.id} className="hover:bg-bg-subtle/50">
                    <td className="px-4 py-3 font-bold text-text">{obs.authorityName}</td>
                    <td className="px-4 py-3">
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">
                        Tier {obs.tier}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-text-muted">{obs.asOfDate}</td>
                    <td className="px-4 py-3 text-text-muted">{obs.publishedAt.slice(0, 10)}</td>
                    <td className="px-4 py-3 text-text-muted">{obs.lagDays} days</td>
                    <td className="px-4 py-3 font-bold text-text num-tabular">
                      {obs.confirmed !== undefined ? obs.confirmed.toLocaleString() : "Not published"}
                    </td>
                    <td className="px-4 py-3 font-semibold text-danger num-tabular">
                      {obs.deaths !== undefined ? obs.deaths.toLocaleString() : "Not published"}
                    </td>
                    <td className="px-4 py-3 text-text-muted">
                      {cfr.cfrPercent !== null ? `${cfr.cfrPercent}%` : cfr.note}
                    </td>
                    <td className="px-4 py-3">
                      <a href={obs.documentUrl} target="_blank" rel="noreferrer" className="text-brand hover:underline">
                        Source URL
                      </a>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
