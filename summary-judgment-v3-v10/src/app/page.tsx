"use client";

import { Activity, AlertTriangle, CheckCircle, ChevronRight, FileText, Settings, ShieldAlert, Cpu } from "lucide-react";
import { useState } from "react";

const AGENTS = [
  { id: "asset", name: "Asset Discovery Agent", status: "online", task: "Scanning Old National Bank accounts for MSH deposits.", uptime: "99.9%", icon: <Cpu className="w-5 h-5 text-emerald-400" /> },
  { id: "lien", name: "Lien Filing Agent", status: "waiting", task: "Awaiting approval for Tennessee jurisdiction cross-filing.", uptime: "Idle", icon: <FileText className="w-5 h-5 text-amber-400" /> },
  { id: "comm", name: "Communication Agent", status: "online", task: "Monitoring responses from Debtor Examination Subpoena (05-2024-CA-050807).", uptime: "Active", icon: <Activity className="w-5 h-5 text-emerald-400" /> }
];

const INITIAL_ESCALATIONS = [
  { id: 1, agent: "Lien Filing Agent", type: "approval", time: "14 mins ago", message: "Drafted Notice of Filing Foreign Judgment for Tennessee (Hamilton County). Requesting permission to file via E-Portal.", severity: "high" },
  { id: 2, agent: "Asset Discovery Agent", type: "approval", time: "2 hrs ago", message: "Found potential real estate transfer to a trust in Colorado. Approve $150 skip trace fee to verify?", severity: "medium" },
  { id: 3, agent: "Communication Agent", type: "redirect", time: "5 hrs ago", message: "Shawon McClung's counsel requested a 14-day extension on the Debtor Exam. How should I respond?", severity: "moderate" }
];

export default function SummaryJudgmentDashboard() {
  const [escalations, setEscalations] = useState(INITIAL_ESCALATIONS);

  const handleApprove = (id: number) => setEscalations(prev => prev.filter(e => e.id !== id));

  return (
    <div className="min-h-screen p-6 md:p-12 lg:max-w-7xl mx-auto">
      {/* Header */}
      <header className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-white/5">
        <div>
          <h1 className="text-3xl font-bold text-gray-100 flex items-center gap-3 font-[family-name:var(--font-display)]">
            <ShieldAlert className="w-8 h-8 text-[#C7A252]" />
            Summary Judgment Enforcement V3
          </h1>
          <p className="text-gray-400 mt-2 font-[family-name:var(--font-sans)]">Escalation Hub & Agent Telemetry for Good Dogg vs. MSH</p>
        </div>
        <div className="flex gap-4 mt-6 md:mt-0">
          <div className="text-right">
            <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Total Judgment</div>
            <div className="text-xl font-bold text-gray-200 font-[family-name:var(--font-mono)]">$2,378,443.28</div>
          </div>
          <div className="w-px bg-white/10" />
          <div className="text-right">
            <div className="text-xs text-gray-500 uppercase tracking-widest mb-1">Interest Accrued</div>
            <div className="text-xl font-bold text-[#C7A252] font-[family-name:var(--font-mono)]">+$38,512.44</div>
          </div>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

        {/* Main Column */}
        <div className="lg:col-span-2 space-y-8">

          {/* Active Escalations */}
          <section className="bg-[#151d29] border border-white/5 rounded-2xl overflow-hidden shadow-2xl relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-red-500 to-[#C7A252]"></div>
            <div className="p-6 border-b border-white/5 flex items-center justify-between">
              <h2 className="text-lg font-bold text-red-400 flex items-center gap-2 font-[family-name:var(--font-display)]">
                <AlertTriangle className="w-5 h-5" />
                Active Escalations
              </h2>
              <span className="px-3 py-1 bg-red-500/10 text-red-400 text-xs font-bold uppercase tracking-widest rounded animate-pulse border border-red-500/20">
                Executive Decision Req
              </span>
            </div>

            <div className="p-6 space-y-4">
              {escalations.length === 0 ? (
                <div className="text-center py-12 text-gray-500 font-[family-name:var(--font-mono)] text-sm">
                  [ QUEUE EMPTY — NO IRREDUCIBLE BOUNDARIES REACHED ]
                </div>
              ) : (
                escalations.map((esc) => (
                  <div key={esc.id} className="bg-[#0a0e14] border border-white/5 p-5 rounded-xl">
                    <div className="flex justify-between items-center mb-3">
                      <span className="font-[family-name:var(--font-mono)] text-xs text-[#a88b43]">[{esc.agent}]</span>
                      <span className="font-[family-name:var(--font-mono)] text-xs text-gray-500">{esc.time}</span>
                    </div>
                    <p className="text-gray-300 text-sm leading-relaxed mb-4">{esc.message}</p>
                    <div className="flex gap-3">
                      <button onClick={() => handleApprove(esc.id)} className="px-4 py-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded inline-flex items-center gap-2 text-xs font-bold tracking-wide transition-colors">
                        <CheckCircle className="w-4 h-4" /> APPROVE
                      </button>
                      <button onClick={() => handleApprove(esc.id)} className="px-4 py-2 bg-amber-500/10 hover:bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded inline-flex items-center gap-2 text-xs font-bold tracking-wide transition-colors">
                        REDIRECT / DENY
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>

          {/* Agent Telemetry */}
          <section className="bg-[#151d29] border border-white/5 rounded-2xl overflow-hidden shadow-2xl">
            <div className="p-6 border-b border-white/5">
              <h2 className="text-lg font-bold text-gray-200 flex items-center gap-2 font-[family-name:var(--font-display)]">
                <Settings className="w-5 h-5 text-gray-400" />
                Agent Operational Status
              </h2>
            </div>
            <div className="p-6 space-y-3">
              {AGENTS.map((agent) => (
                <div key={agent.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-[#0a0e14] border border-white/5 rounded-xl gap-4">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-white/5 rounded-lg border border-white/5">
                      {agent.icon}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-200 mb-1">{agent.name}</div>
                      <div className="text-xs text-gray-500">{agent.task}</div>
                    </div>
                  </div>
                  <div className="text-left sm:text-right">
                    <div className="flex items-center sm:justify-end gap-2 mb-1">
                      <span className={`w-2 h-2 rounded-full ${agent.status === 'online' ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.6)]' : 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.6)]'}`}></span>
                      <span className={`text-[0.65rem] font-bold tracking-widest uppercase ${agent.status === 'online' ? 'text-emerald-400' : 'text-amber-400'}`}>
                        {agent.status}
                      </span>
                    </div>
                    <div className="text-[0.65rem] text-gray-600 font-[family-name:var(--font-mono)] uppercase">Uptime: {agent.uptime}</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Side Column */}
        <div className="space-y-8">

          {/* Jurisdiction Progress */}
          <section className="bg-[#151d29] border border-white/5 rounded-2xl shadow-2xl overflow-hidden">
            <div className="p-6 border-b border-white/5">
              <h2 className="text-lg font-bold text-gray-200 font-[family-name:var(--font-display)]">Jurisdictional Progress</h2>
            </div>
            <div className="p-6 space-y-5">
              {[
                { state: "Florida (Brevard)", pct: 85, color: "from-[#C7A252] to-[#d4b76c]" },
                { state: "Tennessee", pct: 40, color: "from-blue-500 to-blue-400" },
                { state: "Indiana", pct: 15, color: "from-purple-500 to-purple-400" },
                { state: "Colorado", pct: 5, color: "from-emerald-500 to-emerald-400" }
              ].map((j) => (
                <div key={j.state}>
                  <div className="flex justify-between text-xs font-semibold text-gray-300 mb-2">
                    <span>{j.state}</span>
                    <span className="text-gray-500">{j.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-black/50 rounded-full overflow-hidden">
                    <div className={`h-full bg-gradient-to-r ${j.color}`} style={{ width: `${j.pct}%` }}></div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Core Metrics */}
          <section className="grid grid-cols-2 gap-4">
            <div className="bg-[#151d29] border border-white/5 p-5 rounded-2xl text-center shadow-lg">
              <div className="text-2xl font-bold text-[#C7A252] font-[family-name:var(--font-mono)] mb-1">32</div>
              <div className="text-[0.65rem] uppercase tracking-widest text-gray-500">Filings Automated</div>
            </div>
            <div className="bg-[#151d29] border border-white/5 p-5 rounded-2xl text-center shadow-lg">
              <div className="text-2xl font-bold text-gray-200 font-[family-name:var(--font-mono)] mb-1">118</div>
              <div className="text-[0.65rem] uppercase tracking-widest text-gray-500">Days Active</div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}
