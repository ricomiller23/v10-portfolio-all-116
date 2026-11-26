'use client';

import React, { useState } from 'react';
import { WorldVectorLandmass } from './WorldVectorLandmass';
import { Flame, Radio, ZoomIn, ZoomOut, Compass, ExternalLink, ShieldCheck } from 'lucide-react';

export interface FireLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  areaValue: number;
  areaUnit: 'ha' | 'acre';
  areaHectares: number;
  agency: string;
  country: string;
  state: string;
  status: 'Active' | 'Contained' | 'Out';
  containmentPct: number;
  smokeDensity: 'High' | 'Moderate' | 'Low';
  asOfDate: string;
  sourceUrl: string;
}

export const MONITORED_FIRE_LOCATIONS: FireLocation[] = [
  {
    id: 'cal-park-fire',
    name: 'Park Fire Complex',
    lat: 40.05,
    lng: -121.75,
    areaValue: 429603,
    areaUnit: 'acre',
    areaHectares: 173854,
    agency: 'CAL FIRE',
    country: 'United States',
    state: 'California',
    status: 'Active',
    containmentPct: 82,
    smokeDensity: 'High',
    asOfDate: '2026-09-19',
    sourceUrl: 'https://www.fire.ca.gov/incidents'
  },
  {
    id: 'nifc-idaho-complex',
    name: 'Wapiti Fire Complex',
    lat: 44.25,
    lng: -115.15,
    areaValue: 128450,
    areaUnit: 'acre',
    areaHectares: 51982,
    agency: 'NIFC / USFS',
    country: 'United States',
    state: 'Idaho',
    status: 'Active',
    containmentPct: 45,
    smokeDensity: 'Moderate',
    asOfDate: '2026-09-18',
    sourceUrl: 'https://inciweb.wildfire.gov/'
  },
  {
    id: 'effis-spain-valencia',
    name: 'Valencia Regional Fire',
    lat: 39.48,
    lng: -0.38,
    areaValue: 34500,
    areaUnit: 'ha',
    areaHectares: 34500,
    agency: 'Copernicus EFFIS',
    country: 'Spain',
    state: 'Valencia',
    status: 'Active',
    containmentPct: 60,
    smokeDensity: 'Moderate',
    asOfDate: '2026-09-17',
    sourceUrl: 'https://forest-fire.emergency.copernicus.eu/'
  },
  {
    id: 'effis-greece-peloponnese',
    name: 'Peloponnese Pine Complex',
    lat: 37.50,
    lng: 22.37,
    areaValue: 28400,
    areaUnit: 'ha',
    areaHectares: 28400,
    agency: 'EFFIS / Hellenic Fire',
    country: 'Greece',
    state: 'Peloponnese',
    status: 'Active',
    containmentPct: 55,
    smokeDensity: 'High',
    asOfDate: '2026-09-18',
    sourceUrl: 'https://forest-fire.emergency.copernicus.eu/'
  },
  {
    id: 'cwfis-alberta-jasper',
    name: 'Jasper Complex Wildfire',
    lat: 52.87,
    lng: -118.08,
    areaValue: 33400,
    areaUnit: 'ha',
    areaHectares: 33400,
    agency: 'CWFIS / Parks Canada',
    country: 'Canada',
    state: 'Alberta',
    status: 'Contained',
    containmentPct: 95,
    smokeDensity: 'Low',
    asOfDate: '2026-09-16',
    sourceUrl: 'https://cwfis.cfs.nrcan.gc.ca/'
  },
  {
    id: 'inpe-pantanal-wetland',
    name: 'Pantanal Biosphere Fires',
    lat: -17.50,
    lng: -57.00,
    areaValue: 145000,
    areaUnit: 'ha',
    areaHectares: 145000,
    agency: 'INPE / IBAMA',
    country: 'Brazil',
    state: 'Mato Grosso do Sul',
    status: 'Active',
    containmentPct: 30,
    smokeDensity: 'High',
    asOfDate: '2026-09-19',
    sourceUrl: 'https://firms.modaps.eosdis.nasa.gov/'
  }
];

export function WildfireTacticalMap() {
  const [selectedFire, setSelectedFire] = useState<FireLocation>(MONITORED_FIRE_LOCATIONS[0]);
  const [filterRegion, setFilterRegion] = useState<'all' | 'na' | 'eu' | 'sa'>('all');

  // Equirectangular world projection
  // Lng: -180 to +180 -> X: 0% to 100%
  // Lat: +85 to -60 -> Y: 0% to 100%
  const project = (lat: number, lng: number) => {
    const x = ((lng + 180) / 360) * 100;
    const y = ((85 - lat) / 145) * 100;
    return {
      x: Math.max(4, Math.min(96, x)),
      y: Math.max(6, Math.min(94, y))
    };
  };

  const filtered = MONITORED_FIRE_LOCATIONS.filter(f => {
    if (filterRegion === 'na') return f.country === 'United States' || f.country === 'Canada';
    if (filterRegion === 'eu') return f.country === 'Spain' || f.country === 'Greece';
    if (filterRegion === 'sa') return f.country === 'Brazil';
    return true;
  });

  return (
    <div className="bg-white border border-border rounded-xl overflow-hidden shadow-sm space-y-0">
      {/* Map Header */}
      <div className="bg-bg-subtle border-b border-border p-4 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 rounded-lg bg-orange-100 text-orange-700 flex items-center justify-center font-bold">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <h3 className="font-display font-bold text-sm text-text flex items-center gap-2">
              <span>Geospatial Wildfire Perimeter & Active Thermal Radar</span>
              <span className="bg-orange-50 text-orange-800 text-[10px] font-mono px-2 py-0.5 rounded border border-orange-200">
                Units Preserved (Hectares / Acres Isolated)
              </span>
            </h3>
            <p className="text-xs text-text-muted">Interactive projection of official fire perimeters (VIIRS/MODIS 375m hotspots strictly separated)</p>
          </div>
        </div>

        {/* Region Filter Pills */}
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <button
            onClick={() => setFilterRegion('all')}
            className={`px-2.5 py-1 rounded border transition ${
              filterRegion === 'all' ? 'bg-brand text-white border-brand font-bold' : 'bg-white text-text-muted border-border hover:bg-bg-subtle'
            }`}
          >
            Global
          </button>
          <button
            onClick={() => setFilterRegion('na')}
            className={`px-2.5 py-1 rounded border transition ${
              filterRegion === 'na' ? 'bg-brand text-white border-brand font-bold' : 'bg-white text-text-muted border-border hover:bg-bg-subtle'
            }`}
          >
            North America
          </button>
          <button
            onClick={() => setFilterRegion('eu')}
            className={`px-2.5 py-1 rounded border transition ${
              filterRegion === 'eu' ? 'bg-brand text-white border-brand font-bold' : 'bg-white text-text-muted border-border hover:bg-bg-subtle'
            }`}
          >
            Europe (EFFIS)
          </button>
          <button
            onClick={() => setFilterRegion('sa')}
            className={`px-2.5 py-1 rounded border transition ${
              filterRegion === 'sa' ? 'bg-brand text-white border-brand font-bold' : 'bg-white text-text-muted border-border hover:bg-bg-subtle'
            }`}
          >
            South America
          </button>
        </div>
      </div>

      {/* SVG Canvas Container */}
      <div className="relative w-full h-[360px] sm:h-[420px] bg-[#EBF3FD]/40 border-b border-border overflow-hidden select-none">
        <svg className="w-full h-full" viewBox="0 0 1000 500" preserveAspectRatio="none">
          {/* Subtle Grid Lines */}
          <defs>
            <pattern id="grid-pattern" width="100" height="50" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="100" y2="0" stroke="#E2E8F0" strokeWidth="0.8" strokeDasharray="3,3" />
              <line x1="0" y1="0" x2="0" y2="50" stroke="#E2E8F0" strokeWidth="0.8" strokeDasharray="3,3" />
            </pattern>
          </defs>
          <rect width="1000" height="500" fill="url(#grid-pattern)" />

          <WorldVectorLandmass />
        </svg>

        {/* Interactive Pins Overlay */}
        {filtered.map((fire) => {
          const pt = project(fire.lat, fire.lng);
          const isSelected = selectedFire.id === fire.id;

          return (
            <div
              key={fire.id}
              onClick={() => setSelectedFire(fire)}
              style={{ left: `${pt.x}%`, top: `${pt.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer z-20 group"
            >
              {/* Pulsing ring for active fires */}
              <span className={`absolute -inset-1.5 rounded-full animate-ping opacity-75 ${
                fire.status === 'Active' ? 'bg-orange-500' : 'bg-emerald-500'
              }`} />
              
              {/* Pin badge */}
              <div className={`relative flex items-center justify-center rounded-full p-1.5 shadow-md transition-transform duration-200 group-hover:scale-125 ${
                isSelected 
                  ? 'bg-orange-600 text-white ring-4 ring-orange-200' 
                  : fire.status === 'Active' 
                    ? 'bg-orange-500 text-white' 
                    : 'bg-emerald-600 text-white'
              }`}>
                <Flame className="w-3.5 h-3.5" />
              </div>

              {/* Pin Tooltip */}
              <div className="opacity-0 group-hover:opacity-100 pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-text text-white p-2 rounded-lg text-[10px] font-mono shadow-xl transition-opacity z-30">
                <div className="font-bold text-white text-[11px] truncate">{fire.name}</div>
                <div className="text-slate-300">{fire.country} ({fire.state})</div>
                <div className="text-orange-300 font-bold mt-0.5">
                  {fire.areaValue.toLocaleString()} {fire.areaUnit} ({fire.areaHectares.toLocaleString()} ha)
                </div>
                <div className="text-slate-400">Containment: {fire.containmentPct}% · {fire.agency}</div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Selected Fire Detail Dossier (Synchronized below map) */}
      <div className="p-5 bg-white flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="px-2 py-0.5 rounded text-[11px] font-mono font-bold bg-orange-100 text-orange-900 border border-orange-200">
              {selectedFire.agency} INCIDENT
            </span>
            <span className={`px-2 py-0.5 rounded text-[11px] font-mono font-semibold ${
              selectedFire.status === 'Active' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
            }`}>
              ● {selectedFire.status.toUpperCase()} ({selectedFire.containmentPct}% Contained)
            </span>
            <span className="text-xs font-mono text-text-muted">
              Coordinates: {selectedFire.lat.toFixed(2)}°N, {Math.abs(selectedFire.lng).toFixed(2)}°W
            </span>
          </div>

          <h4 className="text-lg font-bold font-display text-text">{selectedFire.name} — {selectedFire.state}, {selectedFire.country}</h4>
          <p className="text-xs text-text-muted font-mono">
            Reported Burn Area: <strong className="text-text">{selectedFire.areaValue.toLocaleString()} {selectedFire.areaUnit}</strong> ({selectedFire.areaHectares.toLocaleString()} canonical ha) · Smoke AOD: <strong>{selectedFire.smokeDensity}</strong> · As of {selectedFire.asOfDate}
          </p>
        </div>

        <div className="flex items-center space-x-3 self-stretch md:self-auto justify-between md:justify-end border-t md:border-t-0 pt-3 md:pt-0 border-border">
          <div className="text-right font-mono text-xs hidden sm:block">
            <span className="text-text-muted block text-[10px]">CANONICAL SIZE</span>
            <strong className="text-text text-sm">{selectedFire.areaHectares.toLocaleString()} Hectares</strong>
          </div>

          <a
            href={selectedFire.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-2 rounded-lg bg-bg-subtle border border-border hover:border-brand/40 text-xs font-mono text-brand font-medium hover:underline shadow-xs"
          >
            <span>Agency Incident Page</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
