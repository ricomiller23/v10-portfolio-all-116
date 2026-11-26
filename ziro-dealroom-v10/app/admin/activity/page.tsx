import Link from "next/link";
import { dealroomStore } from "@/lib/db/store";
import { 
  Clock, 
  ArrowLeft, 
  Activity, 
  Send, 
  DollarSign, 
  Eye, 
  CheckCircle2 
} from "lucide-react";

export const dynamic = "force-dynamic";

export default function AdminActivityLogPage() {
  const raw = dealroomStore.getRawState();
  const activities = raw.activities;
  const accessEvents = raw.accessEvents;

  return (
    <div className="space-y-6 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D2D2D7]/80 pb-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            IMMUTABLE AUDIT TRAIL
          </div>
          <h1 className="text-2xl font-black text-[#1D1D1F] tracking-tight">
            Global Activity & Telemetry Log
          </h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Every CRM modification, package dispatch, and viewer access event recorded chronologically.
          </p>
        </div>

        <Link
          href="/admin"
          className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
        </Link>
      </div>

      {/* Activities Feed */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2 border-b border-slate-100 pb-3">
          <Activity className="w-4 h-4 text-[#0071E3]" />
          CRM Activities ({activities.length})
        </h2>

        <div className="divide-y divide-slate-100 text-xs">
          {activities.map((act) => (
            <div key={act.id} className="py-3 flex items-start gap-3">
              <span className="w-2 h-2 rounded-full bg-[#0071E3] mt-1.5 shrink-0" />
              <div className="flex-1">
                <div className="font-semibold text-[#1D1D1F]">{act.summary}</div>
                <div className="text-[10px] text-[#6E6E73] flex items-center gap-2 mt-0.5">
                  <span className="capitalize font-mono text-slate-500">{act.type}</span>
                  <span>&bull;</span>
                  <span>{new Date(act.occurredAt).toLocaleString()}</span>
                  <span>&bull;</span>
                  <span>By: {act.userId}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Access Events Feed */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2 border-b border-slate-100 pb-3">
          <Eye className="w-4 h-4 text-purple-600" />
          Access Events & Visitor Telemetry ({accessEvents.length})
        </h2>

        <div className="divide-y divide-slate-100 text-xs">
          {accessEvents.map((evt) => (
            <div key={evt.id} className="py-2.5 flex items-center justify-between">
              <div>
                <div className="font-semibold text-[#1D1D1F] flex items-center gap-2">
                  <span className="text-[9px] uppercase font-bold px-1.5 py-0.2 rounded bg-purple-50 text-purple-700 border border-purple-200">
                    {evt.event}
                  </span>
                  <span>{evt.target}</span>
                </div>
                <div className="text-[10px] text-slate-400 font-mono mt-0.5">
                  IP Hash: {evt.ipHash}
                </div>
              </div>
              <div className="text-right text-[10px] text-[#6E6E73]">
                {new Date(evt.createdAt).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
