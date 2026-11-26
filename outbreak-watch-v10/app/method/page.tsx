export default function MethodPage() {
  return (
    <div className="space-y-6 max-w-4xl">
      <div className="bg-bg-subtle border border-border rounded-lg p-5">
        <h1 className="text-xl font-display font-bold text-text">Surveillance Methodology & Invariants</h1>
        <p className="text-xs text-text-muted mt-1 font-mono">
          Why outbreak counts disagree, how sources are evaluated, and the strict rules that prevent data distortion.
        </p>
      </div>

      <div className="bg-white border border-border rounded-lg p-6 space-y-4 text-xs font-mono leading-relaxed">
        <h2 className="text-sm font-display font-bold text-text uppercase">1. Strict Separation of Case Definitions</h2>
        <p className="text-text-muted">
          Under WHO and CDC standards, a <em>confirmed case</em> requires laboratory verification (RT-PCR, culture, or genomic sequencing) or a tight epidemiologic link to a confirmed case. A <em>probable case</em> meets clinical criteria and epidemiologic links without laboratory confirmation. A <em>suspected case</em> meets clinical syndromic definition only. These three fields are stored in isolated columns and are <strong>never summed together</strong>.
        </p>

        <h2 className="text-sm font-display font-bold text-text uppercase mt-4">2. Why Authorities Disagree</h2>
        <p className="text-text-muted">
          When WHO, national Ministries of Health, and regional bodies like ECDC or PAHO publish differing figures for the same event, the discrepancy arises from cut-off times, lab backlogs, or case definition inclusion. OUTBREAK.WATCH displays each authority’s reported count side-by-side with its specific as-of date and document citation. We never blend, average, or calculate synthetic midpoints.
        </p>

        <h2 className="text-sm font-display font-bold text-text uppercase mt-4">3. Pathogen Species-Level Precision</h2>
        <p className="text-text-muted">
          Generic common names are taxonomically insufficient. For instance, the 2026 outbreak in the Democratic Republic of the Congo is caused by <em>Bundibugyo virus</em> (genus <em>Orthoebolavirus</em>), distinct from <em>Zaire ebolavirus</em>. Vaccines and therapeutics developed for Zaire ebolavirus do not confer cross-protection against Bundibugyo. The system stores and enforces species-level taxonomy.
        </p>

        <h2 className="text-sm font-display font-bold text-text uppercase mt-4">4. Published 0-100 Severity Index Formula</h2>
        <pre className="bg-bg-subtle p-3 rounded border border-border text-[11px] overflow-x-auto text-text">
{`severity = 0.30 × magnitude      # log10(confirmed cases) normalized 0-40
         + 0.25 × trajectory     # 14-day growth rate, capped at 25
         + 0.20 × geography      # jurisdictions affected, capped at 20
         + 0.15 × authority      # 15 if PHEIC, 9 if WHO DON, 4.5 else
         + 0.10 × response_gap   # days since last authority update, capped at 10`}
        </pre>
        <p className="text-text-faint">
          The severity index is a sorting device for reader navigation. It is not an individual risk assessment and not clinical guidance.
        </p>
      </div>
    </div>
  );
}
