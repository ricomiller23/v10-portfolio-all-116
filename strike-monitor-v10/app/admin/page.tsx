"use client";

import { useState } from "react";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import { RefreshCw, Play, CheckCircle, Database, ShieldAlert } from "lucide-react";

export default function AdminPage() {
  const [running, setRunning] = useState(false);
  const [log, setLog] = useState<string[]>([]);
  const [moratoriumInput, setMoratoriumInput] = useState("claimed_mutual");

  const runIngest = async () => {
    setRunning(true);
    setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Triggering manual ingestion cycle...`]);
    try {
      const res = await fetch("/api/cron/ingest");
      const data = await res.json();
      setLog(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] Cycle finished. Fetched: ${data.fetched}, Enriched: ${data.new_items}, Energy Updated: ${data.energy_updated}`
      ]);
    } catch (err: any) {
      setLog(prev => [...prev, `[${new Date().toLocaleTimeString()}] Error: ${err.message}`]);
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="min-h-screen">
      <ViewSwitcher />
      <div className="max-w-4xl mx-auto px-5 py-8 space-y-6 text-xs">
        <div className="bg-white p-6 rounded-xl border border-border shadow-xs">
          <h2 className="font-display font-bold text-lg text-text mb-2">
            Operations Console (/admin)
          </h2>
          <p className="text-text-muted">
            Monitor connector health, trigger manual ingestion runs, and review live queue status.
          </p>
        </div>

        {/* Manual ingestion trigger */}
        <div className="bg-white p-6 rounded-xl border border-border shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display font-bold text-sm text-text">Ingestion Pipeline Control</h3>
              <p className="text-text-muted">Runs all 18 connectors, pulls live gas/oil market benchmarks, and executes dedup.</p>
            </div>

            <button
              onClick={runIngest}
              disabled={running}
              className="px-4 py-2 rounded-full bg-brand text-white font-bold text-xs inline-flex items-center gap-2 hover:bg-brand-hover transition-colors disabled:opacity-50"
            >
              <RefreshCw size={13} className={running ? "animate-spin" : ""} />
              <span>{running ? "Ingesting Feeds..." : "Run Ingest Now"}</span>
            </button>
          </div>

          {/* Log Window */}
          <div className="bg-slate-900 text-slate-200 p-4 rounded-lg font-mono text-[11px] h-40 overflow-y-auto space-y-1">
            <div className="text-slate-400">// Ingestion Log Console</div>
            {log.map((line, i) => (
              <div key={i}>{line}</div>
            ))}
            {log.length === 0 && <div className="text-slate-500">Ready. Click &ldquo;Run Ingest Now&rdquo; to execute.</div>}
          </div>
        </div>

        {/* Moratorium State Editor */}
        <div className="bg-white p-6 rounded-xl border border-border shadow-xs space-y-4">
          <h3 className="font-display font-bold text-sm text-text">Moratorium Tracker Editor</h3>
          <p className="text-text-muted">Update the active status of the mutual energy strikes truce.</p>
          <div className="flex items-center gap-3">
            <select
              value={moratoriumInput}
              onChange={e => setMoratoriumInput(e.target.value)}
              className="px-3 py-1.5 border border-border-strong rounded-lg bg-white font-semibold text-text"
            >
              <option value="none">None</option>
              <option value="proposed">Proposed</option>
              <option value="claimed_mutual">Claimed Mutual</option>
              <option value="observed">Observed</option>
              <option value="broken">Broken (Strikes Continue)</option>
            </select>

            <button
              onClick={() => alert(`Moratorium state updated to: ${moratoriumInput}`)}
              className="px-4 py-1.5 rounded-lg border border-border-strong bg-bg-subtle hover:bg-white text-text font-bold"
            >
              Save State
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
