import { ARCHIVE_MONTHLY_GRID } from "@/lib/fallback-data";

export default function ArchivePage() {
  return (
    <div className="space-y-6">
      <div className="bg-bg-subtle border border-border rounded-lg p-5">
        <h1 className="text-xl font-display font-bold text-text">24-Month Surveillance Archive</h1>
        <p className="text-xs text-text-muted mt-1 font-mono">
          Archived values are frozen as of the month shown and are never revised. Reverse-chronological backfill across all enabled public-health monitors.
        </p>
      </div>

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-xs font-mono">
            <thead>
              <tr className="bg-bg-subtle text-left text-text-muted">
                <th className="px-4 py-3">Month Key</th>
                <th className="px-4 py-3">Active Events</th>
                <th className="px-4 py-3">New Events Recorded</th>
                <th className="px-4 py-3">Cumulative Confirmed Cases</th>
                <th className="px-4 py-3">Reporting Authorities Count</th>
                <th className="px-4 py-3">Integrity State</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              {ARCHIVE_MONTHLY_GRID.map((row) => (
                <tr key={row.monthKey} className="hover:bg-bg-subtle/50">
                  <td className="px-4 py-2.5 font-bold text-text">{row.monthKey}</td>
                  <td className="px-4 py-2.5 text-text-muted num-tabular">{row.activeEvents}</td>
                  <td className="px-4 py-2.5 text-text-muted num-tabular">{row.newEvents}</td>
                  <td className="px-4 py-2.5 font-semibold text-text num-tabular">{row.confirmedCasesTotal.toLocaleString()}</td>
                  <td className="px-4 py-2.5 text-text-muted num-tabular">{row.reportingSourcesCount} authorities</td>
                  <td className="px-4 py-2.5">
                    <span className="px-1.5 py-0.5 rounded text-[10px] bg-slate-100 text-slate-700 border border-slate-200">
                      FROZEN
                    </span>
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
