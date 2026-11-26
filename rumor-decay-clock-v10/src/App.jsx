import React, { useState } from 'react';
import { EVENT_CLUSTERS } from './data/rumorDecayData';
import { useLiveSync } from './hooks/useLiveSync';
import { Clock, AlertTriangle, CheckCircle2, XCircle, ArrowRight, ExternalLink, RefreshCw, Sliders, ShieldCheck, Info, MessageSquare } from 'lucide-react';

export default function App() {
  const [selectedClusterId, setSelectedClusterId] = useState('CLUSTER-RYAZAN-26');
  const [clusters, setClusters] = useState(EVENT_CLUSTERS);
  const [mobileTab, setMobileTab] = useState('forensic'); // 'clusters' | 'forensic'

  // Live Auto-Sync Hook (every 60s + on-mount + visibility change)
  const { lastSync, isSyncing, secondsAgo, performSync } = useLiveSync(60000);

  const activeCluster = clusters.find(c => c.id === selectedClusterId) || clusters[0];

  // Manual Override Handler as mandated by Directive 4 Rule
  const handleToggleStatus = (stepIndex) => {
    const updatedClusters = clusters.map(c => {
      if (c.id !== activeCluster.id) return c;
      const updatedEvolution = c.claimsEvolution.map(ev => {
        if (ev.step === stepIndex) {
          const nextStatus = ev.status === 'CONTRADICTED' ? 'CORROBORATED' :
                             ev.status === 'CORROBORATED' ? 'REFINED' :
                             ev.status === 'REFINED' ? 'RETRACTED' : 'CONTRADICTED';
          return { ...ev, status: nextStatus, manualOverride: true };
        }
        return ev;
      });
      return { ...c, claimsEvolution: updatedEvolution };
    });
    setClusters(updatedClusters);
  };

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-mono selection:bg-orange-500/20 overflow-x-hidden">
      
      {/* Integrity Rule Notice Banner */}
      <div className="bg-orange-950/40 border-b border-orange-500/30 px-3 md:px-4 py-2 text-[11px] md:text-xs text-orange-300 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-orange-400 shrink-0" />
          <span className="leading-tight">
            <strong className="font-semibold uppercase tracking-wider text-orange-200">Forensic Rule:</strong> Every claim contrast explicitly cites two source articles. Automated classifications include human manual override controls.
          </span>
        </div>
        <span className="hidden sm:inline-block bg-orange-500/20 border border-orange-500/40 px-2 py-0.5 rounded text-[10px] font-bold text-orange-300 shrink-0">
          EVENT CLUSTER FORENSICS
        </span>
      </div>

      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 md:py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-orange-500/10 border border-orange-500/40 flex items-center justify-center text-orange-400 shrink-0">
            <Clock className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-lg font-bold tracking-tight text-white uppercase">RUMOR DECAY CLOCK</h1>
              <span className="text-[9px] md:text-[10px] px-1.5 py-0.5 rounded bg-orange-950 border border-orange-600 text-orange-400 font-bold uppercase">
                LIVE
              </span>
            </div>
            <p className="text-[11px] md:text-xs text-slate-400 hidden sm:block">
              Desaturating Claim Timelines • Dual-Article Contradictions • Retraction Tracking
            </p>
          </div>
        </div>

        {/* Live Refresh Status Bar */}
        <div className="flex items-center gap-2 md:gap-4 ml-auto">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-[#161b22] px-2.5 py-1 rounded border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-orange-400 animate-pulse"></span>
            <span className="hidden sm:inline">Synced:</span>
            <span className="text-orange-400 font-semibold">{secondsAgo}s ago</span>
          </div>

          <button
            onClick={performSync}
            disabled={isSyncing}
            className="min-h-[40px] px-3 py-1.5 bg-[#161b22] hover:bg-[#21262d] active:scale-95 border border-orange-500/40 hover:border-orange-400 rounded text-xs font-semibold text-orange-300 flex items-center gap-1.5 transition-all shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-orange-400 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex border-b border-slate-800 bg-[#0d1117] p-1.5 gap-1 text-xs">
        <button
          onClick={() => setMobileTab('forensic')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'forensic' ? 'bg-orange-500/20 text-orange-300 border border-orange-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Forensic Timeline
        </button>
        <button
          onClick={() => setMobileTab('clusters')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'clusters' ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Decaying Clusters ({clusters.length})
        </button>
      </div>

      {/* Main Grid */}
      <main className="flex-1 p-3 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        
        {/* Left Column: Currently Decaying Clusters */}
        <div className={`lg:col-span-4 space-y-3 md:space-y-4 ${mobileTab !== 'clusters' ? 'hidden lg:block' : ''}`}>
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            <span>Decaying Clusters ({clusters.length})</span>
            <span>Decay Meter</span>
          </div>

          <div className="space-y-3">
            {clusters.map(cluster => {
              const isSelected = selectedClusterId === cluster.id;
              return (
                <div
                  key={cluster.id}
                  onClick={() => { setSelectedClusterId(cluster.id); setMobileTab('forensic'); }}
                  className={`cursor-pointer rounded-lg border p-3.5 md:p-4 transition-all text-xs ${
                    isSelected 
                      ? 'bg-[#1c2128] border-orange-500 shadow-md' 
                      : 'bg-[#161b22] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="font-bold text-slate-100">{cluster.title}</span>
                    <span className="px-2 py-0.5 rounded bg-red-950/80 border border-red-800 text-red-300 font-bold text-[10px]">
                      {cluster.decayPercentage}% DECAYED
                    </span>
                  </div>

                  <span className="text-[10px] text-slate-500 block mb-2">{cluster.topic} • {cluster.firstReported}</span>
                  
                  {/* Visual Decay Bar */}
                  <div className="w-full h-2 rounded bg-slate-900 overflow-hidden mb-2 border border-slate-800">
                    <div 
                      className="h-full bg-gradient-to-r from-red-500 via-amber-500 to-slate-500 transition-all"
                      style={{ 
                        width: `${cluster.decayPercentage}%`,
                        filter: `grayscale(${cluster.decayPercentage}%)`
                      }}
                    />
                  </div>

                  <p className="text-slate-400 text-[11px] line-clamp-2 italic">
                    "{cluster.initialClaim}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Deep Forensic Timeline & Claim Comparison */}
        <div className={`lg:col-span-8 space-y-4 md:space-y-6 flex flex-col ${mobileTab === 'clusters' ? 'hidden lg:block' : ''}`}>
          
          {/* Active Cluster Decay Card */}
          <div className="bg-[#0d1117] border border-slate-800 rounded-lg p-4 md:p-5 shadow-xl">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-white">
                    {activeCluster.title}
                  </h2>
                  <span className="px-2 py-0.5 rounded bg-orange-950 border border-orange-600 text-orange-300 text-[10px] font-bold uppercase">
                    {activeCluster.status}
                  </span>
                </div>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  Initial wire: <strong className="text-slate-200">{activeCluster.initialSource.name}</strong> ({activeCluster.initialSource.date})
                </p>
              </div>

              {/* Decay Indicator */}
              <div className="text-right">
                <span className="text-[10px] text-slate-500 uppercase block">Timeline Color State</span>
                <span className="text-sm md:text-base font-bold text-slate-300 font-mono">
                  {activeCluster.decayPercentage}% Desaturated
                </span>
              </div>
            </div>

            {/* Dynamic Desaturating Timeline Bar Banner */}
            <div 
              className="p-3.5 md:p-4 rounded-lg border border-slate-800 mb-5 transition-all"
              style={{
                backgroundColor: '#161b22',
                filter: `grayscale(${activeCluster.decayPercentage * 0.9}%)`
              }}
            >
              <div className="flex items-center justify-between text-[11px] font-bold mb-2">
                <span className="text-red-400 uppercase tracking-wider">Initial High-Color Claim</span>
                <span className="text-slate-400 uppercase tracking-wider">Accumulated Decay</span>
              </div>
              <div className="w-full h-3 rounded bg-slate-950 overflow-hidden border border-slate-800">
                <div 
                  className="h-full bg-gradient-to-r from-red-600 via-orange-500 to-slate-500"
                  style={{ width: `${activeCluster.decayPercentage}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-[10px] text-slate-400 mt-2">
                <span>0% Contradiction (Full Color)</span>
                <span>100% Retracted (Monochrome Slate)</span>
              </div>
            </div>

            {/* Claim-by-Claim Forensic Stream */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center justify-between border-b border-slate-800 pb-2">
                <span>Chronological Claim Evolution & Article Citations</span>
                <span className="text-[10px] text-slate-500 hidden sm:inline">Tap Status to Override</span>
              </div>

              {activeCluster.claimsEvolution.map((ev) => {
                const isContradicted = ev.status === 'CONTRADICTED';
                const isRetracted = ev.status === 'RETRACTED';
                const isRefined = ev.status === 'REFINED';
                return (
                  <div 
                    key={ev.step} 
                    className="bg-[#161b22] border border-slate-800 rounded-lg p-3.5 text-xs space-y-2 hover:border-slate-700 transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1">
                      <div className="flex items-center gap-2">
                        <span className="text-slate-500 font-bold">STEP 0{ev.step} [{ev.time}]</span>
                        <button
                          onClick={() => handleToggleStatus(ev.step)}
                          title="Click to manually override classification"
                          className={`min-h-[32px] px-2 py-0.5 rounded text-[10px] font-bold uppercase transition-all flex items-center gap-1 ${
                            isRetracted ? 'bg-red-950 text-red-300 border border-red-700' :
                            isContradicted ? 'bg-orange-950 text-orange-300 border border-orange-700' :
                            isRefined ? 'bg-cyan-950 text-cyan-300 border border-cyan-700' :
                            'bg-emerald-950 text-emerald-300 border border-emerald-700'
                          }`}
                        >
                          {ev.status}
                          {ev.manualOverride && <span className="text-[9px] text-amber-400"> (OVERRIDE)</span>}
                        </button>
                      </div>
                      <span className="text-[10px] text-slate-500">{ev.desaturationLevel}</span>
                    </div>

                    <p className="text-slate-200 text-xs font-semibold leading-relaxed">
                      "{ev.claimText}"
                    </p>

                    {/* Dual Article Comparison Strip */}
                    {ev.sourceB && (
                      <div className="mt-2.5 p-2.5 bg-[#0d1117] border border-slate-800/80 rounded text-[11px] space-y-1.5">
                        <div className="text-[10px] uppercase font-bold text-amber-400">
                          Forensic Contrast: Source A vs Source B
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[10px]">
                          <div>
                            <span className="text-slate-500 block">Baseline Claim Source:</span>
                            <a href={ev.sourceUrlA} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1 min-h-[32px]">
                              {ev.sourceA} <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </div>
                          <div>
                            <span className="text-slate-500 block">Contradicting / Refining Source:</span>
                            <a href={ev.sourceUrlB} target="_blank" rel="noreferrer" className="text-cyan-400 hover:underline flex items-center gap-1 min-h-[32px]">
                              {ev.sourceB} <ExternalLink className="w-2.5 h-2.5" />
                            </a>
                          </div>
                        </div>
                        <div className="text-[10px] text-slate-400 pt-1 border-t border-slate-800">
                          Delta Diagnosis: <strong className="text-slate-200">{ev.deltaType}</strong>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 text-center text-[11px] md:text-xs text-slate-500">
        RUMOR DECAY CLOCK — Real-time on-mount sync & periodic refresh. Dual-article provenance citations for every claim shift.
      </footer>
    </div>
  );
}
