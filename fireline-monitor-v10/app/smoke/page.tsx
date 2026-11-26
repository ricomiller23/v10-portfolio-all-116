import { FALLBACK_AIR_QUALITY } from "@/lib/fallback-data";

export default function SmokePage() {
  return (
    <div className="space-y-6">
      <div className="bg-bg-subtle border border-border rounded-lg p-5">
        <h1 className="text-xl font-display font-bold text-text">Smoke Plume & Air Quality Telemetry</h1>
        <p className="text-xs text-text-muted mt-1 font-mono">
          Air-quality scales: US EPA AQI, EU EAQI, and raw PM2.5 concentrations are different scales with different breakpoints. Scale name is displayed on every reading.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {FALLBACK_AIR_QUALITY.map((reading) => (
          <div key={reading.id} className="bg-white border border-border rounded-lg p-5 space-y-3">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="px-2 py-0.5 rounded bg-blue-50 text-brand border border-blue-200 uppercase font-bold">
                Scale: {reading.scale}
              </span>
              <span className="text-text-muted">{reading.pollutant}</span>
            </div>

            <div>
              <div className="text-2xl font-bold font-mono text-text num-tabular">
                {reading.value} <span className="text-xs font-normal text-text-muted">({reading.scale})</span>
              </div>
              <p className="text-xs font-semibold text-amber-700 mt-0.5">{reading.category}</p>
            </div>

            <div className="pt-3 border-t border-border text-[11px] font-mono text-text-faint space-y-0.5">
              <div>Station: {reading.stationName}</div>
              <div>Network: {reading.sourceId.toUpperCase()}</div>
              <div>Observed: {reading.observedAt.slice(0, 16).replace("T", " ")} UTC</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
