import React, { useState } from 'react';
import { Kanban, Flame, Award, ChevronRight, ChevronLeft, DollarSign } from 'lucide-react';

export default function PipelineView({ leads, onSelectLead, onUpdateLeadStage }) {
  const [pipelineType, setPipelineType] = useState('homeowner'); // 'homeowner' | 'partner'

  const homeownerStages = ['New', 'Contacted', 'Consult Booked', 'In Design', 'Won'];
  const partnerStages = ['Applied', 'Vetting', 'Terms Sent', 'Active', 'Inactive'];

  const activeStages = pipelineType === 'homeowner' ? homeownerStages : partnerStages;

  const filteredLeads = leads.filter(l => l.type === pipelineType);

  const getStageTotal = (stageName) => {
    return filteredLeads
      .filter(l => l.stage === stageName)
      .reduce((sum, l) => sum + (l.estValue || 175000), 0);
  };

  const moveStage = (leadId, currentStage, direction) => {
    const currentIndex = activeStages.indexOf(currentStage);
    const newIndex = direction === 'next' ? currentIndex + 1 : currentIndex - 1;
    if (newIndex >= 0 && newIndex < activeStages.length) {
      onUpdateLeadStage(leadId, activeStages[newIndex]);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header & Switcher */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="font-display font-bold text-2xl text-slate-900 tracking-tight">Pipeline Kanban</h2>
          <p className="text-xs text-slate-500">Track deal progress across Homeowner sales & Partner networks.</p>
        </div>

        {/* Pipeline Toggle */}
        <div className="bg-slate-200/80 p-1 rounded-xl flex space-x-1 text-xs font-bold">
          <button
            onClick={() => setPipelineType('homeowner')}
            className={`px-4 py-2 rounded-lg transition-all ${
              pipelineType === 'homeowner'
                ? 'bg-pine-900 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Homeowner ADU Sales Pipeline
          </button>
          <button
            onClick={() => setPipelineType('partner')}
            className={`px-4 py-2 rounded-lg transition-all ${
              pipelineType === 'partner'
                ? 'bg-pine-900 text-white shadow-md'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Partner / Contractor Pipeline
          </button>
        </div>
      </div>

      {/* Kanban Board Columns */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 overflow-x-auto pb-4">
        {activeStages.map((stage) => {
          const stageLeads = filteredLeads.filter(l => l.stage === stage);
          const totalVal = getStageTotal(stage);

          return (
            <div key={stage} className="bg-slate-100/80 rounded-2xl p-3.5 flex flex-col min-w-[240px] border border-slate-200">
              
              {/* Column Header */}
              <div className="pb-3 mb-3 border-b border-slate-200 flex items-center justify-between">
                <div>
                  <h3 className="font-display font-bold text-sm text-slate-900">{stage}</h3>
                  <p className="text-[11px] text-slate-500 font-mono">${(totalVal / 1000).toFixed(0)}k volume</p>
                </div>
                <span className="bg-white text-slate-700 text-xs px-2 py-0.5 rounded-full font-bold shadow-xs">
                  {stageLeads.length}
                </span>
              </div>

              {/* Cards Container */}
              <div className="space-y-3 flex-1 overflow-y-auto max-h-[600px] pr-1">
                {stageLeads.length > 0 ? (
                  stageLeads.map((lead) => {
                    const isHot = lead.score >= 80;

                    return (
                      <div
                        key={lead.id}
                        onClick={() => onSelectLead(lead)}
                        className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs hover:shadow-md cursor-pointer transition-all hover:-translate-y-0.5 space-y-2 group"
                      >
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="font-mono text-[10px] bg-amberbrand/10 text-amberbrand px-1.5 py-0.5 rounded font-bold">
                              {lead.segment}
                            </span>
                            <h4 className="font-bold text-xs text-slate-900 mt-1">{lead.name}</h4>
                          </div>

                          <span className={`font-display font-bold text-xs ${isHot ? 'text-amberbrand' : 'text-slate-600'}`}>
                            {lead.score}
                          </span>
                        </div>

                        <div className="text-[11px] text-slate-500 flex justify-between items-center">
                          <span>{lead.city}</span>
                          <span className="font-bold text-slate-700">${(lead.estValue / 1000).toFixed(0)}k</span>
                        </div>

                        {lead.ab1033Eligible && (
                          <div className="text-[9px] bg-garden/10 text-garden font-bold px-1.5 py-0.5 rounded inline-flex items-center space-x-0.5">
                            <Award className="w-2.5 h-2.5" />
                            <span>AB 1033 CONDO</span>
                          </div>
                        )}

                        {/* Quick Stage Move Buttons */}
                        <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[10px] text-slate-400 group-hover:text-slate-600">
                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              moveStage(lead.id, stage, 'prev');
                            }}
                            className="hover:text-blueprint-600 p-0.5 rounded hover:bg-slate-100"
                            title="Move back"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>

                          <span className="text-[10px] font-semibold text-blueprint-600">Inspect Lead</span>

                          <button
                            onClick={(e) => {
                              e.stopPropagation();
                              moveStage(lead.id, stage, 'next');
                            }}
                            className="hover:text-blueprint-600 p-0.5 rounded hover:bg-slate-100"
                            title="Advance stage"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>

                      </div>
                    );
                  })
                ) : (
                  <div className="p-6 text-center text-xs text-slate-400 border border-dashed border-slate-300 rounded-xl bg-white/50">
                    No deals in {stage}
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
