import React from 'react';
import { LayoutDashboard, Users, Flame, CalendarCheck, DollarSign, ShieldCheck, MailCheck, Award, ArrowUpRight, Sparkles } from 'lucide-react';
import { HOMEOWNER_SEGMENTS } from '../data/segments';

export default function DashboardView({ leads, onSelectLead, onOpenQuiz, setCurrentTab }) {
  const totalLeads = leads.length;
  const hotLeads = leads.filter(l => l.score >= 80);
  const consultsBooked = leads.filter(l => l.stage === 'Consult Booked');
  const totalPipelineValue = leads.reduce((acc, l) => acc + (l.estValue || 175000), 0);
  const ab1033Leads = leads.filter(l => l.ab1033Eligible);

  return (
    <div className="space-y-6">
      
      {/* Top Header & Launch Trigger */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">Executive Dashboard</h2>
          <p className="text-xs text-slate-500">ThinkubatorX Lead Engine & The ADU Store Operational Command</p>
        </div>

        <div className="flex items-center space-x-3">
          <button
            onClick={onOpenQuiz}
            className="bg-blueprint-500 hover:bg-blueprint-600 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center space-x-2 shadow-md transition-all active:scale-95"
          >
            <Sparkles className="w-4 h-4 text-amberbrand animate-spin" style={{ animationDuration: '4s' }} />
            <span>Launch Lot Feasibility Quiz</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        
        {/* Total Leads */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Total Captured Leads</span>
            <Users className="w-4 h-4 text-blueprint-500" />
          </div>
          <div className="mt-3">
            <span className="font-display font-bold text-3xl text-slate-900">{totalLeads}</span>
            <span className="text-[11px] text-garden font-semibold ml-2 flex items-center inline-flex">
              <ArrowUpRight className="w-3 h-3 mr-0.5" /> +12% this week
            </span>
          </div>
        </div>

        {/* Hot Leads (>=80) */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between border-l-4 border-l-amberbrand">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Hot Leads (Score ≥80)</span>
            <Flame className="w-4 h-4 text-amberbrand" />
          </div>
          <div className="mt-3">
            <span className="font-display font-bold text-3xl text-amberbrand">{hotLeads.length}</span>
            <span className="text-[11px] text-slate-500 block mt-0.5">High commercial intent</span>
          </div>
        </div>

        {/* Consultations Booked */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Consultations Booked</span>
            <CalendarCheck className="w-4 h-4 text-garden" />
          </div>
          <div className="mt-3">
            <span className="font-display font-bold text-3xl text-garden">{consultsBooked.length}</span>
            <span className="text-[11px] text-slate-500 block mt-0.5">Calendar slots filled</span>
          </div>
        </div>

        {/* Gross Pipeline Value */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
          <div className="flex items-center justify-between text-slate-500 text-xs font-semibold">
            <span>Gross Pipeline Value</span>
            <DollarSign className="w-4 h-4 text-blueprint-500" />
          </div>
          <div className="mt-3">
            <span className="font-display font-bold text-2xl text-slate-900">${(totalPipelineValue / 1000).toFixed(0)}k</span>
            <span className="text-[11px] text-garden font-semibold block mt-0.5">50% Net Profit Share Channel</span>
          </div>
        </div>

      </div>

      {/* Middle Section: Hot Leads Table & System Compliance Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Hot Leads Attention Table (2 cols) */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden lg:col-span-2">
          <div className="p-4 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-amberbrand" />
              <h3 className="font-display font-bold text-base text-slate-900">Priority Hot Leads (Score ≥80)</h3>
            </div>
            <button 
              onClick={() => setCurrentTab('leads')}
              className="text-xs font-semibold text-blueprint-500 hover:text-blueprint-600"
            >
              View All Leads →
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-100 text-slate-600 font-semibold border-b border-slate-200">
                <tr>
                  <th className="p-3">Lead Name</th>
                  <th className="p-3">Location / Jurisdiction</th>
                  <th className="p-3">Segment</th>
                  <th className="p-3">Score</th>
                  <th className="p-3">Consent State</th>
                  <th className="p-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {hotLeads.map((lead) => (
                  <tr 
                    key={lead.id} 
                    onClick={() => onSelectLead(lead)}
                    className="hover:bg-slate-50 cursor-pointer transition-colors"
                  >
                    <td className="p-3 font-bold text-slate-900">
                      <div>{lead.name}</div>
                      <div className="text-[10px] text-slate-400 font-normal">{lead.source}</div>
                    </td>
                    <td className="p-3 text-slate-700">
                      <div>{lead.city}</div>
                      {lead.ab1033Eligible && (
                        <span className="text-[9px] bg-garden/10 text-garden font-bold px-1.5 py-0.5 rounded">AB 1033 CONDO</span>
                      )}
                    </td>
                    <td className="p-3">
                      <span className="font-mono bg-slate-100 px-2 py-0.5 rounded font-bold text-slate-700">
                        {lead.segment}
                      </span>
                    </td>
                    <td className="p-3">
                      <span className="font-display font-bold text-amberbrand text-sm">{lead.score}</span>
                    </td>
                    <td className="p-3">
                      <span className={`text-[10px] px-2 py-0.5 rounded font-bold ${
                        lead.consent?.phoneOptIn ? 'bg-garden/10 text-garden' : 'bg-amber-100 text-amber-800'
                      }`}>
                        {lead.consent?.phoneOptIn ? 'Call + Email OK' : 'Email Only'}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectLead(lead);
                        }}
                        className="text-xs font-bold text-blueprint-500 hover:text-blueprint-600 bg-blueprint-50 px-2.5 py-1 rounded"
                      >
                        Inspect
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* System Compliance & Cron Status Panel (1 col) */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
          <div className="flex items-center space-x-2 border-b border-slate-100 pb-3">
            <ShieldCheck className="w-5 h-5 text-garden" />
            <h3 className="font-display font-bold text-base text-slate-900">Compliance & Automation</h3>
          </div>

          {/* Compliance Status Chips */}
          <div className="space-y-2.5 text-xs">
            <div className="p-3 bg-garden/10 rounded-xl border border-garden/20 flex items-center justify-between">
              <div>
                <span className="font-bold text-garden-800 block">CAN-SPAM Engine</span>
                <span className="text-[11px] text-slate-500">Resend Domain Auth Active (SPF/DKIM)</span>
              </div>
              <span className="bg-garden text-white text-[10px] font-bold px-2 py-0.5 rounded">PASSED</span>
            </div>

            <div className="p-3 bg-blueprint-50 rounded-xl border border-blueprint-100 flex items-center justify-between">
              <div>
                <span className="font-bold text-blueprint-800 block">TCPA Consent Gate</span>
                <span className="text-[11px] text-slate-500">Phone/SMS actions code-gated</span>
              </div>
              <span className="bg-blueprint-500 text-white text-[10px] font-bold px-2 py-0.5 rounded">ACTIVE</span>
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 flex items-center justify-between">
              <div>
                <span className="font-bold text-amber-900 block">AB 1033 Truth Check</span>
                <span className="text-[11px] text-slate-500">San Jose / Santa Monica Opt-In Verified</span>
              </div>
              <span className="bg-amberbrand text-white text-[10px] font-bold px-2 py-0.5 rounded">VERIFIED</span>
            </div>
          </div>

          {/* Next Daily Cron Run */}
          <div className="pt-2 border-t border-slate-100 space-y-2 text-xs">
            <div className="flex items-center justify-between text-slate-500">
              <span className="flex items-center space-x-1.5">
                <MailCheck className="w-4 h-4 text-slate-400" />
                <span>Daily Cron Schedule:</span>
              </span>
              <span className="font-bold text-slate-800">14:00 UTC (7:00 AM PT)</span>
            </div>

            <button
              onClick={() => setCurrentTab('nurture')}
              className="w-full py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold rounded-lg text-xs transition-colors"
            >
              Preview Daily Nurture & Ops Digest →
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
