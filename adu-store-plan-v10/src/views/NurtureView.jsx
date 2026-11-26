import React, { useState } from 'react';
import { MailCheck, Play, ShieldCheck, CheckCircle2, AlertCircle, Clock, FileText, Send, Sparkles } from 'lucide-react';
import { HOMEOWNER_SEGMENTS } from '../data/segments';

export default function NurtureView({ leads }) {
  const [cronRunning, setCronRunning] = useState(false);
  const [cronLogs, setCronLogs] = useState(null);

  const handleTriggerCron = () => {
    setCronRunning(true);
    setTimeout(() => {
      setCronRunning(false);
      setCronLogs({
        timestamp: new Date().toISOString(),
        totalPulled: leads.length,
        scrubbedSuppression: 0,
        emailOnlySkippedPhone: leads.filter(l => !l.consent?.phoneOptIn).length,
        emailsSent: leads.filter(l => l.consent?.emailOptIn).length,
        opsDigestDelivered: true
      });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">Daily Nurture & Cron Automation Center</h2>
          <p className="text-xs text-slate-500">Automated 7:00 AM PT email sequences & CAN-SPAM / TCPA compliance scrubs.</p>
        </div>

        <button
          onClick={handleTriggerCron}
          disabled={cronRunning}
          className="bg-garden hover:bg-garden/90 text-white font-bold text-xs py-2.5 px-4 rounded-xl flex items-center space-x-2 shadow-md transition-all active:scale-95 disabled:opacity-50"
        >
          {cronRunning ? (
            <Sparkles className="w-4 h-4 animate-spin" />
          ) : (
            <Play className="w-4 h-4 fill-white" />
          )}
          <span>{cronRunning ? 'Executing Daily Cron Scrub...' : 'Simulate 7:00 AM PT Cron Job'}</span>
        </button>
      </div>

      {/* Cron Log Result */}
      {cronLogs && (
        <div className="bg-pine-900 text-white p-5 rounded-2xl shadow-lg border border-pine-800 space-y-3">
          <div className="flex items-center justify-between border-b border-pine-800 pb-2">
            <span className="text-xs font-bold text-garden flex items-center space-x-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Cron Execution Complete (14:00 UTC / 7:00 AM PT)</span>
            </span>
            <span className="font-mono text-[11px] text-pine-100">{new Date(cronLogs.timestamp).toLocaleTimeString()}</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="bg-pine-800/80 p-3 rounded-lg border border-pine-700">
              <span className="text-pine-100 block">Total Due Enrolled:</span>
              <span className="font-display font-bold text-xl text-white">{cronLogs.totalPulled} Leads</span>
            </div>

            <div className="bg-pine-800/80 p-3 rounded-lg border border-pine-700">
              <span className="text-pine-100 block">Emails Sent (Resend):</span>
              <span className="font-display font-bold text-xl text-garden">{cronLogs.emailsSent} Emails</span>
            </div>

            <div className="bg-pine-800/80 p-3 rounded-lg border border-pine-700">
              <span className="text-pine-100 block">Phone Step Skipped (No Consent):</span>
              <span className="font-display font-bold text-xl text-amberbrand">{cronLogs.emailOnlySkippedPhone} Leads</span>
            </div>

            <div className="bg-pine-800/80 p-3 rounded-lg border border-pine-700">
              <span className="text-pine-100 block">Owner Ops Digest:</span>
              <span className="font-bold text-xs text-white bg-garden/30 text-garden px-2 py-1 rounded inline-block mt-1">Delivered to info@TheADUStore.com</span>
            </div>
          </div>
        </div>
      )}

      {/* Compliance Scrub Rules Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* CAN-SPAM Scrub Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-garden" />
            <span>CAN-SPAM Engine Rules</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-600">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-garden shrink-0 mt-0.5" />
              <span>Valid physical postal address appended to footer</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-garden shrink-0 mt-0.5" />
              <span>Native Resend one-click unsubscribe links</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-garden shrink-0 mt-0.5" />
              <span>Bounces & complaints auto-added to suppression table</span>
            </li>
          </ul>
        </div>

        {/* TCPA Phone Consent Scrub Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-blueprint-500" />
            <span>TCPA Consent Scrub</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-600">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-blueprint-500 shrink-0 mt-0.5" />
              <span>Phone calls & SMS steps gate on `phoneOptIn`</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-blueprint-500 shrink-0 mt-0.5" />
              <span>Email-only leads skip dialer/SMS steps automatically</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-blueprint-500 shrink-0 mt-0.5" />
              <span>Zero autodialer blasts without explicit opt-in text</span>
            </li>
          </ul>
        </div>

        {/* AB 1033 Truth Check Card */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <div className="flex items-center space-x-2 text-slate-900 font-bold text-sm">
            <ShieldCheck className="w-5 h-5 text-amberbrand" />
            <span>Jurisdiction Truth Enforcement</span>
          </div>
          <ul className="space-y-2 text-xs text-slate-600">
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-amberbrand shrink-0 mt-0.5" />
              <span>Condo sale claims only assert in opted-in cities</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-amberbrand shrink-0 mt-0.5" />
              <span>San Jose, Santa Monica, SD County verified</span>
            </li>
            <li className="flex items-start space-x-2">
              <CheckCircle2 className="w-4 h-4 text-amberbrand shrink-0 mt-0.5" />
              <span>Zero fixed % property value increase guarantees</span>
            </li>
          </ul>
        </div>

      </div>

      {/* Segment Sequence Preview */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 space-y-4">
        <h3 className="font-display font-bold text-base text-slate-900 border-b border-slate-100 pb-3">
          Active Segment Nurture Sequence Playbooks
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(HOMEOWNER_SEGMENTS).slice(0, 4).map(([key, seg]) => (
            <div key={key} className="p-4 bg-paper rounded-xl border border-slate-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs bg-amberbrand/10 text-amberbrand px-2 py-0.5 rounded font-bold">
                  Segment {key}
                </span>
                <span className="text-[11px] text-slate-500 font-semibold">{seg.name}</span>
              </div>
              <h4 className="text-xs font-bold text-slate-900">{seg.primaryHook}</h4>
              <p className="text-[11px] text-slate-500">Channel: {seg.channel} · Target CPA: {seg.targetCpa}</p>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
