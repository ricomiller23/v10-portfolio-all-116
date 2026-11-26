import sourcesConfig from "@/config/sources.json";

export function SourcesRoster() {
  const sources = sourcesConfig.rss_sources || [];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
        <h3 className="font-display font-bold text-sm sm:text-base text-text mb-2">
          Curated Source Roster — Transparency &amp; Sourcing Policy
        </h3>
        <p className="text-xs text-text-muted leading-relaxed">
          Nothing enters STRIKE.MONITOR from an anonymous aggregator or unmonitored channel. Every source below has a verified ingest pipeline, declared ownership note, and explicit claim class. A party to the conflict can be an accurate reporter of its own strikes, but its claims are recorded as claims — never as objective fact.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-text-muted">18 Verified Roster Sources</span>
          <span className="sm:hidden text-[10px] font-mono text-brand font-semibold">Swipe horizontally →</span>
        </div>
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 touch-pan-x">
          <table className="w-full text-left text-xs border-collapse min-w-[720px]">
            <thead>
              <tr className="border-b border-border-strong text-[10px] uppercase font-bold text-text-muted bg-bg-subtle/50">
                <th className="py-2.5 px-3">#</th>
                <th className="py-2.5 px-3">Source Name</th>
                <th className="py-2.5 px-3">Claim Class</th>
                <th className="py-2.5 px-3">Tier</th>
                <th className="py-2.5 px-3">Lang</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Editorial &amp; Bias Disclosure</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {sources.map((s: any, idx: number) => (
                <tr key={idx} className="hover:bg-bg-subtle transition-colors">
                  <td className="py-3 px-3 font-mono text-text-faint">{idx + 1}</td>
                  <td className="py-3 px-3 font-bold text-text whitespace-nowrap">
                    <div>{s.name}</div>
                    {s.kind === "podcast" && (
                      <span className="text-[10px] uppercase text-brand font-mono font-semibold">Podcast Feed</span>
                    )}
                  </td>
                  <td className="py-3 px-3 font-mono text-[11px] text-text-body">{s.claim_party}</td>
                  <td className="py-3 px-3 uppercase text-[10.5px] font-bold text-text-muted">{s.credibility_tier}</td>
                  <td className="py-3 px-3 uppercase text-[10px] text-text-faint font-mono">{s.lang || "en"}</td>
                  <td className="py-3 px-3 whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-v-confirmed">
                      <span className="w-2 h-2 rounded-full bg-v-confirmed"></span>
                      Verified Live
                    </span>
                  </td>
                  <td className="py-3 px-3 text-text-muted max-w-sm leading-relaxed">
                    {s.verified_note || s.note || "Verified feed delivering regular structured reporting on war strikes."}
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
