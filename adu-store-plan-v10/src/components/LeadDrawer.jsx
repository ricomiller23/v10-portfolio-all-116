import React from 'react';
import { X, Phone, Mail, MessageSquare, Award, Clock, ShieldCheck, AlertTriangle, Sparkles, Building, UserCheck, Calendar } from 'lucide-react';
import { HOMEOWNER_SEGMENTS, PARTNER_SEGMENTS } from '../data/segments';

export default function LeadDrawer({ lead, onClose, onUpdateLeadStage, onAddActivity }) {
  if (!lead) return null;

  const segmentObj = HOMEOWNER_SEGMENTS[lead.segment] || PARTNER_SEGMENTS[lead.segment] || {
    name: lead.segment,
    primaryHook: 'Standard Modular ADU Pitch'
  };

  const hasPhoneConsent = lead.consent?.phoneOptIn;
  const hasEmailConsent = lead.consent?.emailOptIn;

  const handleLogCall = () => {
    if (!hasPhoneConsent) return;
    const summary = prompt('Enter quick call notes:', 'Outbound call: Discussed site setbacks & scheduled follow-up');
    if (summary) {
      onAddActivity(lead.id, {
        id: `act-${Date.now()}`,
        kind: 'call',
        summary: summary,
        createdAt: new Date().toISOString()
      });
    }
  };

  const handleStageChange = (newStage) => {
    onUpdateLeadStage(lead.id, newStage);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex justify-end">
      <div className="w-full max-w-2xl bg-white h-full shadow-2xl flex flex-col justify-between overflow-y-auto border-l border-slate-200">
        
        {/* Header */}
        <div className="bg-pine-900 text-white p-6 sticky top-0 z-10 border-b border-pine-800">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="font-mono text-xs bg-amberbrand/20 text-amberbrand px-2 py-0.5 rounded font-bold">
                  {lead.segment}
                </span>
                <span className="text-xs text-pine-100 font-medium">Score: {lead.score}/100</span>
                {lead.ab1033Eligible && (
                  <span className="bg-garden/20 text-garden text-[10px] px-2 py-0.5 rounded font-bold flex items-center space-x-1">
                    <Award className="w-3 h-3" />
                    <span>AB 1033 CONDO ELIGIBLE</span>
                  </span>
                )}
              </div>
              <h2 className="font-display font-bold text-2xl tracking-tight text-white">{lead.name}</h2>
              <p className="text-xs text-pine-100">{lead.city}, {lead.county} County · {lead.source}</p>
            </div>
            
            <button 
              onClick={onClose}
              className="text-pine-100 hover:text-white p-1 rounded-lg transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Consent State Chip Banner */}
          <div className="mt-4 pt-3 border-t border-pine-800 flex items-center justify-between text-xs">
            <div className="flex items-center space-x-2">
              <ShieldCheck className="w-4 h-4 text-garden" />
              <span className="text-pine-100">Consent State:</span>
              <span className={`px-2 py-0.5 rounded font-bold ${
                hasPhoneConsent ? 'bg-garden text-white' : 'bg-amberbrand text-white'
              }`}>
                {hasPhoneConsent ? 'Call + Email + SMS OK' : 'Email Only (No Call/SMS)'}
              </span>
            </div>
            <span className="text-[11px] text-pine-100/70 font-mono">
              IP: {lead.consent?.consentIp || '127.0.0.1'}
            </span>
          </div>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 flex-1 bg-paper">

          {/* Pipeline Stage Controls */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700">Pipeline Stage:</span>
              <span className="text-xs font-bold text-blueprint-600">{lead.stage}</span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {['New', 'Contacted', 'Consult Booked', 'In Design', 'Won'].map((st) => (
                <button
                  key={st}
                  onClick={() => handleStageChange(st)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    lead.stage === st
                      ? 'bg-blueprint-500 text-white shadow-sm'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Action Buttons — TCPA Consent Gated */}
          <div className="grid grid-cols-3 gap-3">
            {/* Call Button */}
            <button
              onClick={handleLogCall}
              disabled={!hasPhoneConsent}
              className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center justify-center space-y-1 transition-all ${
                hasPhoneConsent
                  ? 'bg-garden text-white border-garden hover:bg-garden/90 shadow-sm active:scale-95'
                  : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
              }`}
              title={!hasPhoneConsent ? 'TCPA Constraint: Phone call blocked without phone consent' : 'Log Phone Call'}
            >
              <Phone className="w-4 h-4" />
              <span>{hasPhoneConsent ? 'Log Call' : 'Call Disabled'}</span>
            </button>

            {/* Email Button */}
            <button
              onClick={() => alert(`Opening mailto for ${lead.email}`)}
              disabled={!hasEmailConsent}
              className="p-3 rounded-xl bg-blueprint-500 hover:bg-blueprint-600 text-white font-bold text-xs flex flex-col items-center justify-center space-y-1 shadow-sm active:scale-95"
            >
              <Mail className="w-4 h-4" />
              <span>Send Email</span>
            </button>

            {/* SMS Button */}
            <button
              disabled={!hasPhoneConsent}
              className={`p-3 rounded-xl border font-bold text-xs flex flex-col items-center justify-center space-y-1 transition-all ${
                hasPhoneConsent
                  ? 'bg-amberbrand text-white border-amberbrand hover:bg-amberbrand/90 shadow-sm active:scale-95'
                  : 'bg-slate-100 text-slate-400 border-slate-200 cursor-not-allowed'
              }`}
              title={!hasPhoneConsent ? 'TCPA Constraint: SMS blocked without explicit consent' : 'Send SMS'}
            >
              <MessageSquare className="w-4 h-4" />
              <span>{hasPhoneConsent ? 'Send SMS' : 'SMS Disabled'}</span>
            </button>
          </div>

          {!hasPhoneConsent && (
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex items-start space-x-2 text-xs text-amber-800">
              <AlertTriangle className="w-4 h-4 text-amberbrand shrink-0 mt-0.5" />
              <span>
                <strong className="font-bold">TCPA Compliance Enforced:</strong> Phone & SMS outreach is disabled because lead submitted under email-only consent.
              </span>
            </div>
          )}

          {/* Recommended Copy Hooks & Segment Playbook */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-2">
            <div className="flex items-center space-x-2 text-xs font-bold text-slate-900">
              <Sparkles className="w-4 h-4 text-amberbrand" />
              <span>Recommended Copy Hook ({lead.segment})</span>
            </div>
            <p className="text-xs text-slate-700 font-medium bg-slate-50 p-2.5 rounded-lg border border-slate-100">
              "{segmentObj.primaryHook || segmentObj.hook || 'Highlight modular speed and California AB 976 rental regulations.'}"
            </p>
          </div>

          {/* Details & Lot Specs */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Property & Lead Context</h4>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div>
                <span className="text-slate-500 block">Lot Size:</span>
                <span className="font-bold text-slate-800">{lead.lotSizeSqft ? `${lead.lotSizeSqft.toLocaleString()} sq ft` : 'N/A'}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Est. Deal Value:</span>
                <span className="font-bold text-garden">${(lead.estValue || 175000).toLocaleString()}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Lead Source:</span>
                <span className="font-medium text-slate-800">{lead.source}</span>
              </div>
              <div>
                <span className="text-slate-500 block">Consent Date:</span>
                <span className="font-medium text-slate-800">{new Date(lead.consent?.consentAt || lead.createdAt).toLocaleDateString()}</span>
              </div>
            </div>

            {lead.notes && (
              <div className="pt-2 border-t border-slate-100 text-xs">
                <span className="text-slate-500 block mb-1">Notes:</span>
                <p className="text-slate-700 bg-amber-50/50 p-2.5 rounded border border-amber-100">{lead.notes}</p>
              </div>
            )}
          </div>

          {/* Activity Timeline */}
          <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center justify-between">
              <span>Activity Timeline</span>
              <span className="text-[11px] text-slate-500 font-normal">{lead.activities?.length || 0} Events</span>
            </h4>

            <div className="space-y-3 relative before:absolute before:inset-0 before:left-3 before:w-0.5 before:bg-slate-200">
              {lead.activities && lead.activities.length > 0 ? (
                lead.activities.map((act) => (
                  <div key={act.id} className="relative flex items-start space-x-3 text-xs pl-6">
                    <div className="absolute left-1.5 top-1.5 w-3 h-3 rounded-full bg-blueprint-500 ring-4 ring-white" />
                    <div className="flex-1 bg-slate-50 p-2.5 rounded-lg border border-slate-200">
                      <div className="flex justify-between font-bold text-slate-800 mb-0.5">
                        <span className="capitalize">{act.kind.replace('_', ' ')}</span>
                        <span className="text-[10px] text-slate-400 font-normal">
                          {new Date(act.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className="text-slate-600 text-[11px]">{act.summary}</p>
                    </div>
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 italic pl-6">No activity logged yet.</p>
              )}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-800 text-white rounded-lg text-xs font-bold hover:bg-slate-900"
          >
            Close Drawer
          </button>
        </div>

      </div>
    </div>
  );
}
