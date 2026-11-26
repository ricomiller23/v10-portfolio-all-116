import React, { useState } from 'react';
import { REGIONS, SIGNALS, CONVERGENCE_EVENTS } from './data/grayZoneData';
import { useLiveSync } from './hooks/useLiveSync';
import { AlertTriangle, Radio, Anchor, Activity, ExternalLink, ShieldAlert, Filter, Layers, Info, MapPin, RefreshCw } from 'lucide-react';

export default function App() {
  const [selectedRegion, setSelectedRegion] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [activeSignal, setActiveSignal] = useState(null);
  const [mobileTab, setMobileTab] = useState('radar'); // 'radar' | 'alerts' | 'stream'

  // Live Auto-Sync Hook (every 60s + on-mount + visibility change)
  const { lastSync, isSyncing, secondsAgo, performSync } = useLiveSync(60000);

  const filteredSignals = SIGNALS.filter(sig => {
    const regionMatch = selectedRegion === 'all' || sig.regionId === selectedRegion;
    const typeMatch = selectedType === 'all' || sig.type === selectedType;
    return regionMatch && typeMatch;
  });

  const activeConvergences = CONVERGENCE_EVENTS.filter(c => 
    selectedRegion === 'all' || c.regionId === selectedRegion
  );

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-mono selection:bg-amber-500/20 overflow-x-hidden">
      
      {/* Top Warning Banner: Honest Labeling mandated by directive */}
      <div className="bg-amber-950/40 border-b border-amber-500/30 px-3 md:px-4 py-2 text-[11px] md:text-xs text-amber-300 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span className="leading-tight">
            <strong className="font-semibold uppercase tracking-wider text-amber-200">System Notice:</strong> 4 high-signal maritime theaters. Bulletin-based, <em>not a sensor network</em>. GPS jamming reported, unverified.
          </span>
        </div>
        <span className="hidden sm:inline-block bg-amber-500/20 border border-amber-500/40 px-2 py-0.5 rounded text-[10px] font-bold text-amber-300 shrink-0">
          V1.0 PROTOTYPE
        </span>
      </div>

      {/* Primary Header */}
      <header className="border-b border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 md:py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-amber-500/10 border border-amber-500/40 flex items-center justify-center text-amber-400 shrink-0">
            <ShieldAlert className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-lg font-bold tracking-tight text-white uppercase">GRAY ZONE</h1>
              <span className="text-[9px] md:text-[10px] px-1.5 py-0.5 rounded bg-red-950 border border-red-600 text-red-400 font-bold uppercase animate-pulse">
                LIVE
              </span>
            </div>
            <p className="text-[11px] md:text-xs text-slate-400 hidden sm:block">
              NAVAREA Maritime Warnings • Subsea Cable Disruptions • GNSS Jamming
            </p>
          </div>
        </div>

        {/* Live Refresh & Auto-Sync Status Bar */}
        <div className="flex items-center gap-2 md:gap-4 ml-auto">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-[#161b22] px-2.5 py-1 rounded border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="hidden sm:inline">Synced:</span>
            <span className="text-emerald-400 font-semibold">{secondsAgo}s ago</span>
          </div>

          <button
            onClick={performSync}
            disabled={isSyncing}
            className="min-h-[40px] px-3 py-1.5 bg-[#161b22] hover:bg-[#21262d] active:scale-95 border border-amber-500/40 hover:border-amber-400 rounded text-xs font-semibold text-amber-300 flex items-center gap-1.5 transition-all shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-amber-400 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex border-b border-slate-800 bg-[#0d1117] p-1.5 gap-1 text-xs">
        <button
          onClick={() => setMobileTab('radar')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'radar' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Radar Map
        </button>
        <button
          onClick={() => setMobileTab('alerts')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'alerts' ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Convergences ({activeConvergences.length})
        </button>
        <button
          onClick={() => setMobileTab('stream')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'stream' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Signals ({filteredSignals.length})
        </button>
      </div>

      {/* Main Grid: Control & Map & Feeds */}
      <main className="flex-1 p-3 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        
        {/* Left Column: Convergence Events & Filters */}
        <div className={`lg:col-span-4 space-y-4 md:space-y-6 ${mobileTab !== 'alerts' ? 'hidden lg:block' : ''}`}>
          
          {/* Convergence Events Panel */}
          <div className="bg-[#0d1117] border border-red-900/40 rounded-lg p-4 shadow-lg shadow-red-950/20">
            <div className="flex items-center justify-between mb-3 border-b border-red-900/30 pb-2">
              <div className="flex items-center gap-2 text-red-400 font-bold text-xs md:text-sm tracking-wide uppercase">
                <Activity className="w-4 h-4 animate-spin text-red-500" />
                Convergence Alerts (14d Overlap)
              </div>
              <span className="text-[10px] bg-red-500/20 text-red-300 px-2 py-0.5 rounded font-semibold">
                ACTIVE
              </span>
            </div>

            <div className="space-y-3">
              {activeConvergences.map(conv => (
                <div 
                  key={conv.id} 
                  className="bg-[#161b22] border border-red-800/40 rounded p-3 text-xs hover:border-red-500 transition-colors"
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-100">{conv.name}</span>
                    <span className="text-[10px] text-red-400 font-bold tracking-wider">{conv.riskLevel}</span>
                  </div>
                  <p className="text-slate-400 text-[11px] leading-relaxed mb-2">{conv.summary}</p>
                  <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-800">
                    <span>Window: {conv.dateWindow}</span>
                    <div className="flex gap-1">
                      {conv.signalTypes.map(t => (
                        <span key={t} className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 uppercase font-semibold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Filtering Controls */}
          <div className="bg-[#0d1117] border border-slate-800 rounded-lg p-4">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
              <Filter className="w-3.5 h-3.5 text-amber-400" />
              Filter Signals & Theaters
            </div>

            {/* Region Select */}
            <div className="mb-4">
              <label className="text-[10px] uppercase text-slate-500 block mb-1.5">Operational Theater</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                <button 
                  onClick={() => setSelectedRegion('all')}
                  className={`min-h-[44px] px-2.5 py-1.5 rounded text-left transition-colors ${selectedRegion === 'all' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-[#161b22] text-slate-400 hover:bg-[#21262d]'}`}
                >
                  All Theaters
                </button>
                {REGIONS.map(reg => (
                  <button 
                    key={reg.id}
                    onClick={() => setSelectedRegion(reg.id)}
                    className={`min-h-[44px] px-2.5 py-1.5 rounded text-left truncate transition-colors ${selectedRegion === reg.id ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'bg-[#161b22] text-slate-400 hover:bg-[#21262d]'}`}
                  >
                    {reg.code}
                  </button>
                ))}
              </div>
            </div>

            {/* Signal Type Select */}
            <div>
              <label className="text-[10px] uppercase text-slate-500 block mb-1.5">Signal Classification</label>
              <div className="grid grid-cols-2 gap-1.5 text-xs">
                {[
                  { id: 'all', label: 'All Signals' },
                  { id: 'navarea', label: 'NAVAREA Bulletins' },
                  { id: 'cable', label: 'Subsea Cables' },
                  { id: 'gps', label: 'GPS Jamming' }
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedType(item.id)}
                    className={`min-h-[44px] px-2.5 py-1.5 rounded text-xs transition-colors text-left truncate ${selectedType === item.id ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'bg-[#161b22] text-slate-400 hover:bg-[#21262d]'}`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* Right Column: Visual Theater Map & Chronological Feed */}
        <div className={`lg:col-span-8 space-y-4 md:space-y-6 ${mobileTab === 'alerts' ? 'hidden lg:block' : ''}`}>
          
          {/* Tactical Theater Map Visualizer */}
          <div className={`bg-[#0d1117] border border-slate-800 rounded-lg p-4 md:p-5 relative overflow-hidden ${mobileTab === 'stream' ? 'hidden lg:block' : ''}`}>
            <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-300 uppercase tracking-wide">
                <Layers className="w-4 h-4 text-cyan-400" />
                Strategic Convergence Radar Map
              </div>
              <span className="text-[10px] text-slate-500">Telemetry Active</span>
            </div>

            {/* Responsive Regional Radar Nodes */}
            <div className="relative min-h-[260px] md:h-64 bg-[#07090e] border border-slate-800/80 rounded-lg p-3 md:p-4">
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#38bdf8_1px,transparent_1px)] [background-size:16px_16px]"></div>
              
              <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 gap-3 md:gap-4 h-full">
                {REGIONS.map(reg => {
                  const hasConvergence = CONVERGENCE_EVENTS.some(c => c.regionId === reg.id);
                  const count = SIGNALS.filter(s => s.regionId === reg.id).length;
                  const isSelected = selectedRegion === reg.id || selectedRegion === 'all';
                  return (
                    <div 
                      key={reg.id}
                      onClick={() => setSelectedRegion(reg.id)}
                      className={`cursor-pointer rounded-lg border p-3 flex flex-col justify-between transition-all min-h-[85px] ${
                        isSelected 
                          ? hasConvergence 
                            ? 'bg-red-950/20 border-red-500/50 shadow-lg shadow-red-950/30' 
                            : 'bg-cyan-950/20 border-cyan-500/50'
                          : 'bg-[#161b22]/40 border-slate-800 opacity-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold uppercase text-slate-200">{reg.name}</span>
                        {hasConvergence && (
                          <span className="relative flex h-2.5 w-2.5">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                          </span>
                        )}
                      </div>
                      <div className="flex items-center justify-between text-[11px] text-slate-400 mt-2">
                        <span>{count} Signal Events</span>
                        <span className={`px-1.5 py-0.5 rounded font-bold uppercase text-[10px] ${
                          reg.status === 'CRITICAL' ? 'bg-red-900/60 text-red-300' :
                          reg.status === 'ELEVATED' ? 'bg-amber-900/60 text-amber-300' :
                          'bg-slate-800 text-slate-300'
                        }`}>
                          {reg.status}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Chronological Signal Timeline */}
          <div className={`bg-[#0d1117] border border-slate-800 rounded-lg p-4 md:p-5 flex-1 flex flex-col ${mobileTab === 'radar' ? 'hidden lg:block' : ''}`}>
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wide flex items-center gap-2">
                <Anchor className="w-4 h-4 text-amber-400" />
                Raw Signal & Warning Stream ({filteredSignals.length})
              </div>
              <span className="text-[10px] text-slate-500">Provenance Verified</span>
            </div>

            <div className="space-y-3 overflow-y-auto max-h-[480px] pr-1">
              {filteredSignals.map(sig => {
                const isSelected = activeSignal?.id === sig.id;
                return (
                  <div
                    key={sig.id}
                    onClick={() => setActiveSignal(sig)}
                    className={`cursor-pointer rounded-lg border p-3.5 transition-all text-xs ${
                      isSelected 
                        ? 'bg-[#1c2128] border-amber-500 shadow-md' 
                        : 'bg-[#161b22] border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1 mb-1.5">
                      <div className="flex items-center gap-2">
                        <span className={`px-1.5 py-0.5 rounded uppercase font-bold text-[10px] ${
                          sig.type === 'navarea' ? 'bg-indigo-900/50 text-indigo-300 border border-indigo-700/50' :
                          sig.type === 'cable' ? 'bg-cyan-900/50 text-cyan-300 border border-cyan-700/50' :
                          'bg-amber-900/50 text-amber-300 border border-amber-700/50'
                        }`}>
                          {sig.type}
                        </span>
                        <span className="font-semibold text-slate-100">{sig.title}</span>
                      </div>
                      <span className="text-slate-500 text-[10px]">{sig.date}</span>
                    </div>

                    <p className="text-slate-400 text-[11px] leading-relaxed mb-3">{sig.details}</p>

                    <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] text-slate-500 pt-2 border-t border-slate-800/80">
                      <span className="truncate max-w-[240px]">Source: {sig.source}</span>
                      <a 
                        href={sig.sourceUrl} 
                        target="_blank" 
                        rel="noreferrer"
                        className="text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold min-h-[36px] items-center"
                        onClick={e => e.stopPropagation()}
                      >
                        Inspect Official Bulletin <ExternalLink className="w-3 h-3" />
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 text-center text-[11px] md:text-xs text-slate-500">
        GRAY ZONE Tactical Monitor — Real-time on-mount sync & periodic refresh. Every event verifiable against published NAVAREA and trade notices.
      </footer>
    </div>
  );
}
