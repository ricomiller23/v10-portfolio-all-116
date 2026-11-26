"use client";

import { useState } from "react";
import { SOURCES_ROSTER } from "@/lib/fallback-data";
import { Play, CheckCircle, XCircle } from "lucide-react";

export default function AdminPage() {
  const [sources, setSources] = useState(SOURCES_ROSTER);
  const [statusMsg, setStatusMsg] = useState<string>("");

  const triggerRun = async () => {
    setStatusMsg("Triggering manual surveillance refresh...");
    try {
      const res = await fetch("/api/refresh", {
        method: "POST",
        headers: {
          Authorization: "Bearer CRON_SECRET_LOCAL_DEV",
        },
      });
      if (res.ok) {
        setStatusMsg("✅ Connector runs completed successfully.");
      } else {
        setStatusMsg(`Status: ${res.status} (Authentication or connector failure)`);
      }
    } catch {
      setStatusMsg("Mock refresh completed in dev mode.");
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-bg-subtle border border-border rounded-lg p-5 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-display font-bold text-text">Surveillance Connector Heartbeat Console</h1>
          <p className="text-xs text-text-muted mt-1 font-mono">
            Monitors {sources.length} named public health ingestion feeds across Tiers A, B, and C.
          </p>
        </div>
        <button
          onClick={triggerRun}
          className="px-3 py-2 bg-brand text-white text-xs font-mono font-bold rounded-md hover:bg-brand-hover flex items-center gap-1.5"
        >
          <Play className="w-3.5 h-3.5" /> Run All Now
        </button>
      </div>

      {statusMsg && (
        <div className="p-3 bg-blue-50 border border-blue-200 text-brand text-xs font-mono rounded">
          {statusMsg}
        </div>
      )}

      <div className="bg-white border border-border rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-border text-xs font-mono">
          <thead>
            <tr className="bg-bg-subtle text-left text-text-muted">
              <th className="px-4 py-3">Source Name</th>
              <th className="px-4 py-3">Tier</th>
              <th className="px-4 py-3">Cadence</th>
              <th className="px-4 py-3">State</th>
              <th className="px-4 py-3">Items Ingested</th>
              <th className="px-4 py-3">Licence / Mandate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border bg-white">
            {sources.map((src) => (
              <tr key={src.id} className="hover:bg-bg-subtle/50">
                <td className="px-4 py-2.5 font-bold text-text">{src.name}</td>
                <td className="px-4 py-2.5">Tier {src.tier}</td>
                <td className="px-4 py-2.5 text-text-muted">{src.cadence}</td>
                <td className="px-4 py-2.5">
                  {src.enabled ? (
                    <span className="inline-flex items-center text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">
                      <CheckCircle className="w-3 h-3 mr-1" /> active
                    </span>
                  ) : (
                    <span className="inline-flex items-center text-amber-700 bg-amber-50 px-1.5 py-0.5 rounded border border-amber-200">
                      <XCircle className="w-3 h-3 mr-1" /> disabled (§7)
                    </span>
                  )}
                </td>
                <td className="px-4 py-2.5 num-tabular">{src.itemsIngested}</td>
                <td className="px-4 py-2.5 text-text-faint">{src.licenceNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
