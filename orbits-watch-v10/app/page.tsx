'use client';

import { AuroraLaunchMap } from "@/components/AuroraLaunchMap";

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { 
  SEED_SPACE_WEATHER_EVENTS, 
  SEED_LAUNCHES, 
  SEED_SOLAR_WIND 
} from '@/lib/fallback-data';
import { formatEventStateDescription, formatLaunchDate } from '@/lib/scales';
import { 
  Sun, 
  Rocket, 
  Satellite, 
  AlertTriangle, 
  ExternalLink, 
  Compass, 
  Radio, 
  ChevronRight 
} from 'lucide-react';

export default function LiveBoardPage() {
  const [filterMode, setFilterMode] = useState<'all' | 'alert' | 'watch'>('all');

  const filteredEvents = useMemo(() => {
    if (filterMode === 'alert') return SEED_SPACE_WEATHER_EVENTS.filter(e => e.state === 'alert');
    if (filterMode === 'watch') return SEED_SPACE_WEATHER_EVENTS.filter(e => e.state === 'watch');
    return SEED_SPACE_WEATHER_EVENTS;
  }, [filterMode]);

  return (
    <div className="space-y-8">
      {/* Hero Banner with Unified Metrics Strip */}
      <div className="bg-bg-subtle border border-border rounded-lg p-5 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-xl font-display font-bold text-text">Space-Weather, Launch & Orbital-Traffic Monitor</h1>
            <span className="px-2 py-0.5 rounded text-[11px] font-mono bg-amber-100 text-amber-900 border border-amber-300">
              Seed Active
            </span>
          </div>
          <p className="text-sm text-text-muted mt-1">
            Real-time solar wind plasma, geomagnetic storm scales, and verified launch manifests. A watch is strictly not an alert.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 sm:gap-3 text-xs font-mono">
          <div className="bg-white border border-border px-3 py-2 rounded-md shadow-sm">
            <span className="text-text-muted">Solar Wind:</span> <strong className="text-live font-bold num-tabular">{SEED_SOLAR_WIND.speedKms} km/s</strong>
          </div>
          <div className="bg-white border border-border px-3 py-2 rounded-md shadow-sm">
            <span className="text-text-muted">IMF Bz:</span> <strong className="text-danger font-bold num-tabular">{SEED_SOLAR_WIND.bzNt} nT</strong>
          </div>
          <div className="bg-white border border-border px-3 py-2 rounded-md shadow-sm">
            <span className="text-text-muted">F10.7:</span> <strong className="text-text font-bold num-tabular">215 sfu</strong>
          </div>
        </div>
      </div>

      {/* Top Telemetry KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-white border-2 border-danger/80 rounded-lg shadow-sm">
          <div className="flex justify-between items-center text-[11px] font-mono text-danger font-bold">
            <span>GEOMAGNETIC STORM</span>
            <span className="bg-danger text-white px-1 rounded text-[10px]">ALERT</span>
          </div>
          <div className="text-2xl font-bold font-mono text-danger num-tabular mt-1">
            G4 Severe
          </div>
          <span className="text-[10px] text-text-faint font-mono">Kp = 8.3 Observed at 1938 UTC</span>
        </div>

        <div className="p-4 bg-white border-2 border-danger/80 rounded-lg shadow-sm">
          <div className="flex justify-between items-center text-[11px] font-mono text-danger font-bold">
            <span>SOLAR RADIATION STORM</span>
            <span className="bg-danger text-white px-1 rounded text-[10px]">ALERT</span>
          </div>
          <div className="text-2xl font-bold font-mono text-danger num-tabular mt-1">
            S4 Severe
          </div>
          <span className="text-[10px] text-text-faint font-mono">Elevated &gt;10 MeV Proton Flux</span>
        </div>

        <div className="p-4 bg-white border border-border rounded-lg shadow-sm">
          <div className="flex justify-between items-center text-[11px] font-mono text-text-muted">
            <span>RADIO BLACKOUT</span>
            <span className="bg-amber-100 text-amber-900 px-1 rounded text-[10px] font-bold">R1</span>
          </div>
          <div className="text-2xl font-bold font-mono text-text num-tabular mt-1">
            R1 Minor
          </div>
          <span className="text-[10px] text-text-faint font-mono">Sunlit HF Degradation Post-Flare</span>
        </div>

        <div className="p-4 bg-white border border-border rounded-lg shadow-sm">
          <div className="flex justify-between items-center text-[11px] font-mono text-text-muted">
            <span>TRACKED ORBITAL CATALOG</span>
            <span className="text-live text-[10px]">EPOCH VALID</span>
          </div>
          <div className="text-2xl font-bold font-mono text-text num-tabular mt-1">
            28,450 LEO
          </div>
          <span className="text-[10px] text-text-faint font-mono">3,120 GEO Clarke Belt Objects</span>
        </div>
      </div>

      {/* Strict Invariant Warning Strip */}
      <div className="border-l-4 border-amber-600 bg-amber-50/50 p-4 rounded-r-md text-xs text-amber-950 font-mono leading-relaxed">
        <strong>Watch ≠ Alert & Ordinal Scale Invariant:</strong> A Watch is a forecast that conditions may develop. An Alert indicates conditions have been actively observed. NOAA scales (G1–G5, S1–S5, R1–R5) are qualitative ordinal categories: mathematical averaging or summing is strictly prohibited. Observed conditions render with solid borders; forecast conditions render with dashed borders.
      </div>

      {/* Real-Time Solar Wind Telemetry Banner */}
      <div className="bg-white border border-border rounded-lg p-5 shadow-sm space-y-2">
        <div className="flex justify-between items-center text-xs font-mono">
          <span className="font-bold text-text flex items-center gap-1.5">
            <Compass className="w-4 h-4 text-brand animate-pulse" />
            DSCOVR Lagrange L1 Real-Time Interplanetary Magnetic Field (IMF)
          </span>
          <span className="text-live font-semibold">● ACTIVE 60s STREAM</span>
        </div>
        <p className="text-xs text-text-muted font-mono leading-relaxed">
          {SEED_SOLAR_WIND.statusText} Speed: <strong className="text-text">{SEED_SOLAR_WIND.speedKms} km/s</strong> · Proton Density: <strong className="text-text">{SEED_SOLAR_WIND.densityPcm3} p/cm³</strong> · Total Field Bt: <strong className="text-text">{SEED_SOLAR_WIND.btNt} nT</strong> · IMF Bz: <strong className="text-danger">{SEED_SOLAR_WIND.bzNt} nT</strong>.
        </p>
      </div>

      <AuroraLaunchMap />

      {/* Active Space Weather Events Section */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
          <h2 className="text-lg font-display font-bold text-text flex items-center gap-2">
            <Sun className="w-5 h-5 text-amber-600" />
            <span>Active Monitored Space Weather Events</span>
            <span className="text-xs font-mono text-text-muted font-normal">({filteredEvents.length} Events)</span>
          </h2>

          <div className="flex items-center gap-1 text-xs font-mono">
            <button
              onClick={() => setFilterMode('all')}
              className={`px-2.5 py-1 rounded border transition ${
                filterMode === 'all' ? 'bg-brand text-white border-brand font-bold' : 'bg-white text-text-muted border-border hover:bg-bg-subtle'
              }`}
            >
              All Events
            </button>
            <button
              onClick={() => setFilterMode('alert')}
              className={`px-2.5 py-1 rounded border transition ${
                filterMode === 'alert' ? 'bg-danger text-white border-danger font-bold' : 'bg-white text-text-muted border-border hover:bg-bg-subtle'
              }`}
            >
              ● Observed Alerts
            </button>
            <button
              onClick={() => setFilterMode('watch')}
              className={`px-2.5 py-1 rounded border transition ${
                filterMode === 'watch' ? 'bg-purple-600 text-white border-purple-600 font-bold' : 'bg-white text-text-muted border-border hover:bg-bg-subtle'
              }`}
            >
              ◌ Forecast Watches
            </button>
          </div>
        </div>

        {/* Space Weather Cards */}
        <div className="grid grid-cols-1 gap-5">
          {filteredEvents.map((evt) => {
            const isAlert = evt.state === 'alert';

            return (
              <div
                key={evt.id}
                className={`bg-white rounded-lg p-6 transition-shadow shadow-sm hover:shadow ${
                  isAlert 
                    ? 'border-2 border-danger/80 hover:border-danger' 
                    : 'border-2 border-dashed border-purple-400 hover:border-purple-600'
                }`}
              >
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-border pb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1.5">
                      <span className={`px-2 py-0.5 rounded text-xs font-mono font-bold ${
                        isAlert ? 'bg-danger text-white' : 'bg-purple-100 text-purple-900 border border-purple-300'
                      }`}>
                        {evt.scale || 'EVENT'} {evt.state.toUpperCase()}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-mono bg-bg-subtle text-text-muted border border-border">
                        Issued {evt.issuedAt.slice(0, 16).replace('T', ' ')} UTC
                      </span>
                      <span className={`px-2 py-0.5 rounded text-xs font-mono font-semibold ${
                        isAlert ? 'bg-emerald-50 text-emerald-800 border border-emerald-200' : 'bg-purple-50 text-purple-800 border border-purple-200'
                      }`}>
                        {isAlert ? '● Observed Condition' : '◌ Forecast Prediction'}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold font-display text-text">{formatEventStateDescription(evt)}</h3>
                    <p className="text-xs text-text-muted font-mono mt-0.5 capitalize">Category: {evt.kind.replace('_', ' ')}</p>
                  </div>

                  <div className="text-right font-mono">
                    <span className="text-xs text-text-faint block">CLASSIFICATION</span>
                    <span className="text-xl font-bold text-text">{evt.scale || 'N/A'}</span>
                  </div>
                </div>

                <div className="py-4 border-b border-border text-sm text-text-body font-mono leading-relaxed">
                  {evt.summaryText}
                </div>

                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 pt-3 text-xs text-text-muted">
                  <div className="font-mono text-[11px]">
                    Authority Source: <span className="font-bold text-text">NOAA Space Weather Prediction Center (SWPC)</span>
                  </div>
                  <a
                    href={evt.documentUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-brand hover:underline font-mono text-[11px]"
                  >
                    <span>View Primary SWPC Bulletin</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Launch Manifest Section */}
      <div className="space-y-4">
        <h2 className="text-lg font-display font-bold text-text flex items-center gap-2">
          <Rocket className="w-5 h-5 text-brand" />
          <span>Orbital Launch Manifest (Verified NET Dates)</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {SEED_LAUNCHES.map((launch) => (
            <div key={launch.id} className="bg-white border border-border rounded-lg p-5 shadow-sm space-y-3">
              <div className="flex justify-between items-start">
                <span className="px-2 py-0.5 bg-brand-soft text-brand-ink text-xs font-mono font-bold rounded uppercase">
                  {launch.dateConfidence}
                </span>
                <span className="text-xs font-mono text-text-muted">{launch.country}</span>
              </div>

              <div>
                <h3 className="font-bold font-display text-text text-base">{launch.mission}</h3>
                <div className="text-xs font-mono text-text-muted mt-0.5">{launch.vehicle} · {launch.provider}</div>
              </div>

              <div className="bg-bg-subtle p-3 rounded font-mono text-xs space-y-1">
                <div className="font-bold text-text">{formatLaunchDate(launch)}</div>
                <div className="text-[11px] text-text-faint">{launch.pad}</div>
                <div className="text-[11px] text-text-muted">Orbit: {launch.orbitRegime} · Mass: {launch.payloadMassKg?.toLocaleString()} kg</div>
              </div>

              <div className="pt-2 border-t border-border flex justify-between items-center text-[11px] font-mono text-text-faint">
                <span>Status: {launch.status.toUpperCase()}</span>
                <span>Date qualifier preserved</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
