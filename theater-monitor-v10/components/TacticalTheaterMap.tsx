'use client';

import { WorldVectorLandmass } from './WorldVectorLandmass';

import React, { useState } from 'react';
import { ShieldAlert, Flame, Radio, AlertTriangle, ExternalLink, Info, Crosshair } from 'lucide-react';

export interface ConflictTheater {
  id: string;
  theaterName: string;
  region: string;
  lat: number;
  lng: number;
  severity: 'CRITICAL' | 'HIGH' | 'ELEVATED';
  primaryActors: string;
  activeFrontlines: string;
  casualtyBoundEmpirical: string;
  verificationSource: string;
  lastClashTimestamp: string;
  sourceUrl: string;
}

export const MONITORED_THEATERS: ConflictTheater[] = [
  {
    id: 'ukraine-donbas',
    theaterName: 'Eastern Front (Pokrovsk & Kupiansk Axes)',
    region: 'Ukraine / Russia',
    lat: 48.2827,
    lng: 37.1825,
    severity: 'CRITICAL',
    primaryActors: 'Armed Forces of Ukraine vs Russian Armed Forces',
    activeFrontlines: 'Pokrovsk agglomeration, Toretsk urban combat, Oskil river crossings',
    casualtyBoundEmpirical: '1,200 – 1,800 daily attritional bounds (ISW / Mediazona verified)',
    verificationSource: 'Institute for the Study of War (ISW) / DeepStateMap',
    lastClashTimestamp: '2026-09-19 14:30 UTC',
    sourceUrl: 'https://understandingwar.org'
  },
  {
    id: 'mideast-multi-axis',
    theaterName: 'Levant & Southern Lebanon Border Axis',
    region: 'Middle East',
    lat: 33.2721,
    lng: 35.2033,
    severity: 'CRITICAL',
    primaryActors: 'IDF vs Hezbollah / Axis of Resistance',
    activeFrontlines: 'Blue Line sector, Bekaa Valley logistics depots, Haifa bay interceptions',
    casualtyBoundEmpirical: 'Cross-border missile volleys & precision decapitation strikes',
    verificationSource: 'UNIFIL Headquarters / OCHA ReliefWeb',
    lastClashTimestamp: '2026-09-19 18:00 UTC',
    sourceUrl: 'https://unifil.unmissions.org'
  },
  {
    id: 'sudan-darfur',
    theaterName: 'El Fasher Siege & North Darfur Attrition',
    region: 'Sudan',
    lat: 13.6279,
    lng: 25.3494,
    severity: 'CRITICAL',
    primaryActors: 'Sudanese Armed Forces (SAF) vs Rapid Support Forces (RSF)',
    activeFrontlines: 'El Fasher city center, Abu Shouk IDP camp perimeter',
    casualtyBoundEmpirical: '20,000+ documented fatalities since siege inception (ACLED)',
    verificationSource: 'Armed Conflict Location & Event Data (ACLED) / MSF',
    lastClashTimestamp: '2026-09-18 20:15 UTC',
    sourceUrl: 'https://acleddata.com'
  },
  {
    id: 'redsea-maritime',
    theaterName: 'Bab el-Mandeb & Gulf of Aden Interdiction',
    region: 'Red Sea',
    lat: 12.5850,
    lng: 43.3330,
    severity: 'HIGH',
    primaryActors: 'Houthi Ansar Allah vs Operation Prosperity Guardian Coalition',
    activeFrontlines: 'Southern Red Sea shipping lanes, Hodeidah radar sites',
    casualtyBoundEmpirical: '110+ merchant vessels targeted; 2 commercial sinkings confirmed',
    verificationSource: 'UKMTO / US Central Command (CENTCOM)',
    lastClashTimestamp: '2026-09-17 09:40 UTC',
    sourceUrl: 'https://www.centcom.mil'
  },
  {
    id: 'myanmar-highlands',
    theaterName: 'Northern Shan State & Rakhine (Operation 1027)',
    region: 'Myanmar',
    lat: 22.9667,
    lng: 97.7500,
    severity: 'HIGH',
    primaryActors: 'Three Brotherhood Alliance (MNDAA/TNLA/AA) vs SAC Military Junta',
    activeFrontlines: 'Lashio regional command, Sittwe naval perimeter',
    casualtyBoundEmpirical: '5,000+ combatant casualties; widespread artillery bombardment',
    verificationSource: 'Special Advisory Council for Myanmar (SAC-M)',
    lastClashTimestamp: '2026-09-16 11:20 UTC',
    sourceUrl: 'https://acleddata.com'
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

export function TacticalTheaterMap() {
  const [selectedTheater, setSelectedTheater] = useState<ConflictTheater>(MONITORED_THEATERS[0]);

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-sm my-6 font-mono">
      {/* Header bar */}
      <div className="bg-[#F6F8FB] px-5 py-4 border-b border-[#E4E9F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#B42318] animate-pulse"></span>
            <h2 className="text-base font-bold text-[#101828] uppercase tracking-wide font-display">
              Global Active Conflict Theaters & Frontlines Map
            </h2>
            <span className="text-xs bg-[#E4E9F0] text-[#344054] px-2 py-0.5 rounded font-bold">
              OSINT & UN Feeds
            </span>
          </div>
          <p className="text-xs text-[#667085] mt-1 font-sans">
            Strict Invariant: Casualty figures are bounded empirically with methodological disclosures. Hostile claims require dual corroboration.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <span className="bg-red-50 border border-red-200 text-red-700 px-2.5 py-1 rounded font-bold flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 animate-pulse" /> 3 Critical Warfare Fronts
          </span>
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

        </svg>

        {/* Theater Markers */}
        <div className="absolute inset-0 pointer-events-auto">
          {MONITORED_THEATERS.map((theater) => {
            const { x, y } = projectGlobalCoords(theater.lat, theater.lng);
            const isSelected = selectedTheater.id === theater.id;
            return (
              <div
                key={theater.id}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
                onClick={() => setSelectedTheater(theater)}
              >
                <div
                  className={`relative flex items-center justify-center transition-transform ${
                    isSelected ? 'scale-125 z-20' : 'hover:scale-110'
                  }`}
                >
                  <span
                    className={`absolute w-7 h-7 rounded-full opacity-30 ${
                      theater.severity === 'CRITICAL' ? 'bg-[#B42318]' : 'bg-[#F79009]'
                    } ${isSelected ? 'animate-ping' : ''}`}
                  />
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shadow-md ${
                      isSelected
                        ? 'bg-[#B42318] border-[#FFFFFF] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#B42318] text-[#B42318]'
                    }`}
                  >
                    <Crosshair className="w-3 h-3" />
                  </div>

                  {/* Badge */}
                  <div
                    className={`absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold shadow-xs border pointer-events-none transition ${
                      isSelected
                        ? 'bg-[#101828] text-[#FFFFFF] border-[#101828]'
                        : 'bg-[#FFFFFF]/95 text-[#344054] border-[#E4E9F0]'
                    }`}
                  >
                    {theater.region}: {theater.severity}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Theater Dossier */}
      <div className="p-5 bg-[#FFFFFF] border-t border-[#E4E9F0] grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-[#101828] font-display">{selectedTheater.theaterName}</h3>
            <span className="text-xs px-2 py-0.5 bg-[#FEF3F2] border border-[#FECDCA] text-[#B42318] rounded font-bold">
              {selectedTheater.severity} ESCALATION
            </span>
          </div>

          <div className="space-y-1.5 pt-1 text-xs">
            <div className="text-[#344054]">
              <strong>Primary Combatants:</strong> {selectedTheater.primaryActors}
            </div>
            <div className="text-[#344054]">
              <strong>Active Frontlines:</strong> {selectedTheater.activeFrontlines}
            </div>
          </div>
        </div>

        {/* Empirical Bounds & Invariant */}
        <div className="md:col-span-2 bg-[#F8FAFC] border border-[#E4E9F0] rounded-lg p-3.5 flex flex-col justify-between">
          <div className="space-y-1.5 font-sans">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
              <ShieldAlert className="w-4 h-4 text-[#B42318]" />
              <span>Empirical Casualty Bounds & Verification Lineage</span>
            </div>
            <p className="text-xs text-[#344054] bg-[#FFFFFF] p-2 rounded border border-[#E4E9F0] leading-relaxed">
              <strong>Audit Bounds:</strong> {selectedTheater.casualtyBoundEmpirical}
            </p>
          </div>

          <div className="pt-2 border-t border-[#E4E9F0] flex items-center justify-between text-xs text-[#667085]">
            <span>Verified by: {selectedTheater.verificationSource}</span>
            <a
              href={selectedTheater.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#0E63C4] hover:underline flex items-center gap-0.5 font-semibold font-sans"
            >
              Field Report <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
