import { AXES_REGISTRY } from "@/lib/axes";

export function AxisTable() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-border shadow-xs">
          <span className="text-[10px] uppercase font-bold text-text-muted block mb-1">
            Assessed Territory Change (30d)
          </span>
          <div className="font-mono text-xl sm:text-2xl font-bold text-text tracking-tight">
            +142 <small className="text-xs font-normal">km² net (Russian advance)</small>
          </div>
          <p className="text-xs text-text-muted mt-1">
            Consolidated fields along Pokrovsk and Toretsk axes
          </p>
        </div>

        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-border shadow-xs">
          <span className="text-[10px] uppercase font-bold text-text-muted block mb-1">
            Confirmed Tactical Advances (7d)
          </span>
          <div className="font-mono text-xl sm:text-2xl font-bold text-v-confirmed tracking-tight">
            3
          </div>
          <p className="text-xs text-text-muted mt-1">
            Corroborated by independent geolocated footage &amp; ISW
          </p>
        </div>

        <div className="bg-white p-3.5 sm:p-4 rounded-xl border border-border shadow-xs">
          <span className="text-[10px] uppercase font-bold text-text-muted block mb-1">
            Claimed / Unconfirmed Advances (7d)
          </span>
          <div className="font-mono text-xl sm:text-2xl font-bold text-v-claimed tracking-tight">
            17
          </div>
          <p className="text-xs text-text-muted mt-1">
            Russian MoD / milblogger claims with no evidence observed
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3 sm:mb-4">
          <div>
            <h3 className="font-display font-bold text-sm sm:text-base text-text">
              Front-Line Direction &amp; Assault Tempo (ISW Nomenclature)
            </h3>
            <p className="text-xs text-text-muted">
              Distinguishing verified territorial changes from uncorroborated belligerent claims
            </p>
          </div>
          <span className="sm:hidden text-[10px] font-mono text-brand font-semibold">
            Swipe horizontally →
          </span>
        </div>

        <div className="overflow-x-auto -mx-4 px-4 sm:mx-0 sm:px-0 touch-pan-x">
          <table className="w-full text-left text-xs border-collapse min-w-[700px]">
            <thead>
              <tr className="border-b border-border-strong text-[10px] uppercase font-bold text-text-muted bg-bg-subtle/50">
                <th className="py-2.5 px-3">Direction</th>
                <th className="py-2.5 px-3">Objective (Assessed)</th>
                <th className="py-2.5 px-3">Recent Activity</th>
                <th className="py-2.5 px-3">Confirmed Changes</th>
                <th className="py-2.5 px-3">Claimed (Unconfirmed)</th>
                <th className="py-2.5 px-3 text-center">Tempo (7d)</th>
                <th className="py-2.5 px-3">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {AXES_REGISTRY.map((axis, i) => (
                <tr key={i} className="hover:bg-bg-subtle transition-colors">
                  <td className="py-3 px-3 font-bold text-text whitespace-nowrap">{axis.name_en}</td>
                  <td className="py-3 px-3 text-text-body max-w-[200px]">{axis.objective}</td>
                  <td className="py-3 px-3 text-text-body max-w-[240px]">{axis.recent_activity}</td>
                  <td className="py-3 px-3">
                    <span className="font-semibold text-v-confirmed">{axis.confirmed_changes}</span>
                  </td>
                  <td className="py-3 px-3">
                    <span className="text-text-muted italic">{axis.claimed_unconfirmed}</span>
                  </td>
                  <td className="py-3 px-3 text-center font-mono font-bold text-text">{axis.tempo_current}</td>
                  <td className="py-3 px-3 text-text-muted whitespace-nowrap">{axis.change_30d}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
