import React, { useState } from 'react';
import { BENCHMARK, STATIONS, IMF_COFER_SUMMARY, calculateSpreadBps } from './data/seismographData';
import { useLiveSync } from './hooks/useLiveSync';
import { HistoricalRateChart } from './components/HistoricalRateChart';
import { MiniRateSparkline } from './components/MiniRateSparkline';
import { Activity, AlertTriangle, TrendingUp, DollarSign, ShieldAlert, BarChart3, Info, Landmark, Layers, RefreshCw, ExternalLink } from 'lucide-react';

export default function App() {
  const [selectedStationId, setSelectedStationId] = useState('ARG');
  const [mobileTab, setMobileTab] = useState('chart'); // 'chart' | 'stations' | 'tectonic'

  // Live Auto-Sync Hook (revalidates on-mount, focus, visibility, and 30s interval)
  const { benchmark, lastSync, isSyncing, secondsAgo, performSync, liveSource } = useLiveSync(30000);

  const activeStation = STATIONS.find(s => s.id === selectedStationId) || STATIONS[0];
  const activeSpreadBps = calculateSpreadBps(activeStation.yieldPercent, benchmark.yieldPercent);

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 flex flex-col font-mono selection:bg-emerald-500/20 overflow-x-hidden">
      
      {/* Integrity & Rate Shock Alert Banner */}
      <div className="bg-rose-950/40 border-b border-rose-500/30 px-3 md:px-4 py-2 text-[11px] md:text-xs text-rose-300 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
          <span className="leading-tight">
            <strong className="font-semibold uppercase tracking-wider text-rose-200">Rate Shock Notice:</strong>{' '}
            10-Year Treasury note yield popped <span className="font-bold text-white underline decoration-rose-400 decoration-2">&gt;13 basis points to {benchmark.yieldPercent.toFixed(3)}%</span> (previous close {benchmark.previousClose != null ? Number(benchmark.previousClose).toFixed(3) : '4.970'}%). Historical rate graphs and sovereign spreads dynamically recalibrated.
          </span>
        </div>
        <a
          href="https://www.cnbc.com/quotes/US10Y/"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 bg-rose-500/20 hover:bg-rose-500/30 border border-rose-500/40 px-2 py-0.5 rounded text-[10px] font-bold text-rose-200 transition-colors"
        >
          <span>CNBC Quote US10Y</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>

      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 md:py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded bg-emerald-500/10 border border-emerald-500/40 flex items-center justify-center text-emerald-400 shrink-0">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-base md:text-lg font-bold tracking-tight text-white uppercase">SEISMOGRAPH OF MONEY</h1>
              <span className="text-[9px] md:text-[10px] px-1.5 py-0.5 rounded bg-emerald-950 border border-emerald-600 text-emerald-400 font-bold uppercase">
                LIVE RATES
              </span>
              <span className="text-[9px] md:text-[10px] px-1.5 py-0.5 rounded bg-rose-950/80 border border-rose-600 text-rose-300 font-bold uppercase">
                US10Y {benchmark.yieldPercent.toFixed(3)}%
              </span>
            </div>
            <p className="text-[11px] md:text-xs text-slate-400 hidden sm:block">
              Historical Sovereign 10Y Yield Trajectories vs US 10Y Benchmark (CNBC Quotes / Tradeweb / FRED)
            </p>
          </div>
        </div>

        {/* Live Refresh & Benchmark Status Bar */}
        <div className="flex items-center gap-2 md:gap-3 ml-auto flex-wrap">
          <a
            href="https://www.cnbc.com/quotes/US10Y/"
            target="_blank"
            rel="noopener noreferrer"
            title="View live quote on CNBC"
            className="flex items-center gap-2 bg-[#161b22] hover:bg-[#1c2128] border border-rose-500/40 hover:border-rose-400 px-3 py-1.5 rounded text-xs transition-colors"
          >
            <span className="text-slate-400 text-[10px] uppercase font-bold">US10Y:</span>
            <span className="font-bold text-rose-400 font-mono text-sm">{benchmark.yieldPercent.toFixed(3)}%</span>
            <span className="text-[10px] font-bold px-1.5 py-0.2 rounded bg-rose-950 text-rose-300 border border-rose-800">
              ▲ +{benchmark.changeBps || 13.4} bps
            </span>
          </a>

          <div className="flex items-center gap-1.5 text-[11px] text-slate-400 bg-[#161b22] px-2.5 py-1.5 rounded border border-slate-800">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-emerald-400 font-semibold">{secondsAgo}s ago</span>
          </div>

          <button
            onClick={performSync}
            disabled={isSyncing}
            title="Refresh US 10Y Treasury yield & sovereign spreads"
            className="min-h-[38px] px-3 py-1.5 bg-[#161b22] hover:bg-[#21262d] active:scale-95 border border-emerald-500/40 hover:border-emerald-400 rounded text-xs font-semibold text-emerald-300 flex items-center gap-1.5 transition-all shadow-sm disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-emerald-400 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing...' : 'Sync Live'}</span>
          </button>
        </div>
      </header>

      {/* Mobile Tab Switcher */}
      <div className="lg:hidden flex border-b border-slate-800 bg-[#0d1117] p-1.5 gap-1 text-xs">
        <button
          onClick={() => setMobileTab('chart')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'chart' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Historical Graph
        </button>
        <button
          onClick={() => setMobileTab('stations')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'stations' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          Sovereign Issuers ({STATIONS.length})
        </button>
        <button
          onClick={() => setMobileTab('tectonic')}
          className={`flex-1 min-h-[44px] rounded font-bold uppercase text-[11px] transition-colors ${mobileTab === 'tectonic' ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40' : 'text-slate-400 hover:bg-[#161b22]'}`}
        >
          IMF Tectonic
        </button>
      </div>

      {/* Main Grid */}
      <main className="flex-1 p-3 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6">
        
        {/* Left Column: Stations Feed */}
        <div className={`lg:col-span-4 space-y-3 md:space-y-4 ${mobileTab !== 'stations' ? 'hidden lg:block' : ''}`}>
          <div className="flex items-center justify-between text-xs font-bold text-slate-400 uppercase tracking-wider px-1">
            <span>Sovereign Issuers ({STATIONS.length})</span>
            <span>1-Yr Trajectory</span>
          </div>

          <div className="space-y-2 max-h-[640px] overflow-y-auto pr-1">
            {STATIONS.map(st => {
              const isSelected = selectedStationId === st.id;
              const liveSpreadBps = calculateSpreadBps(st.yieldPercent, benchmark.yieldPercent);
              const isHighSpread = liveSpreadBps >= 1500;
              const isModerateSpread = liveSpreadBps >= 500;

              return (
                <div
                  key={st.id}
                  onClick={() => { setSelectedStationId(st.id); setMobileTab('chart'); }}
                  className={`cursor-pointer rounded-lg border p-3.5 transition-all text-xs ${
                    isSelected 
                      ? 'bg-[#1c2128] border-emerald-500 shadow-md ring-1 ring-emerald-500/50' 
                      : 'bg-[#161b22] border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-100">{st.country}</span>
                      <span className="text-[10px] text-slate-500">[{st.code}]</span>
                    </div>
                    <span className={`px-2 py-0.5 rounded font-bold text-[10px] uppercase font-mono ${
                      isHighSpread ? 'bg-red-900/60 text-red-300 border border-red-700' :
                      isModerateSpread ? 'bg-amber-900/60 text-amber-300 border border-amber-700' :
                      'bg-emerald-900/40 text-emerald-300 border border-emerald-700/50'
                    }`}>
                      {st.status}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 mt-2 pt-2 border-t border-slate-800/80">
                    <div className="grid grid-cols-2 gap-3 text-[11px] text-slate-400">
                      <div>
                        <span className="text-[9px] text-slate-500 uppercase block">10Y Yield</span>
                        <span className="font-semibold text-slate-200 font-mono">{st.yieldPercent.toFixed(2)}%</span>
                      </div>
                      <div>
                        <span className="text-[9px] text-slate-500 uppercase block">Spread vs US</span>
                        <span className={`font-semibold font-mono ${liveSpreadBps > 0 ? 'text-amber-300' : 'text-slate-300'}`}>
                          {liveSpreadBps > 0 ? `+${liveSpreadBps}` : liveSpreadBps} bps
                        </span>
                      </div>
                    </div>

                    {/* Historical Rate Mini Sparkline */}
                    <div className="flex flex-col items-end">
                      <span className="text-[8px] text-slate-500 uppercase block mb-0.5">1-Yr Rate Trend</span>
                      <MiniRateSparkline
                        data={st.rateHistory}
                        color={isSelected ? '#10b981' : isHighSpread ? '#f59e0b' : '#38bdf8'}
                        width={85}
                        height={26}
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Historical Rate Chart & Tectonic Context */}
        <div className={`lg:col-span-8 space-y-4 md:space-y-6 flex flex-col ${mobileTab === 'stations' ? 'hidden lg:block' : ''}`}>
          
          {/* Main Historical Rate Graph (Replaces Seismic Drum) */}
          <div className={mobileTab === 'tectonic' ? 'hidden lg:block' : ''}>
            <HistoricalRateChart
              station={activeStation}
              benchmark={benchmark}
            />
          </div>

          {/* Slower-Moving Tectonic Context Layer (IMF COFER & World Bank) */}
          <div className={`bg-[#0d1117] border border-slate-800 rounded-lg p-4 md:p-5 flex-1 ${mobileTab === 'chart' ? 'hidden lg:block' : ''}`}>
            <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200 uppercase tracking-wide">
                <Landmark className="w-4 h-4 text-emerald-400" />
                Sovereign Balance Sheet & Macro Fundamentals (IMF & World Bank)
              </div>
              <span className="text-[10px] text-slate-500 font-mono">Macro Layer</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
              <div className="bg-[#161b22] border border-slate-800 p-3 rounded">
                <span className="text-[10px] uppercase text-slate-500 block">Debt-to-GDP Ratio</span>
                <span className="text-base font-bold text-slate-100">{activeStation.tectonic.debtToGdp}%</span>
                <span className="text-[10px] text-slate-500 block mt-1">World Bank Sovereign Table</span>
              </div>
              <div className="bg-[#161b22] border border-slate-800 p-3 rounded">
                <span className="text-[10px] uppercase text-slate-500 block">Net FX Reserves</span>
                <span className="text-base font-bold text-emerald-400">${activeStation.tectonic.netFxReservesBillion}B</span>
                <span className="text-[10px] text-slate-500 block mt-1">Central Bank Liquid Buffer</span>
              </div>
              <div className="bg-[#161b22] border border-slate-800 p-3 rounded">
                <span className="text-[10px] uppercase text-slate-500 block">IMF SDR Quota</span>
                <span className="text-base font-bold text-cyan-400">{activeStation.tectonic.imfQuotaSdrBillion}B SDR</span>
                <span className="text-[10px] text-slate-500 block mt-1">IMF Quota Subscription</span>
              </div>
            </div>

            <div className="bg-[#161b22] border border-slate-800 p-3 rounded text-xs mb-3">
              <span className="text-[10px] uppercase text-slate-500 block mb-1">IMF Article IV Surveillance</span>
              <p className="text-slate-300 font-semibold">{activeStation.tectonic.imfArticleIvStatus}</p>
            </div>

            {/* Global IMF COFER Currency Composition Strip */}
            <div className="pt-3 border-t border-slate-800">
              <span className="text-[10px] uppercase text-slate-500 block mb-2 font-semibold">
                IMF COFER Currency Shares ({IMF_COFER_SUMMARY.reportingQuarter})
              </span>
              <div className="flex flex-wrap gap-1.5 text-[10px] md:text-[11px]">
                {IMF_COFER_SUMMARY.currencyBreakdown.map(c => (
                  <div key={c.currency} className="bg-[#161b22] border border-slate-800 px-2 py-1 rounded">
                    <span className="text-slate-400">{c.currency.split(' ')[0]}:</span>{' '}
                    <strong className="text-slate-200">{c.sharePct}%</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>

      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#0d1117] px-4 md:px-6 py-3 text-center text-[11px] md:text-xs text-slate-500">
        SEISMOGRAPH OF MONEY — Sovereign Risk & Historical Rate Graphs. Live US10Y Benchmark ({benchmark.yieldPercent.toFixed(3)}%) via CNBC Quotes / Tradeweb / FRED.
      </footer>
    </div>
  );
}
