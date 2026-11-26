import { WildfireTacticalMap } from "@/components/WildfireTacticalMap";
import Link from "next/link";
import { GLOBAL_COUNTERS, FALLBACK_FIRES } from "@/lib/fallback-data";
import { Flame, Radio, AlertCircle, ChevronRight, ExternalLink } from "lucide-react";

export default function FirelineBoardPage() {
  return (
    <div className="space-y-8">
      {/* Trap 1: Two Distinct Counters */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white border-2 border-fire/30 rounded-lg p-5 shadow-sm">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-mono font-bold uppercase text-fire flex items-center gap-1.5">
              <Flame className="w-4 h-4" /> Active Named Wildfires
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-amber-50 text-amber-800 border border-amber-200">
              Agency Incidents
            </span>
          </div>
          <div className="text-3xl font-extrabold font-mono text-text num-tabular mt-2">
            {GLOBAL_COUNTERS.activeNamedFires}
          </div>
          <p className="text-xs text-text-muted mt-1">
            Distinct named fire incidents managed by official fire authorities with active perimeter polygons.
          </p>
        </div>

        <div className="bg-white border-2 border-slate-300 rounded-lg p-5 shadow-sm">
          <div className="flex justify-between items-center mb-1">
            <span className="text-xs font-mono font-bold uppercase text-text-muted flex items-center gap-1.5">
              <Radio className="w-4 h-4" /> Thermal Detections (24h)
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-100 text-slate-700 border border-slate-200">
              Satellite Hotspots
            </span>
          </div>
          <div className="text-3xl font-extrabold font-mono text-text num-tabular mt-2">
            {GLOBAL_COUNTERS.thermalDetections24h.toLocaleString()}
          </div>
          <p className="text-xs text-text-muted mt-1">
            Satellite sensor pixels (VIIRS/MODIS 375m) exhibiting thermal anomalies. One single fire yields hundreds of detections.
          </p>
        </div>
      </div>

      <WildfireTacticalMap />

      {/* Permanent Explainer Banner */}
      <div className="border-l-4 border-amber-600 bg-amber-50/50 p-4 rounded-r-md text-xs text-amber-950 font-mono leading-relaxed">
        <strong>Hotspots ≠ Fires:</strong> A thermal detection is a satellite pixel that was hot. One fire produces many; the numbers are from different tables and are not comparable or additive.
      </div>

      {/* Active Fires List */}
      <div className="space-y-4">
        <h2 className="text-lg font-display font-bold text-text flex items-center justify-between">
          <span>Active Monitored Incidents</span>
          <span className="text-xs font-mono text-text-muted font-normal">Newest-first by detection</span>
        </h2>

        <div className="grid grid-cols-1 gap-5">
          {FALLBACK_FIRES.map((fire) => {
            const latestRev = fire.revisions[0];
            return (
              <div key={fire.id} className="bg-white border border-border rounded-lg p-6 hover:border-fire/40 transition-all shadow-sm">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-amber-50 text-amber-800 border border-amber-200">
                        Seed
                      </span>
                      {latestRev?.isProvisional && (
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-orange-100 text-fire border border-orange-200" title="This area is an estimate for an active fire and will be revised">
                          Provisional Area
                        </span>
                      )}
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 text-slate-800 border border-slate-200">
                        {fire.country} • {fire.admin1}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-blue-50 text-brand border border-blue-200">
                        Agency: {fire.agency}
                      </span>
                    </div>
                    <h3 className="text-lg font-display font-bold text-text hover:text-fire">
                      <Link href={`/fire/${fire.id}`}>{fire.name}</Link>
                    </h3>
                  </div>

                  <div className="flex items-center space-x-4 text-right">
                    <div>
                      <span className="text-xs text-text-muted font-mono block">Severity Index</span>
                      <span className="text-lg font-bold font-mono text-fire num-tabular">
                        {fire.severityScore}<span className="text-xs font-normal text-text-faint">/100</span>
                      </span>
                    </div>
                    <Link
                      href={`/fire/${fire.id}`}
                      className="p-2 rounded-md bg-bg-subtle hover:bg-fire hover:text-white text-text-muted transition-colors"
                      title="View Burn Revision Series"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>

                {/* Published Units Strip */}
                <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs font-mono">
                  <div className="p-3 bg-bg-subtle rounded border border-border">
                    <span className="text-text-muted block text-[11px]">Agency Published Area:</span>
                    <strong className="text-text font-bold text-sm num-tabular">
                      {latestRev?.areaPublished.toLocaleString()} {latestRev?.areaUnit}
                    </strong>
                  </div>
                  <div className="p-3 bg-bg-subtle rounded border border-border">
                    <span className="text-text-muted block text-[11px]">Canonical Converted (Hectares):</span>
                    <strong className="text-brand font-bold text-sm num-tabular">
                      {latestRev?.areaHectares.toLocaleString()} ha
                    </strong>
                  </div>
                  <div className="p-3 bg-bg-subtle rounded border border-border">
                    <span className="text-text-muted block text-[11px]">Reported Containment:</span>
                    <strong className="text-emerald-700 font-bold text-sm num-tabular">
                      {fire.containmentPercent !== undefined ? `${fire.containmentPercent}%` : "Uncontained"}
                    </strong>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-border flex justify-between items-center text-[11px] font-mono text-text-faint">
                  <span>Ignition: {fire.ignitionAt?.slice(0, 10) ?? "Unknown"}</span>
                  <span>Cause: {fire.cause}</span>
                  <a href={latestRev?.documentUrl} target="_blank" rel="noreferrer" className="text-brand hover:underline inline-flex items-center gap-1">
                    source doc <ExternalLink className="w-3 h-3" />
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
