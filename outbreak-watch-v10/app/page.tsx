import { OutbreakTacticalMap } from "@/components/OutbreakTacticalMap";
import Link from "next/link";
import { FALLBACK_OUTBREAK_EVENTS } from "@/lib/fallback-data";
import { calculateCFR } from "@/lib/definitions";
import { AlertTriangle, ChevronRight, ExternalLink, ShieldAlert, Sparkles } from "lucide-react";

export default function LiveBoardPage() {
  const events = FALLBACK_OUTBREAK_EVENTS;

  return (
    <div className="space-y-8">
      {/* Banner */}
      <div className="bg-bg-subtle border border-border rounded-lg p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-display font-bold text-text">Global Public-Health & Outbreak Surveillance</h1>
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-amber-100 text-amber-900 border border-amber-300">
              Seed Active
            </span>
          </div>
          <p className="text-sm text-text-muted mt-1">
            Active infectious-disease events, as reported by the authorities that track them. Case definitions are isolated strictly.
          </p>
        </div>
        <div className="flex items-center space-x-3 text-xs font-mono">
          <div className="bg-white border border-border px-3 py-2 rounded-md shadow-sm">
            <span className="text-text-muted">Active Outbreaks:</span> <strong className="text-text font-bold num-tabular">{events.length}</strong>
          </div>
          <div className="bg-white border border-border px-3 py-2 rounded-md shadow-sm">
            <span className="text-text-muted">PHEIC Declared:</span> <strong className="text-danger font-bold num-tabular">1</strong>
          </div>
        </div>
      </div>

      <OutbreakTacticalMap />

      {/* Disagreement Notice Strip */}
      <div className="border-l-4 border-brand bg-brand-soft/40 p-4 rounded-r-md text-xs text-brand-ink leading-relaxed">
        <strong>Reconciliation Rule:</strong> Authorities report different figures. They use different case definitions and different reporting cut-offs. Both are shown side-by-side with citations. Disagreements are never resolved by a synthetic midpoint or mathematical average.
      </div>

      {/* Event Cards Grid */}
      <div className="grid grid-cols-1 gap-6">
        {events.map((evt) => {
          const primaryObs = evt.observations[0];
          const cfr = primaryObs ? calculateCFR(primaryObs.confirmed, primaryObs.deaths) : { cfrPercent: null, note: "" };

          return (
            <div key={evt.id} className="bg-white border border-border rounded-lg p-6 hover:border-brand/40 transition-shadow shadow-sm hover:shadow">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200">
                      Seed
                    </span>
                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-blue-50 text-brand border border-blue-200">
                      {evt.jurisdiction}
                    </span>
                    <Link
                      href={`/pathogen/${evt.pathogenId}`}
                      className="px-2 py-0.5 rounded text-xs font-mono italic bg-purple-50 text-purple-700 border border-purple-200 hover:underline"
                    >
                      {evt.pathogenSpecies}
                    </Link>
                    {evt.isPHEIC && (
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-red-50 text-danger border border-red-200 flex items-center gap-1">
                        <ShieldAlert className="w-3.5 h-3.5" /> PHEIC
                      </span>
                    )}
                    <span className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 text-slate-700 border border-slate-200">
                      Lag: {primaryObs?.lagDays ?? 1}d
                    </span>
                  </div>
                  <h2 className="text-lg font-display font-bold text-text hover:text-brand">
                    <Link href={`/event/${evt.id}`}>{evt.title}</Link>
                  </h2>
                </div>

                <div className="flex items-center space-x-3 text-right">
                  <div>
                    <span className="text-xs text-text-muted font-mono block">Severity Index</span>
                    <span className="text-lg font-bold font-mono text-brand num-tabular">
                      {evt.severityScore}<span className="text-xs font-normal text-text-faint">/100</span>
                    </span>
                  </div>
                  <Link
                    href={`/event/${evt.id}`}
                    className="p-2 rounded-md bg-bg-subtle hover:bg-brand hover:text-white text-text-muted transition-colors"
                    title="View Observation Breakdown"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </Link>
                </div>
              </div>

              {/* Multi-Authority Comparison Table */}
              <div className="mt-4">
                <p className="text-xs font-mono font-semibold text-text-muted uppercase tracking-wider mb-2">
                  Multi-Authority Observations (Zero Averaging):
                </p>
                <div className="overflow-x-auto">
                  <table className="min-w-full divide-y divide-border text-xs">
                    <thead>
                      <tr className="bg-bg-subtle text-left text-text-muted font-mono">
                        <th className="px-3 py-2">Authority / Source</th>
                        <th className="px-3 py-2">As of</th>
                        <th className="px-3 py-2">Confirmed</th>
                        <th className="px-3 py-2">Probable</th>
                        <th className="px-3 py-2">Suspected</th>
                        <th className="px-3 py-2">Deaths</th>
                        <th className="px-3 py-2">Case Definition Note</th>
                        <th className="px-3 py-2">Citation</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border bg-white font-mono">
                      {evt.observations.map((obs) => (
                        <tr key={obs.id} className="hover:bg-bg-subtle/50">
                          <td className="px-3 py-2 font-semibold text-text flex items-center gap-1.5">
                            <span className={`w-1.5 h-1.5 rounded-full ${obs.tier === 'A' ? 'bg-blue-600' : 'bg-amber-600'}`} />
                            {obs.authorityName}
                          </td>
                          <td className="px-3 py-2 text-text-muted">{obs.asOfDate}</td>
                          <td className="px-3 py-2 font-bold text-text num-tabular">
                            {obs.confirmed !== undefined ? obs.confirmed.toLocaleString() : "—"}
                          </td>
                          <td className="px-3 py-2 text-text-muted num-tabular">
                            {obs.probable !== undefined ? obs.probable.toLocaleString() : "—"}
                          </td>
                          <td className="px-3 py-2 text-text-muted num-tabular">
                            {obs.suspected !== undefined ? obs.suspected.toLocaleString() : "—"}
                          </td>
                          <td className="px-3 py-2 text-danger font-semibold num-tabular">
                            {obs.deaths !== undefined ? obs.deaths.toLocaleString() : "—"}
                          </td>
                          <td className="px-3 py-2 text-[11px] text-text-muted max-w-xs truncate" title={obs.caseDefinitionNote}>
                            {obs.caseDefinitionNote}
                          </td>
                          <td className="px-3 py-2">
                            <a
                              href={obs.documentUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="text-brand hover:underline inline-flex items-center gap-1"
                            >
                              doc <ExternalLink className="w-3 h-3" />
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Footnote on Card */}
              <div className="mt-4 pt-3 border-t border-border flex flex-wrap justify-between items-center text-[11px] text-text-faint font-mono">
                <span>First reported: {evt.firstReportedAt.slice(0, 10)}</span>
                <span>Last updated: {evt.lastUpdatedAt.slice(0, 10)}</span>
                <span>CFR: {cfr.cfrPercent !== null ? `${cfr.cfrPercent}%` : "Insufficient denominator"}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
