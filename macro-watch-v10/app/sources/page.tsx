import React from 'react';
import SOURCES from '@/config/sources.json';
import { Database, ExternalLink, ShieldCheck, CheckCircle2, AlertTriangle } from 'lucide-react';

export const revalidate = 300;

export default function SourcesPage() {
  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="bg-[#F6F8FB] border border-[#E4E9F0] p-4 rounded-xl shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <Database className="w-5 h-5 text-[#0E63C4]" />
          <h1 className="font-extrabold text-lg text-[#0B1220] tracking-tight">
            Authoritative Sources Roster & Analytical Bias Notes
          </h1>
        </div>
        <p className="text-xs text-[#5B6779]">
          14 verified statistical agencies, central banks, multilateral bodies, and secondary wire confirmation connectors.
          Official statistical agencies are the definitive source of record for all data prints.
        </p>
      </div>

      {/* Trust Mandate Box */}
      <div className="bg-[#F0FDF4] border border-[#BBF0CC] p-4 rounded-xl text-xs text-[#067647]">
        <div className="flex items-center gap-2 font-bold mb-1">
          <ShieldCheck className="w-4 h-4 text-[#0BA360]" />
          <span>Source Hierarchy & Provenance Policy</span>
        </div>
        <p className="leading-relaxed">
          An official statistical agency (e.g. BLS, BEA, Eurostat) or central bank is the <strong>source of record</strong>.
          News wire outlets provide contextual speed and corroboration, but may never overwrite official agency prints.
          All sources are evaluated with published cadence, verified endpoint URLs, and documented analytical biases.
        </p>
      </div>

      {/* Sources Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {SOURCES.map((s) => {
          return (
            <div
              key={s.id}
              className="bg-[#FFFFFF] border border-[#E4E9F0] hover:border-[#CBD5E1] p-4 rounded-xl shadow-xs transition"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="bg-[#0E63C4] text-white text-[10px] font-bold px-1.5 py-0.2 rounded">
                      Tier {s.tier}
                    </span>
                    <span className="font-mono text-[10px] bg-[#F6F8FB] border border-[#E4E9F0] px-1.5 py-0.2 rounded text-[#5B6779]">
                      {s.type.toUpperCase()}
                    </span>
                    <span className="text-[10px] text-[#067647] font-semibold flex items-center gap-1">
                      <CheckCircle2 className="w-3 h-3" /> Healthy
                    </span>
                  </div>
                  <h3 className="font-bold text-sm text-[#0B1220] mt-1.5">{s.name}</h3>
                </div>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#0E63C4] hover:underline text-xs flex items-center gap-1 shrink-0 font-semibold"
                >
                  Visit Portal <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="text-xs text-[#5B6779] space-y-1.5 pt-2 border-t border-[#E4E9F0]">
                <div>
                  <span className="text-[#8494A8] text-[10px] block">REPORTING CADENCE:</span>
                  <span className="text-[#24303F] font-semibold">{s.cadence}</span>
                </div>
                <div>
                  <span className="text-[#8494A8] text-[10px] block">KNOWN BIAS / METHODOLOGICAL CHARACTERISTICS:</span>
                  <span className="text-[#8A6100] bg-[#FFFBEB] p-2 rounded border border-[#FCE8A5] block mt-0.5 text-[11px] leading-relaxed">
                    {s.bias_note}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
