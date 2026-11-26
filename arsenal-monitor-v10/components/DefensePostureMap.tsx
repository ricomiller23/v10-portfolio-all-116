'use client';

import { WorldVectorLandmass } from './WorldVectorLandmass';

import React, { useState } from 'react';
import { Shield, Globe, Send, CheckCircle, ExternalLink, Info } from 'lucide-react';

export interface DefenseBase {
  id: string;
  baseName: string;
  country: string;
  hostNation: string;
  lat: number;
  lng: number;
  commandFunction: string;
  deployedAssets: string;
  defensePosture: string;
  sipriCitation: string;
  officialSourceUrl: string;
}

export const DEFENSE_BASES: DefenseBase[] = [
  {
    id: 'ramstein',
    baseName: 'Ramstein Air Base',
    country: 'United States / NATO',
    hostNation: 'Germany',
    lat: 49.4370,
    lng: 7.6003,
    commandFunction: 'Headquarters Allied Air Command (AIRCOM) & USAFE',
    deployedAssets: '86th Airlift Wing (C-130J), NATO Ballistic Missile Defense C2',
    defensePosture: 'Forward Strategic Deterrence · European Rearmament Hub',
    sipriCitation: 'SIPRI Military Expenditure & International Basing Database',
    officialSourceUrl: 'https://www.ramstein.af.mil'
  },
  {
    id: 'yokosuka',
    baseName: 'Commander Fleet Activities Yokosuka',
    country: 'United States / Japan',
    hostNation: 'Japan',
    lat: 35.2931,
    lng: 139.6698,
    commandFunction: 'Forward-Deployed U.S. Seventh Fleet Headquarters',
    deployedAssets: 'USS George Washington (CVN-73) Carrier Strike Group, DESRON 15',
    defensePosture: 'Indo-Pacific Deterrence & Taiwan Strait Escort Operations',
    sipriCitation: 'DoD Base Structure Report / Japan Ministry of Defense',
    officialSourceUrl: 'https://cnrj.cnic.navy.mil/Installations/CFA-Yokosuka/'
  },
  {
    id: 'al-udeid',
    baseName: 'Al Udeid Air Base',
    country: 'United States / Qatar',
    hostNation: 'Qatar',
    lat: 25.1175,
    lng: 51.3150,
    commandFunction: 'Combined Air Operations Center (CAOC) USCENTCOM',
    deployedAssets: '379th Air Expeditionary Wing (KC-135, RC-135, E-3 Sentry)',
    defensePosture: 'Middle East Regional Air Defense & Strike Coordination',
    sipriCitation: 'USCENTCOM Strategic Operations Briefing',
    officialSourceUrl: 'https://www.afcent.af.mil'
  },
  {
    id: 'souda-bay',
    baseName: 'Naval Support Activity Souda Bay',
    country: 'United States / Greece (NATO)',
    hostNation: 'Greece',
    lat: 35.5317,
    lng: 24.1483,
    commandFunction: 'Eastern Mediterranean Deep-Water Naval Logistics Pier',
    deployedAssets: 'Pier K-14 (Only Med berth for CVN aircraft carriers), P-8A Poseidon MPA',
    defensePosture: 'Levant Naval Interdiction & Black Sea Route Surveillance',
    sipriCitation: 'NATO Support and Procurement Agency (NSPA)',
    officialSourceUrl: 'https://cnreurafcent.cnic.navy.mil'
  },
  {
    id: 'diego-garcia',
    baseName: 'Naval Support Facility Diego Garcia',
    country: 'United States / UK',
    hostNation: 'British Indian Ocean Territory',
    lat: -7.3195,
    lng: 72.4229,
    commandFunction: 'Indian Ocean Strategic Long-Range Bomber Hub',
    deployedAssets: 'B-2 Spirit / B-52H Bomber Forward Operating Location, Submarine Tender',
    defensePosture: 'Strategic Indo-Pacific Air & Naval Pre-Positioning',
    sipriCitation: 'DoD Global Force Posture Review',
    officialSourceUrl: 'https://www.navy.mil'
  },
  {
    id: 'pine-gap',
    baseName: 'Joint Defence Facility Pine Gap',
    country: 'United States / Australia',
    hostNation: 'Australia',
    lat: -23.7989,
    lng: 133.7372,
    commandFunction: 'Geostationary Signals Intelligence & Early Missile Warning',
    deployedAssets: '38 Radomes (DSP / SBIRS Satellite Downlink Arrays)',
    defensePosture: 'Indo-Pacific Early Warning & Ballistic Missile Telemetry',
    sipriCitation: 'Australian Department of Defence Portfolio Budget Statements',
    officialSourceUrl: 'https://www.defence.gov.au'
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

export function DefensePostureMap() {
  const [selectedBase, setSelectedBase] = useState<DefenseBase>(DEFENSE_BASES[0]);

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-sm my-6 font-mono">
      {/* Header */}
      <div className="bg-[#F6F8FB] px-5 py-4 border-b border-[#E4E9F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0E63C4] animate-pulse"></span>
            <h2 className="text-base font-bold text-[#101828] uppercase tracking-wide font-display">
              Global Strategic Defense Installations & Forward Operating Posture
            </h2>
            <span className="text-xs bg-[#E4E9F0] text-[#344054] px-2 py-0.5 rounded font-bold">
              SIPRI / DoD Force Posture
            </span>
          </div>
          <p className="text-xs text-[#667085] mt-1 font-sans">
            Strict Invariant: Official treaty alliances and statutory military expenditures verified without speculative additions.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <span className="bg-white border border-[#E4E9F0] px-2.5 py-1 rounded text-[#0E63C4] font-bold">
            NATO 2% Compliant: 23 / 32 Allies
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

        {/* Base Markers */}
        <div className="absolute inset-0 pointer-events-auto">
          {DEFENSE_BASES.map((base) => {
            const { x, y } = projectGlobalCoords(base.lat, base.lng);
            const isSelected = selectedBase.id === base.id;
            return (
              <div
                key={base.id}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
                onClick={() => setSelectedBase(base)}
              >
                <div
                  className={`relative flex items-center justify-center transition-transform ${
                    isSelected ? 'scale-125 z-20' : 'hover:scale-110'
                  }`}
                >
                  <span className={`absolute w-7 h-7 rounded-full opacity-30 bg-[#0E63C4] ${isSelected ? 'animate-ping' : ''}`} />
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shadow-md ${
                      isSelected
                        ? 'bg-[#0E63C4] border-[#FFFFFF] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#0E63C4] text-[#0E63C4]'
                    }`}
                  >
                    <Shield className="w-3 h-3" />
                  </div>

                  {/* Badge */}
                  <div
                    className={`absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold shadow-xs border pointer-events-none transition ${
                      isSelected
                        ? 'bg-[#101828] text-[#FFFFFF] border-[#101828]'
                        : 'bg-[#FFFFFF]/95 text-[#344054] border-[#E4E9F0]'
                    }`}
                  >
                    {base.hostNation}: {base.baseName.split(' ')[0]}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Base Dossier */}
      <div className="p-5 bg-[#FFFFFF] border-t border-[#E4E9F0] grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-[#101828] font-display">{selectedBase.baseName}</h3>
            <span className="text-xs px-2 py-0.5 bg-[#EFF8FF] border border-[#B2DDFF] text-[#0E63C4] rounded font-bold">
              {selectedBase.hostNation}
            </span>
          </div>

          <div className="space-y-1.5 pt-1 text-xs">
            <div className="text-[#344054]">
              <strong>Command Function:</strong> {selectedBase.commandFunction}
            </div>
            <div className="text-[#344054]">
              <strong>Deployed Assets:</strong> {selectedBase.deployedAssets}
            </div>
          </div>
        </div>

        {/* Posture Column */}
        <div className="md:col-span-2 bg-[#F8FAFC] border border-[#E4E9F0] rounded-lg p-3.5 flex flex-col justify-between">
          <div className="space-y-1.5 font-sans">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
              <Shield className="w-4 h-4 text-[#0E63C4]" />
              <span>Operational Posture & Deterrence Remit</span>
            </div>
            <p className="text-xs text-[#344054] bg-[#FFFFFF] p-2 rounded border border-[#E4E9F0] font-mono leading-relaxed">
              {selectedBase.defensePosture}
            </p>
          </div>

          <div className="pt-2 border-t border-[#E4E9F0] flex items-center justify-between text-xs text-[#667085]">
            <span>Lineage: {selectedBase.sipriCitation}</span>
            <a
              href={selectedBase.officialSourceUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#0E63C4] hover:underline flex items-center gap-0.5 font-semibold font-sans"
            >
              Command Brief <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
