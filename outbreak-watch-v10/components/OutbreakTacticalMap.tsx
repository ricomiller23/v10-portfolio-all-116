'use client';

import { WorldVectorLandmass } from './WorldVectorLandmass';
import React, { useState } from 'react';
import { Activity, ShieldAlert, ExternalLink, Skull } from 'lucide-react';

export interface OutbreakLocation {
  id: string;
  title: string;
  pathogenSpecies: string;
  country: string;
  region: string;
  lat: number;
  lng: number;
  confirmedCases: number;
  deaths: number;
  cfrPercent: number | null;
  status: 'Active' | 'PHEIC' | 'Monitoring';
  authority: string;
  asOfDate: string;
  sourceUrl: string;
}

export const MONITORED_OUTBREAKS: OutbreakLocation[] = [
  {
    id: 'drc-bundibugyo',
    title: 'Bundibugyo Virus Disease (BVD)',
    pathogenSpecies: 'Bundibugyo virus (genus Orthoebolavirus)',
    country: 'Democratic Republic of the Congo',
    region: 'North Kivu / Ituri',
    lat: -0.45,
    lng: 29.85,
    confirmedCases: 6757,
    deaths: 3267,
    cfrPercent: 48.3,
    status: 'Active',
    authority: 'ESCMID Epi Alert & WHO DON',
    asOfDate: '2026-09-15',
    sourceUrl: 'https://www.who.int/emergencies/disease-outbreak-news'
  },
  {
    id: 'mpox-clade1b',
    title: 'Mpox Clade 1b Transmission',
    pathogenSpecies: 'Monkeypox virus (Clade 1b)',
    country: 'Central & East Africa',
    region: 'DRC, Burundi, Rwanda, Uganda',
    lat: -2.50,
    lng: 29.00,
    confirmedCases: 185565,
    deaths: 1040,
    cfrPercent: 0.56,
    status: 'PHEIC',
    authority: 'WHO / Africa CDC / PAHO',
    asOfDate: '2026-08-30',
    sourceUrl: 'https://africacdc.org/'
  },
  {
    id: 'afghan-cholera',
    title: 'Acute Watery Diarrhea / Cholera Surge',
    pathogenSpecies: 'Vibrio cholerae O1',
    country: 'Afghanistan',
    region: 'Kabul, Kandahar, Nangarhar',
    lat: 34.55,
    lng: 69.20,
    confirmedCases: 99333,
    deaths: 145,
    cfrPercent: 0.15,
    status: 'Active',
    authority: 'WHO Global Cholera Dashboard',
    asOfDate: '2026-08-23',
    sourceUrl: 'https://who-global-cholera-and-awd-dashboard-1-who.hub.arcgis.com/'
  },
  {
    id: 'us-measles-2026',
    title: 'Measles Resurgence (39 Outbreaks)',
    pathogenSpecies: 'Measles morbillivirus',
    country: 'United States',
    region: 'Multi-State Clusters',
    lat: 39.82,
    lng: -98.57,
    confirmedCases: 3471,
    deaths: 3,
    cfrPercent: null, // Insufficient denominator for standalone mortality claims
    status: 'Monitoring',
    authority: 'US CDC Measles Surveillance',
    asOfDate: '2026-09-12',
    sourceUrl: 'https://www.cdc.gov/measles/data-research/index.html'
  }
];

export function OutbreakTacticalMap() {
  const [selectedOutbreak, setSelectedOutbreak] = useState<OutbreakLocation>(MONITORED_OUTBREAKS[0]);

  const project = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 100;
    const y = ((84 - lat) / 142) * 100;
    return {
      x: Math.max(4, Math.min(96, x)),
      y: Math.max(6, Math.min(94, y))
    };
  };

  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm space-y-0">
      <div className="bg-bg-subtle border-b border-border p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center font-bold">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm text-text flex items-center gap-2">
              <span>Epidemic Geospatial Surveillance & Taxonomy Radar</span>
              <span className="bg-amber-50 text-amber-800 text-[10px] font-mono px-2 py-0.5 rounded border border-amber-200">
                Species-Level Precision
              </span>
            </h3>
            <p className="text-xs text-text-muted">Multi-authority disease outbreak telemetry (Case definitions strictly isolated; never averaged)</p>
          </div>
        </div>

        <span className="text-xs font-mono bg-white border border-border px-2.5 py-1 rounded text-text-muted">
          Confirmed, Probable, Suspected never summed
        </span>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full h-[360px] sm:h-[420px] bg-[#EBF3FD]/40 border-b border-border overflow-hidden select-none">
        <svg className="w-full h-full" viewBox="0 0 1000 500" preserveAspectRatio="none">
          <WorldVectorLandmass />

        </svg>

        {/* Outbreak Pins */}
        {MONITORED_OUTBREAKS.map((ob) => {
          const pt = project(ob.lat, ob.lng);
          const isSel = selectedOutbreak.id === ob.id;

          return (
            <div
              key={ob.id}
              onClick={() => setSelectedOutbreak(ob)}
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
            >
              <span className={`absolute -inset-1.5 rounded-full animate-ping opacity-75 ${
                ob.status === 'PHEIC' ? 'bg-purple-600' : 'bg-red-500'
              }`} />

              <div className={`p-1.5 rounded-full shadow-md text-white transition-transform group-hover:scale-125 ${
                ob.status === 'PHEIC' ? 'bg-purple-700' : 'bg-red-600'
              } ${isSel ? 'ring-4 ring-red-200' : ''}`}>
                <Activity className="w-3.5 h-3.5" />
              </div>

              <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-52 bg-text text-white p-2.5 rounded-lg text-[10px] font-mono shadow-xl transition-opacity z-30">
                <div className="font-bold text-white text-[11px] truncate">{ob.title}</div>
                <div className="text-slate-300">{ob.country} ({ob.region})</div>
                <div className="text-red-300 font-bold mt-1">Confirmed: {ob.confirmedCases.toLocaleString()} cases</div>
                <div className="text-amber-200">Deaths: {ob.deaths.toLocaleString()} {ob.cfrPercent ? `(CFR ${ob.cfrPercent}%)` : ''}</div>
                <div className="text-slate-400">Pathogen: {ob.pathogenSpecies}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Outbreak Dossier */}
      <div className="p-5 bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-bold ${
              selectedOutbreak.status === 'PHEIC' ? 'bg-purple-100 text-purple-900 border border-purple-300' : 'bg-red-50 text-red-700 border border-red-200'
            }`}>
              ● {selectedOutbreak.status.toUpperCase()}
            </span>
            <span className="text-xs font-mono text-text-muted">
              Pathogen: <strong className="text-text">{selectedOutbreak.pathogenSpecies}</strong>
            </span>
          </div>

          <h4 className="text-lg font-bold font-display text-text">{selectedOutbreak.title} — {selectedOutbreak.country}</h4>
          <p className="text-xs text-text-muted font-mono">
            Confirmed Cases: <strong className="text-text">{selectedOutbreak.confirmedCases.toLocaleString()}</strong> · Recorded Deaths: <strong className="text-danger">{selectedOutbreak.deaths.toLocaleString()}</strong> {selectedOutbreak.cfrPercent ? `· Case Fatality Ratio: ${selectedOutbreak.cfrPercent}%` : ''} · As of {selectedOutbreak.asOfDate}
          </p>
        </div>

        <a
          href={selectedOutbreak.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-bg-subtle border border-border hover:border-brand/40 text-xs font-mono text-brand font-medium hover:underline shadow-xs"
        >
          <span>{selectedOutbreak.authority}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}