import { FALLBACK_SEASON_STATS } from "@/lib/fallback-data";

export default function SeasonPage() {
  return (
    <div className="space-y-6">
      <div className="bg-bg-subtle border border-border rounded-lg p-5">
        <h1 className="text-xl font-display font-bold text-text">Seasonal Wildfire Aggregates & 10-Year Baselines</h1>
        <p className="text-xs text-text-muted mt-1 font-mono">
          Like-for-like comparison: Shown as a share of the ten-year average only where the same agency computes both on the same basis.
        </p>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-xs font-mono">
            <thead>
              <tr className="bg-bg-subtle text-left text-text-muted">
                <th className="px-4 py-3">Jurisdiction</th>
                <th className="px-4 py-3">Season Year</th>
                <th className="px-4 py-3">Total Fires Count</th>
                <th className="px-4 py-3">Burned (Acres)</th>
                <th className="px-4 py-3">Burned (Hectares)</th>
                <th className="px-4 py-3">% of 10-Yr Average</th>
                <th className="px-4 py-3">Agency Source & Notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              {FALLBACK_SEASON_STATS.map((stat, idx) => (
                <tr key={idx} className="hover:bg-bg-subtle/50">
                  <td className="px-4 py-3 font-bold text-text">{stat.jurisdiction}</td>
                  <td className="px-4 py-3 text-text-muted">{stat.seasonYear}</td>
                  <td className="px-4 py-3 num-tabular">{stat.firesCount.toLocaleString()}</td>
                  <td className="px-4 py-3 font-semibold num-tabular">{stat.areaAcres.toLocaleString()} ac</td>
                  <td className="px-4 py-3 font-bold text-brand num-tabular">{stat.areaHectares.toLocaleString()} ha</td>
                  <td className="px-4 py-3">
                    {stat.pctOf10yrAvg ? (
                      <span className="px-2 py-0.5 rounded font-bold bg-amber-50 text-amber-900 border border-amber-200">
                        {stat.pctOf10yrAvg}% of 10-yr avg
                      </span>
                    ) : (
                      <span className="text-text-faint">no comparable baseline</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-text-muted max-w-xs truncate" title={stat.notes}>
                    <strong className="text-text block">{stat.sourceName}</strong>
                    {stat.notes}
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
