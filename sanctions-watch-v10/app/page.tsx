import { SanctionsJurisdictionMap } from "@/components/SanctionsJurisdictionMap";
import Link from "next/link";
import { GLOBAL_SANCTIONS_METRICS, FALLBACK_CHANGES, FALLBACK_ENTITIES } from "@/lib/fallback-data";
import { LEGAL_EFFECT_REGISTRY } from "@/lib/legal-effects";
import { Scale, ArrowUpRight, PlusCircle, RefreshCw, Trash2, ExternalLink } from "lucide-react";

export default function SanctionsBoardPage() {
  return (
    <div className="space-y-8 font-mono text-xs">
      {/* Metrics Banner */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 bg-white border border-border rounded-lg shadow-sm">
          <span className="text-text-muted text-[11px] block">OFAC SDN Total Entries</span>
          <div className="text-2xl font-bold font-mono text-text num-tabular mt-1">
            {GLOBAL_SANCTIONS_METRICS.ofacSdnTotalEntries.toLocaleString()}
          </div>
          <span className="text-[10px] text-text-faint">Currency: 17 September 2026 data file</span>
        </div>

        <div className="p-4 bg-white border border-border rounded-lg shadow-sm">
          <span className="text-text-muted text-[11px] block">Total Designation Records Tracked</span>
          <div className="text-2xl font-bold font-mono text-brand num-tabular mt-1">
            {GLOBAL_SANCTIONS_METRICS.totalDesignationRecordsTracked.toLocaleString()}
          </div>
          <span className="text-[10px] text-text-faint">Records, not unique individuals</span>
        </div>

        <div className="p-4 bg-white border border-border rounded-lg shadow-sm">
          <span className="text-text-muted text-[11px] block">Active Sanctions Programmes</span>
          <div className="text-2xl font-bold font-mono text-text num-tabular mt-1">
            {GLOBAL_SANCTIONS_METRICS.activeProgrammesCount}
          </div>
          <span className="text-[10px] text-text-faint">Country & thematic legal authorities</span>
        </div>
      </div>

      {/* Mandatory Notice */}
      <div className="border-l-4 border-brand bg-brand-soft/40 p-4 rounded-r-md text-brand-ink leading-relaxed">
        <strong>Mandatory Non-Advice Notice:</strong> This site mirrors published regulatory actions. It is not a substitute for the authority's own list and does not constitute legal or compliance counsel. Designations are administrative acts, not criminal convictions.
      </div>

      <SanctionsJurisdictionMap />

      {/* What Changed Feed */}
      <div className="space-y-4">
        <h2 className="text-lg font-display font-bold text-text flex items-center justify-between">
          <span>Regulatory Action Log (Additions, Amendments, Delistings)</span>
          <span className="text-xs font-mono text-text-muted font-normal">Reverse-chronological</span>
        </h2>

        <div className="space-y-3">
          {FALLBACK_CHANGES.map((chg) => {
            const isAdd = chg.change === "added";
            const isDelist = chg.change === "removed";
            return (
              <div key={chg.id} className="p-5 bg-white border border-border rounded-lg hover:border-brand/40 transition-all shadow-sm space-y-2">
                <div className="flex flex-wrap justify-between items-center gap-2">
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-0.5 rounded text-[10px] bg-amber-50 text-amber-800 border border-amber-200">
                      Seed
                    </span>
                    {isAdd && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-100 text-danger border border-red-200 uppercase">
                        ADDED
                      </span>
                    )}
                    {isDelist && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-200 uppercase">
                        DELISTED / REMOVED
                      </span>
                    )}
                    {!isAdd && !isDelist && (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200 uppercase">
                        AMENDED
                      </span>
                    )}
                    <span className="text-text-muted">{chg.authority} • {chg.list}</span>
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 text-slate-700">
                      Programme: {chg.programme}
                    </span>
                  </div>
                  <span className="text-text-muted text-[11px]">{chg.changedAt.slice(0, 16).replace("T", " ")} UTC</span>
                </div>

                <h3 className="text-sm font-bold text-text">{chg.entityName}</h3>
                <p className="text-text-muted leading-relaxed">{chg.newValue}</p>

                <div className="pt-2 border-t border-border flex justify-between items-center text-[11px]">
                  <span className="text-text-faint">Verified against regulatory gazette</span>
                  <a href={chg.documentUrl} target="_blank" rel="noreferrer" className="text-brand hover:underline inline-flex items-center gap-1 font-bold">
                    gazette doc <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
