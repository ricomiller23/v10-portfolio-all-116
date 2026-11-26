import { INITIAL_CLAIMS } from "@/lib/fallback-data";
import { getVerificationBadgeStyle } from "@/lib/claims";
import { formatNewsTimestamp } from "@/lib/time";
import { Clock } from "lucide-react";

export function ClaimsLedger() {
  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
        <h3 className="font-display font-bold text-sm sm:text-base text-text mb-2">
          Ledger of Contested &amp; Divergent Statements
        </h3>
        <p className="text-xs text-text-muted leading-relaxed">
          Both belligerents publish self-serving accounts. A monitor that averages Ukrainian Air Force interception counts with Russian Ministry of Defence claims is deceptive. This ledger documents conflicting claims verbatim alongside independent analysis.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3 sm:mb-4">
          <span className="text-xs font-bold uppercase tracking-wider text-text-muted">Contested Statements Ledger</span>
          <span className="sm:hidden text-[10px] font-mono text-brand font-semibold">Swipe horizontally →</span>
        </div>
        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 touch-pan-x">
          <table className="w-full text-left text-xs border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-border-strong text-[10px] uppercase font-bold text-text-muted bg-bg-subtle/50">
                <th className="py-2.5 px-3">Reporting Party &amp; Time</th>
                <th className="py-2.5 px-3">Verbatim Statement</th>
                <th className="py-2.5 px-3">Contested Metric</th>
                <th className="py-2.5 px-3">Counter-Claim</th>
                <th className="py-2.5 px-3">Independent Assessment</th>
                <th className="py-2.5 px-3">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {INITIAL_CLAIMS.map((claim, idx) => {
                const ver = getVerificationBadgeStyle(claim.verification);
                return (
                  <tr key={idx} className="hover:bg-bg-subtle transition-colors">
                    <td className="py-3 px-3 font-bold text-text whitespace-nowrap">
                      {claim.source_name}
                      <div className="text-[10px] font-mono text-text-muted font-normal">{claim.party}</div>
                      <div className="text-[10px] font-mono text-brand-ink mt-1 flex items-center gap-1 bg-brand-soft/50 px-1.5 py-0.5 rounded border border-[#D3E4F8] inline-flex">
                        <Clock size={10} className="text-brand flex-shrink-0" />
                        <time dateTime={claim.published_at} suppressHydrationWarning>
                          {formatNewsTimestamp(claim.published_at)}
                        </time>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-text-body font-medium max-w-xs leading-relaxed">
                      &ldquo;{claim.statement}&rdquo;
                    </td>
                    <td className="py-3 px-3 font-mono text-[11px] text-brand whitespace-nowrap">
                      {claim.contested_metric || "—"}
                    </td>
                    <td className="py-3 px-3 text-text-muted max-w-xs leading-relaxed">
                      {claim.counter_claim || "None acknowledged"}
                    </td>
                    <td className="py-3 px-3 text-text-body max-w-xs leading-relaxed">
                      {claim.independent_assessment || "Pending satellite / imagery verification"}
                    </td>
                    <td className="py-3 px-3 whitespace-nowrap">
                      <span
                        className="font-bold px-2 py-0.5 rounded text-[10.5px] uppercase tracking-wider"
                        style={{
                          backgroundColor: ver.bg,
                          color: ver.color,
                          borderColor: ver.border,
                          borderWidth: "1px"
                        }}
                      >
                        {ver.label}
                      </span>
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
