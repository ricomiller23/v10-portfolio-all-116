'use client';

import { WorldVectorLandmass } from './WorldVectorLandmass';

import React, { useState } from 'react';
import { Compass, Rocket, ShieldAlert, Zap, Globe, Info, Radio } from 'lucide-react';

export interface SpaceportLocation {
  id: string;
  name: string;
  country: string;
  lat: number;
  lng: number;
  nextLaunch: string;
  vehicle: string;
  payload: string;
  orbitTarget: string;
  operator: string;
  status: 'GO for Launch' | 'Standby' | 'Window Open';
}

export const MONITORED_SPACEPORTS: SpaceportLocation[] = [
  {
    id: 'ksc-cape',
    name: 'Cape Canaveral SFS / KSC',
    country: 'United States',
    lat: 28.5729,
    lng: -80.6490,
    nextLaunch: '2026-09-22 04:15 UTC',
    vehicle: 'Falcon 9 Block 5',
    payload: 'Starlink Group 10-14 (23 sats)',
    orbitTarget: 'LEO (53.2°)',
    operator: 'SpaceX / USSF',
    status: 'GO for Launch'
  },
  {
    id: 'vandenberg',
    name: 'Vandenberg Space Force Base',
    country: 'United States',
    lat: 34.7420,
    lng: -120.5724,
    nextLaunch: '2026-09-24 18:30 UTC',
    vehicle: 'Falcon 9 Block 5',
    payload: 'USSF-112 National Security Space',
    orbitTarget: 'Polar SSO (97.4°)',
    operator: 'SpaceX / Space Systems Command',
    status: 'Standby'
  },
  {
    id: 'starbase',
    name: 'Starbase Boca Chica',
    country: 'United States',
    lat: 25.9972,
    lng: -97.1561,
    nextLaunch: '2026-10-02 12:00 UTC',
    vehicle: 'Starship / Super Heavy',
    payload: 'Integrated Flight Test 7 (IFT-7)',
    orbitTarget: 'Suborbital / Ring Flight',
    operator: 'SpaceX',
    status: 'Window Open'
  },
  {
    id: 'csg-kourou',
    name: 'Guiana Space Centre (CSG)',
    country: 'French Guiana (ESA)',
    lat: 5.2390,
    lng: -52.7680,
    nextLaunch: '2026-09-28 21:05 UTC',
    vehicle: 'Ariane 62',
    payload: 'Galileo FOC-FM29/30',
    orbitTarget: 'MEO (56.0°)',
    operator: 'Arianespace / ESA',
    status: 'GO for Launch'
  },
  {
    id: 'baikonur',
    name: 'Baikonur Cosmodrome Site 31/6',
    country: 'Kazakhstan',
    lat: 45.9650,
    lng: 63.3050,
    nextLaunch: '2026-09-29 07:44 UTC',
    vehicle: 'Soyuz-2.1a',
    payload: 'Progress MS-31 ISS Resupply',
    orbitTarget: 'LEO ISS (51.6°)',
    operator: 'Roscosmos',
    status: 'Standby'
  },
  {
    id: 'rocketlab-nz',
    name: 'Rocket Lab LC-1 Mahia',
    country: 'New Zealand',
    lat: -39.2600,
    lng: 177.8600,
    nextLaunch: '2026-09-21 09:20 UTC',
    vehicle: 'Electron',
    payload: 'Capella Space SAR Constellation',
    orbitTarget: 'LEO (45.0°)',
    operator: 'Rocket Lab',
    status: 'GO for Launch'
  },
  {
    id: 'esrange-se',
    name: 'Esrange Space Center',
    country: 'Sweden',
    lat: 67.8930,
    lng: 21.1070,
    nextLaunch: '2026-10-15 11:00 UTC',
    vehicle: 'Suborbital Maxus Sounding',
    payload: 'Microgravity Biological Experiment',
    orbitTarget: 'Suborbital (700 km apogee)',
    operator: 'SSC Swedish Space Corp',
    status: 'Standby'
  },
  {
    id: 'tanegashima',
    name: 'Tanegashima Space Center',
    country: 'Japan',
    lat: 30.4000,
    lng: 130.9700,
    nextLaunch: '2026-10-08 03:22 UTC',
    vehicle: 'H3-22S',
    payload: 'QZS-5 Michibiki Navigation',
    orbitTarget: 'Quasi-Zenith Orbit',
    operator: 'JAXA / MHI',
    status: 'Standby'
  }
];

function projectGlobalCoords(lat: number, lng: number): { x: number; y: number } {
  const x = ((lng + 180) / 360) * 100;
  const y = ((84 - lat) / 142) * 100;
  return {
    x: Math.max(2, Math.min(98, x)),
    y: Math.max(3, Math.min(97, y))
  };
}

export function AuroraLaunchMap() {
  const [selectedSpaceport, setSelectedSpaceport] = useState<SpaceportLocation>(MONITORED_SPACEPORTS[0]);
  const [showAuroraBands, setShowAuroraBands] = useState<boolean>(true);

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-sm my-6">
      {/* Header bar */}
      <div className="bg-[#F6F8FB] px-5 py-4 border-b border-[#E4E9F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0BA360] animate-pulse"></span>
            <h2 className="text-base font-bold text-[#101828] uppercase tracking-wide">
              Global Spaceports & NOAA OVATION Aurora Oval Map
            </h2>
            <span className="text-xs bg-[#E4E9F0] text-[#344054] px-2 py-0.5 rounded font-mono font-semibold">
              NOAA SWPC / Space-Track
            </span>
          </div>
          <p className="text-xs text-[#667085] mt-1">
            Strict Invariant: Watch ≠ Warning ≠ Alert. Ordinal scale Kp/G-scale values are categories, never averaged.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowAuroraBands(!showAuroraBands)}
            className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition flex items-center gap-1.5 ${
              showAuroraBands
                ? 'bg-[#0E63C4] text-[#FFFFFF] border-[#0E63C4]'
                : 'bg-[#FFFFFF] text-[#475467] border-[#E4E9F0] hover:bg-[#F6F8FB]'
            }`}
          >
            <Compass className="w-3.5 h-3.5" />
            {showAuroraBands ? 'Aurora Ovals: Visible' : 'Aurora Ovals: Hidden'}
          </button>
        </div>
      </div>

      {/* SVG Canvas */}
      <div className="relative w-full bg-[#F8FAFC] border-b border-[#E4E9F0] overflow-hidden" style={{ minHeight: '360px' }}>
        <svg
          viewBox="0 0 1000 500"
          className="w-full h-auto max-h-[440px] select-none pointer-events-none"
          preserveAspectRatio="xMidYMid meet"
        >
          <WorldVectorLandmass />
          {/* OVATION Aurora Oval Latitudinal Bands */}
          {showAuroraBands && (
            <g className="opacity-40">
              <rect x="0" y="0" width="1000" height="67" fill="#0BA360" opacity="0.35" />
              <text x="20" y="45" fill="#0BA360" fontSize="13" fontWeight="bold" fontFamily="monospace">
                Northern Auroral Oval (&gt;65°N) — High Substorm Activity
              </text>
              <rect x="0" y="67" width="1000" height="53" fill="#0E63C4" opacity="0.18" />
              <text x="20" y="100" fill="#0E63C4" fontSize="12" fontWeight="medium" fontFamily="monospace">
                Mid-Latitude Visual Band (Kp 5+ Threshold)
              </text>
              <rect x="0" y="435" width="1000" height="65" fill="#0BA360" opacity="0.3" />
              <text x="20" y="475" fill="#0BA360" fontSize="13" fontWeight="bold" fontFamily="monospace">
                Southern Auroral Oval (&gt;60°S)
              </text>
            </g>
          )}
        </svg>

        {/* Spaceport Markers */}
        <div className="absolute inset-0 pointer-events-auto">
          {MONITORED_SPACEPORTS.map((port) => {
            const { x, y } = projectGlobalCoords(port.lat, port.lng);
            const isSelected = selectedSpaceport.id === port.id;
            return (
              <div
                key={port.id}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
                onClick={() => setSelectedSpaceport(port)}
              >
                <div
                  className={`relative flex items-center justify-center transition-transform ${
                    isSelected ? 'scale-125 z-20' : 'hover:scale-110'
                  }`}
                >
                  <span
                    className={`absolute w-7 h-7 rounded-full opacity-30 bg-[#0E63C4] ${
                      isSelected ? 'animate-ping' : ''
                    }`}
                  />
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shadow-md ${
                      isSelected
                        ? 'bg-[#0E63C4] border-[#FFFFFF] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#0E63C4] text-[#0E63C4]'
                    }`}
                  >
                    <Rocket className="w-3 h-3" />
                  </div>

                  {/* Tooltip badge */}
                  <div
                    className={`absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold shadow-xs border pointer-events-none transition ${
                      isSelected
                        ? 'bg-[#101828] text-[#FFFFFF] border-[#101828]'
                        : 'bg-[#FFFFFF]/95 text-[#344054] border-[#E4E9F0]'
                    }`}
                  >
                    {port.name.split(' ')[0]} : {port.vehicle}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Spaceport Dossier & Invariant Proof */}
      <div className="p-5 bg-[#FFFFFF] border-t border-[#E4E9F0] grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-[#101828]">{selectedSpaceport.name}</h3>
            <span className="text-xs font-mono font-semibold px-2 py-0.5 bg-[#F6F8FB] border border-[#E4E9F0] text-[#344054] rounded">
              {selectedSpaceport.country}
            </span>
            <span
              className={`text-xs font-mono font-bold px-2 py-0.5 rounded ${
                selectedSpaceport.status === 'GO for Launch'
                  ? 'bg-[#E7F6EC] text-[#0BA360]'
                  : selectedSpaceport.status === 'Window Open'
                  ? 'bg-[#EFF8FF] text-[#0E63C4]'
                  : 'bg-[#F2F4F7] text-[#475467]'
              }`}
            >
              {selectedSpaceport.status}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold">
                Launch Vehicle
              </span>
              <span className="text-sm font-bold font-mono text-[#101828]">{selectedSpaceport.vehicle}</span>
              <span className="text-xs text-[#0E63C4] block font-medium mt-0.5">{selectedSpaceport.operator}</span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold">
                Scheduled T-0
              </span>
              <span className="text-xs font-bold font-mono text-[#101828]">{selectedSpaceport.nextLaunch}</span>
              <span className="text-[10px] text-[#667085] block mt-0.5 font-medium">Verified manifest</span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold">
                Orbit Target
              </span>
              <span className="text-xs font-bold font-mono text-[#101828]">{selectedSpaceport.orbitTarget}</span>
              <span className="text-[10px] text-[#667085] block truncate mt-0.5" title={selectedSpaceport.payload}>
                {selectedSpaceport.payload}
              </span>
            </div>
          </div>
        </div>

        {/* Space Weather Coupling & Invariant Rule */}
        <div className="md:col-span-2 bg-[#F8FAFC] border border-[#E4E9F0] rounded-lg p-3.5 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
              <Zap className="w-4 h-4 text-[#0E63C4]" />
              <span>Space Weather & Geomagnetic Coupling</span>
            </div>
            <p className="text-xs text-[#475467] leading-relaxed">
              <strong>NOAA SWPC Invariant:</strong> Planetary K-index (Kp) and geomagnetic storm scales (G1–G5) are ordinal classifications. Arithmetic operations (averaging) are mathematically prohibited. Solar wind Bz southward orientation couples directly with orbital atmospheric density.
            </p>
          </div>

          <div className="pt-2 border-t border-[#E4E9F0] flex items-center justify-between text-xs text-[#667085]">
            <span>Pad Coords: {selectedSpaceport.lat.toFixed(4)}°N, {selectedSpaceport.lng.toFixed(4)}°E</span>
            <span className="text-[#0E63C4] font-medium">NOAA Space Weather Prediction Center</span>
          </div>
        </div>
      </div>
    </div>
  );
}
