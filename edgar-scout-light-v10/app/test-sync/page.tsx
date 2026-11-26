"use client";
import React from 'react';

export default function TestSyncPage() {
  const [result, setResult] = React.useState<unknown>(null);
  const [loading, setLoading] = React.useState(false);

  const [filings, setFilings] = React.useState<unknown[]>([]);

  const runSync = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/cron/daily-filings');
      const data = await res.json();
      setResult(data);
      
      // Also fetch last 5 filings to verify
      const fRes = await fetch('/api/filings?limit=5');
      const fData = await fRes.json();
      setFilings(fData.data || []);
    } catch (e: unknown) {
      setResult({ error: e.message });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-10 bg-[#070a10] min-h-screen text-white font-mono">
      <h1 className="text-2xl mb-4">Sync Diagnostic Tool</h1>
      <button 
        onClick={runSync}
        className="px-4 py-2 bg-emerald-500 rounded text-black font-bold mb-8"
        disabled={loading}
      >
        {loading ? "Running..." : "RUN FULL SYNC NOW"}
      </button>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {result && (
          <div className="p-4 bg-[#111] border border-[#333] rounded">
            <h2 className="text-cyan-400 mb-2 font-bold uppercase text-xs tracking-widest">Sync Result:</h2>
            <pre className="whitespace-pre-wrap text-sm">
              {JSON.stringify(result, null, 2)}
            </pre>
            
            {result?.debug && (
              <div className="mt-4 border-t border-white/10 pt-4">
                <h3 className="text-yellow-400 mb-2 font-bold uppercase text-[10px] tracking-widest">Raw Feed Debug (First Entry):</h3>
                <pre className="whitespace-pre-wrap text-[10px] text-slate-400 bg-black p-2 rounded max-h-40 overflow-y-auto">
                  {JSON.stringify(result.debug, null, 2)}
                </pre>
              </div>
            )}
          </div>
        )}

        {filings.length > 0 && (
          <div className="p-4 bg-[#111] border border-[#333] rounded">
            <h2 className="text-pink-400 mb-2 font-bold uppercase text-xs tracking-widest">Last 5 in Database:</h2>
            <div className="space-y-2">
              {filings.map((f: unknown) => (
                <div key={f.id} className="text-xs p-2 bg-black/50 rounded border border-white/5">
                  <div className="flex justify-between">
                    <span className="text-emerald-400 font-bold">{f.formType}</span>
                    <span className="text-slate-500">{new Date(f.filedAt).toLocaleString()}</span>
                  </div>
                  <div className="text-slate-300 mt-1">{f.Issuer?.name}</div>
                  <div className="text-[10px] text-slate-500">{f.accessionNumber}</div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
