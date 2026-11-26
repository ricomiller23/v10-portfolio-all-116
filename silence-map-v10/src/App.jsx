import React, { useState } from 'react';
import { GDELT_METRICS, TRACKED_REGIONS } from './data/silenceMapData';
import { useLiveSync } from './hooks/useLiveSync';
import { MicOff, Globe, AlertTriangle, Wifi, WifiOff, ExternalLink, Activity, Info, BarChart3, TrendingDown, Layers, RefreshCw } from 'lucide-react';

export default function App() {
  const [selectedRegionId, setSelectedRegionId] = useState('SUD-DAR');
  const [mobileTab, setMobileTab] = useState('void'); // 'void' | 'theaters' | 'netblocks'

  // Live Auto-Sync Hook (every 60s + on-mount + visibility change)
  const { lastSync, isSyncing, secondsAgo, performSync } = useLiveSync(60000);

  const activeRegion = TRACKED_REGIONS.find(r => r.id === selectedRegionId) || TRACKED_REGIONS[0];

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-mono selection:bg-cyan-500/20 overflow-x-hidden">
      
      {/* Directive 5 Mandatory Neutrality Banner */}
      <div className="bg-cyan-950/40 border-b border-cyan-500/30 px-3 md:px-4 py-2 text-[11px] md:text-xs text-cyan-300 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Info className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
          <span className="leading-tight">
            <strong className="font-semibold uppercase tracking-wider text-cyan-200">Neutrality Notice:</strong> Statistical coverage volume drop vs 90d baseline. Drop does not imply censorship cause.
          </span>
        </div>
        <span className="hidden sm:inline-block bg-cyan-500/20 border border-cyan-500/40 px-2 py-0.5 rounded text-[10px] font-bold text-cyan-300 shrink-0">
          GDELT DOC 2.0
        </span>
      </div>

      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 md:py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-cyan-500/10 border border-cyan-500/40 flex items-center justify-center text-cyan-400 shrink-0">
            <MicOff className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-lg font-bold tracking-tight text-white uppercase">SILENCE MAP</h1>
              <span className="text-[9px] md:text-[10px] px-1.5 py-0.5 rounded bg-cyan-950 border border-cyan-500 text-cyan-300 font-bold uppercase animate-pulse">
                LIVE
              </span>
            </div>
            <p className="text-[11px] md:text-xs text-slate-400 hidden sm:block">
              GDELT 90-Day Coverage Baseline Divergence • NetBlocks Cross-Check
            </p>
          </div>
        </div>

        {/* Live Refresh Status Bar */}
        <div className="flex items-center gap-2 md:gap-4 ml-auto">
          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-[#161b22] px-2.5 py-1 rounded border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></span>
            <span className="hidden sm:inline">Synced:</span>
            <span className="text-cyan-400 font-semibold">{secondsAgo}s ago</span>
          </div>

          <button
            onClick={performSync}
            disabled={isSyncing}
            className="min-h-[40px] px-3 py-1.5 bg-[#161b22] hover:bg-[#21262d] active:scale-95 border border-cyan-500/40 hover:border-cyan-400 rounded text-xs font-semibold text-cyan-300 flex items-center gap-1.5 transition-all shadow-sm"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Now'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex border-b border-slate-800 bg-[#0d1117] p-1.5 gap-1 text-xs">
        <button
          onClick={() => setMobileTab('void')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'void' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Silence Void
        </button>
        <button
          onClick={() => setMobileTab('theaters')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'theaters' ? 'bg-red-500/20 text-red-300 border border-red-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Theaters ({TRACKED_REGIONS.length})
        </button>
        <button
          onClick={() => setMobileTab('netblocks')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'netblocks' ? 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          NetBlocks
        </button>
      </div>

      {/* Main Grid Layout */}
      <main className="flex-1 p-3 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        
        {/* Left Column: Silence Anomaly Feed */}
        <div className={`lg:col-span-4 space-y-3 md:space-y-4 ${mobileTab !== 'theaters' ? 'hidden lg:block' : ''}`}>
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            <span>Global Conflict Theaters ({TRACKED_REGIONS.length})</span>
            <span>Collapse vs 90d</span>
          </div>

          <div className="space-y-2.5">
            {TRACKED_REGIONS.map(reg => {
              const isSelected = selectedRegionId === reg.id;
              const isCritical = reg.dropPercent >= 70;
              const isMajor = reg.dropPercent >= 60;
              return (
                <div
                  key={reg.id}
                  onClick={() => { setSelectedRegionId(reg.id); setMobileTab('void'); }}
                  className={`cursor-pointer rounded-lg border p-3.5 md:p-4 transition-all text-xs ${
                    isSelected 
                      ? 'bg-[#1c2128] border-cyan-500 shadow-md' 
                      : 'bg-[#161b22] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-bold text-slate-100">{reg.name}</span>
                    <span className={`px-2 py-0.5 rounded font-bold text-xs ${
                      isCritical ? 'bg-red-950 border border-red-700 text-red-300' :
                      isMajor ? 'bg-cyan-950 border border-cyan-700 text-cyan-300' :
                      'bg-slate-800 border border-slate-700 text-slate-300'
                    }`}>
                      -{reg.dropPercent.toFixed(1)}%
                    </span>
                  </div>

                  <div className="flex items-center justify-between text-[11px] text-slate-400 mb-2">
                    <span>{reg.currentWeeklyArticles.toLocaleString()} / wk (Norm: {reg.baselineWeeklyArticles.toLocaleString()})</span>
                    <span className="text-red-400 font-semibold">{reg.sustainedDays}d sustained</span>
                  </div>

                  {/* Relative Volume Inverted Bar */}
                  <div className="w-full h-2 rounded bg-slate-900 overflow-hidden mb-2 border border-slate-800">
                    <div 
                      className="h-full bg-cyan-400 transition-all"
                      style={{ width: `${reg.relativeVolumePercent}%` }}
                    />
                  </div>

                  <div className="flex items-center justify-between text-[10px] text-slate-500">
                    <span>NetBlocks: {reg.netblocks.hasDisruption ? '⚠️ Outage Active' : '✓ Normal Grid'}</span>
                    <span className="uppercase text-[9px] font-bold text-slate-400">{reg.status}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Inverted Void Visualizer & Telemetry Card */}
        <div className={`lg:col-span-8 space-y-4 md:space-y-6 flex flex-col ${mobileTab === 'theaters' ? 'hidden lg:block' : ''}`}>
          
          {/* Inverted "Gone Quiet" Map & Radar Canvas */}
          <div className={`bg-[#0d1117] border border-slate-800 rounded-lg p-4 md:p-5 flex flex-col shadow-xl ${mobileTab === 'netblocks' ? 'hidden lg:block' : ''}`}>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm font-bold uppercase tracking-wider text-slate-100">
                    {activeRegion.name}
                  </h2>
                  <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                    activeRegion.dropPercent >= 60 
                      ? 'bg-cyan-950 text-cyan-300 border border-cyan-600' 
                      : 'bg-slate-800 text-slate-300'
                  }`}>
                    {activeRegion.status}
                  </span>
                </div>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  GDELT Query: <code className="text-cyan-400">{activeRegion.keywords}</code>
                </p>
              </div>

              <a 
                href={activeRegion.gdeltQueryUrl}
                target="_blank"
                rel="noreferrer"
                className="min-h-[40px] px-3 py-1.5 bg-[#161b22] hover:bg-[#21262d] border border-slate-700 rounded text-xs text-cyan-300 font-semibold transition-colors flex items-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Inspect Remaining Articles
              </a>
            </div>

            {/* Inverted Silence Visualizer */}
            <div className="relative min-h-[240px] md:h-64 bg-[#05070c] border border-slate-800 rounded-lg p-4 md:p-6 flex flex-col justify-between overflow-hidden">
              <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#06b6d4_1px,transparent_1px)] [background-size:24px_24px]"></div>
              
              {/* Void concentric pulse animation */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-48 h-48 border border-cyan-500/20 rounded-full animate-ping"></div>
                <div className="w-32 h-32 border border-cyan-500/40 rounded-full animate-pulse"></div>
                <div className="w-14 h-14 bg-cyan-950/80 border border-cyan-400 rounded-full flex items-center justify-center">
                  <MicOff className="w-6 h-6 text-cyan-300" />
                </div>
              </div>

              {/* Top Stats Strip */}
              <div className="flex items-center justify-between z-10 text-xs">
                <div className="bg-[#161b22]/90 border border-slate-800 p-2 rounded">
                  <span className="text-[9px] uppercase text-slate-500 block">Baseline 90d</span>
                  <span className="text-xs md:text-sm font-bold text-slate-200">{activeRegion.baselineWeeklyArticles.toLocaleString()} /wk</span>
                </div>
                <div className="bg-[#161b22]/90 border border-red-900/60 p-2 rounded text-right">
                  <span className="text-[9px] uppercase text-red-400 block font-bold">Collapse</span>
                  <span className="text-xs md:text-sm font-bold text-red-300 font-mono">-{activeRegion.dropPercent.toFixed(1)}%</span>
                </div>
              </div>

              {/* Bottom Inverted Map Label */}
              <div className="flex flex-wrap items-center justify-between gap-1 z-10 text-[10px] md:text-[11px] text-slate-400 bg-[#0d1117]/90 p-2 rounded border border-slate-800">
                <span>{activeRegion.lat}°N, {activeRegion.lon}°E</span>
                <span className="text-cyan-400 font-semibold">Colder / Deeper Cyan = Greater Coverage Void</span>
              </div>
            </div>

            {/* Trailing 9-Week Volume Histogram */}
            <div className="mt-3 p-3.5 bg-[#161b22] border border-slate-800 rounded">
              <div className="flex items-center justify-between text-xs font-bold text-slate-300 uppercase tracking-wide mb-2.5">
                <span className="flex items-center gap-2">
                  <BarChart3 className="w-4 h-4 text-cyan-400" />
                  Trailing 9-Week Volume Trend
                </span>
                <span className="text-[10px] text-slate-500">Weekly Drop</span>
              </div>

              <div className="h-16 md:h-20 flex items-end gap-2 sm:gap-3 pt-2">
                {activeRegion.weeklyHistory.map((val, idx) => {
                  const max = Math.max(...activeRegion.weeklyHistory);
                  const heightPct = (val / max) * 100;
                  const isLatest = idx === activeRegion.weeklyHistory.length - 1;
                  return (
                    <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                      <div 
                        className={`w-full rounded-t transition-all ${
                          isLatest ? 'bg-red-500 animate-pulse' : 'bg-cyan-600/60'
                        }`}
                        style={{ height: `${heightPct}%` }}
                      />
                      <span className="text-[8px] text-slate-500">W{idx + 1}</span>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Context Layer: NetBlocks Connectivity Cross-Check */}
          <div className={`bg-[#0d1117] border border-slate-800 rounded-lg p-4 md:p-5 flex-1 ${mobileTab === 'void' ? 'hidden lg:block' : ''}`}>
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wide">
                {activeRegion.netblocks.hasDisruption ? (
                  <WifiOff className="w-4 h-4 text-red-400" />
                ) : (
                  <Wifi className="w-4 h-4 text-emerald-400" />
                )}
                NetBlocks Internet Disruption Cross-Check
              </div>
              <span className="text-[10px] text-slate-500">Incident Feed</span>
            </div>

            <div className={`p-3.5 rounded-lg border text-xs ${
              activeRegion.netblocks.hasDisruption 
                ? 'bg-red-950/20 border-red-800/50' 
                : 'bg-emerald-950/10 border-emerald-800/30'
            }`}>
              <div className="flex items-center justify-between mb-1.5">
                <span className="font-bold text-slate-100">{activeRegion.netblocks.title}</span>
                <span className="text-[10px] text-slate-400">{activeRegion.netblocks.date}</span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                {activeRegion.netblocks.details}
              </p>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 text-center text-[11px] md:text-xs text-slate-500">
        SILENCE MAP — Real-time on-mount sync & periodic refresh. Direct GDELT DOC 2.0 API timeline volume telemetry.
      </footer>
    </div>
  );
}
