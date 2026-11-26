import Link from "next/link";
import { dealroomStore } from "../../lib/db/store";
import { 
  Users, 
  DollarSign, 
  FolderArchive, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  ArrowRight,
  Send,
  Eye,
  Settings,
  Plus
} from "lucide-react";

export const dynamic = "force-dynamic";

export default function AdminDashboardPage() {
  const stats = dealroomStore.getAdminStats();
  const openTerms = dealroomStore.getOpenTerms();
  const contacts = dealroomStore.getContacts();
  const stages = dealroomStore.getRawState().stages;

  const fmtCurrency = (n: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D2D2D7]/80 pb-5">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-amber-600 mb-1 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse" />
            MANAGEMENT CONSOLE
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1D1D1F] tracking-tight">
            Admin CRM & Deal Room Hub
          </h1>
          <p className="text-xs text-[#6E6E73] mt-1">
            Real-time pipeline tracking, investment ledger, document versioning, and diligence telemetry.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin/contacts"
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#1D1D1F] text-white hover:bg-slate-800 transition-all shadow-xs flex items-center gap-1.5"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Contact
          </Link>
          <Link
            href="/admin/packages"
            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#0071E3] text-white hover:bg-[#0071E3]/90 transition-all shadow-xs flex items-center gap-1.5"
          >
            <Send className="w-3.5 h-3.5" />
            Send Package
          </Link>
        </div>
      </div>

      {/* Top 4 KPI Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
        {/* Metric 1 */}
        <div className="bg-white p-5 rounded-xl border border-[#D2D2D7]/70 shadow-xs space-y-1">
          <div className="text-[#6E6E73] font-bold uppercase text-[10px] flex items-center justify-between">
            <span>Committed Capital</span>
            <DollarSign className="w-4 h-4 text-[#0071E3]" />
          </div>
          <div className="text-2xl font-black text-[#1D1D1F] mono-nums">
            {fmtCurrency(stats.raise.committed)}
          </div>
          <div className="text-[11px] text-[#6E6E73]">
            {stats.raise.pctCommitted}% of {fmtCurrency(stats.raise.target)} target
          </div>
        </div>

        {/* Metric 2 */}
        <div className="bg-white p-5 rounded-xl border border-[#D2D2D7]/70 shadow-xs space-y-1">
          <div className="text-[#6E6E73] font-bold uppercase text-[10px] flex items-center justify-between">
            <span>Cleared & Funded</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600 mono-nums">
            {fmtCurrency(stats.raise.funded)}
          </div>
          <div className="text-[11px] text-[#6E6E73]">
            Cleared escrow accounts
          </div>
        </div>

        {/* Metric 3 */}
        <div className="bg-white p-5 rounded-xl border border-[#D2D2D7]/70 shadow-xs space-y-1">
          <div className="text-[#6E6E73] font-bold uppercase text-[10px] flex items-center justify-between">
            <span>CRM Pipeline Contacts</span>
            <Users className="w-4 h-4 text-blue-600" />
          </div>
          <div className="text-2xl font-black text-[#1D1D1F] mono-nums">
            {stats.contactsCount}
          </div>
          <div className="text-[11px] text-[#6E6E73]">
            Across {stats.raise.investorCount} committed investors
          </div>
        </div>

        {/* Metric 4 */}
        <div className={`p-5 rounded-xl border shadow-xs space-y-1 ${
          openTerms.length > 0
            ? "border-amber-300 bg-amber-50/40 text-amber-900"
            : "border-emerald-300 bg-emerald-50/40 text-emerald-900"
        }`}>
          <div className="font-bold uppercase text-[10px] flex items-center justify-between">
            <span>{openTerms.length > 0 ? "Open Terms Flagged" : "Open Terms Resolved"}</span>
            {openTerms.length > 0 ? (
              <ShieldAlert className="w-4 h-4 text-amber-600" />
            ) : (
              <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            )}
          </div>
          <div className={`text-2xl font-black mono-nums ${
            openTerms.length > 0 ? "text-amber-900" : "text-emerald-900"
          }`}>
            {openTerms.length}
          </div>
          <div className={`text-[11px] ${
            openTerms.length > 0 ? "text-amber-700" : "text-emerald-700"
          }`}>
            {openTerms.length > 0 ? "Awaiting executive confirmation" : "All terms ratified & aligned"}
          </div>
        </div>
      </div>

      {/* Admin Module Navigation Cards */}
      <div>
        <h2 className="text-xs uppercase font-bold text-[#6E6E73] tracking-wider mb-3">
          Admin Management Modules
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <Link
            href="/admin/pipeline"
            className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0071E3] transition-colors shadow-xs"
          >
            <div className="font-bold text-[#1D1D1F]">Pipeline Kanban &rarr;</div>
            <div className="text-[#6E6E73] text-[11px] mt-0.5">Drag-and-drop stages</div>
          </Link>
          <Link
            href="/admin/investments"
            className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0071E3] transition-colors shadow-xs"
          >
            <div className="font-bold text-[#1D1D1F]">Investments Ledger &rarr;</div>
            <div className="text-[#6E6E73] text-[11px] mt-0.5">Record wires & terms</div>
          </Link>
          <Link
            href="/admin/facts"
            className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0071E3] transition-colors shadow-xs"
          >
            <div className="font-bold text-[#1D1D1F]">Source of Truth Editor &rarr;</div>
            <div className="text-[#6E6E73] text-[11px] mt-0.5">Edit live facts & terms</div>
          </Link>
          <Link
            href="/admin/packages"
            className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0071E3] transition-colors shadow-xs"
          >
            <div className="font-bold text-[#1D1D1F]">Tracked Packages &rarr;</div>
            <div className="text-[#6E6E73] text-[11px] mt-0.5">Generate links & logs</div>
          </Link>
        </div>
      </div>

      {/* Pipeline Funnel Distribution */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-base font-bold text-[#1D1D1F]">
              Pipeline Funnel Distribution
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Active contact distribution across deal stages.
            </p>
          </div>
          <Link href="/admin/pipeline" className="text-xs font-bold text-[#0071E3] hover:underline">
            View Full Kanban Board &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5 text-xs text-center">
          {stages.slice(0, 10).map((stage) => {
            const count = stats.stageCounts[stage.label] || 0;
            return (
              <div key={stage.key} className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-[10px] text-[#6E6E73] uppercase font-bold truncate">{stage.label}</div>
                <div className="text-lg font-black text-[#1D1D1F] mono-nums mt-0.5">{count}</div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Activity & Telemetry Feed */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
        {/* Activities */}
        <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-[#1D1D1F]">Recent CRM Activities</h2>
            <Link href="/admin/activity" className="text-[11px] font-bold text-[#0071E3] hover:underline">
              All Logs &rarr;
            </Link>
          </div>
          <div className="divide-y divide-slate-100">
            {stats.recentActivities.slice(0, 5).map((act: any) => (
              <div key={act.id} className="py-2.5 space-y-0.5">
                <div className="font-semibold text-[#1D1D1F]">{act.summary}</div>
                <div className="text-[10px] text-[#6E6E73] flex items-center gap-1.5">
                  <span className="capitalize">{act.type.replace("_", " ")}</span>
                  <span>&bull;</span>
                  <span>{new Date(act.occurredAt).toLocaleDateString()}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Diligence Access Telemetry */}
        <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-[#1D1D1F]">Access Events & Telemetry</h2>
            <span className="text-[10px] text-emerald-600 font-bold uppercase flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" /> Live Log
            </span>
          </div>
          <div className="divide-y divide-slate-100">
            {stats.recentAccess.slice(0, 5).map((evt: any) => (
              <div key={evt.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-[#1D1D1F] flex items-center gap-1.5">
                    <span className="uppercase text-[9px] px-1.5 py-0.2 rounded bg-slate-100 text-slate-700 font-bold">
                      {evt.event}
                    </span>
                    <span>{evt.target}</span>
                  </div>
                  <div className="text-[10px] text-slate-400 mt-0.5 mono-nums">
                    IP Hash: {evt.ipHash?.slice(0, 10)}...
                  </div>
                </div>
                <div className="text-right text-[10px] text-[#6E6E73]">
                  {new Date(evt.createdAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
