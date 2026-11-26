'use client';

import { WorldVectorLandmass } from './WorldVectorLandmass';

import React, { useState } from 'react';
import { Scale, ShieldAlert, FileText, Globe, Info, ExternalLink, AlertCircle } from 'lucide-react';

export interface SanctionsRegime {
  id: string;
  regimeName: string;
  authority: string;
  headquarters: string;
  lat: number;
  lng: number;
  activeDesignations: number;
  legalBasis: string;
  legalEffectQuote: string;
  breakdown: {
    individuals: number;
    entities: number;
    vessels: number;
    aircraft: number;
  };
  lastGazetteDate: string;
  officialGazetteUrl: string;
}

export const MONITORED_REGIMES: SanctionsRegime[] = [
  {
    id: 'ofac-us',
    regimeName: 'OFAC Specially Designated Nationals (SDN)',
    authority: 'US Department of the Treasury (OFAC)',
    headquarters: 'Washington D.C., USA',
    lat: 38.8977,
    lng: -77.0365,
    activeDesignations: 16840,
    legalBasis: 'IEEPA / Executive Orders 14024, 13818, 13224',
    legalEffectQuote: 'All property and interests in property of designated persons that are in the United States or in the possession or control of U.S. persons are blocked and must be reported.',
    breakdown: {
      individuals: 7420,
      entities: 8210,
      vessels: 840,
      aircraft: 370
    },
    lastGazetteDate: '2026-09-17',
    officialGazetteUrl: 'https://ofac.treasury.gov/specially-designated-nationals-list-data-formats-data-schemas'
  },
  {
    id: 'eu-fsd',
    regimeName: 'EU Consolidated Financial Sanctions (FSD)',
    authority: 'European External Action Service (EEAS) / DG FISMA',
    headquarters: 'Brussels, Belgium',
    lat: 50.8503,
    lng: 4.3517,
    activeDesignations: 4350,
    legalBasis: 'Council Regulation (EU) No 269/2014 & (CFSP) 2026/842',
    legalEffectQuote: 'All funds and economic resources belonging to, owned, held or controlled by any natural or legal persons, entities or bodies listed in Annex I shall be frozen.',
    breakdown: {
      individuals: 2480,
      entities: 1810,
      vessels: 45,
      aircraft: 15
    },
    lastGazetteDate: '2026-09-15',
    officialGazetteUrl: 'https://data.europa.eu/data/datasets/consolidated-list-of-persons-groups-and-entities-subject-to-eu-financial-sanctions'
  },
  {
    id: 'uk-ofsi',
    regimeName: 'UK Consolidated Sanctions List',
    authority: 'Office of Financial Sanctions Implementation (HM Treasury)',
    headquarters: 'London, United Kingdom',
    lat: 51.5033,
    lng: -0.1276,
    activeDesignations: 4890,
    legalBasis: 'Sanctions and Anti-Money Laundering Act 2018 (SAMLA)',
    legalEffectQuote: 'Financial institutions must not deal with funds or economic resources owned, held or controlled by a designated person, nor make funds or economic resources available.',
    breakdown: {
      individuals: 2680,
      entities: 2090,
      vessels: 82,
      aircraft: 38
    },
    lastGazetteDate: '2026-09-18',
    officialGazetteUrl: 'https://www.gov.uk/government/publications/financial-sanctions-consolidated-list-of-targets'
  },
  {
    id: 'un-sc',
    regimeName: 'UN Security Council Consolidated List',
    authority: 'United Nations Security Council Subsidiary Organs',
    headquarters: 'New York, United Nations',
    lat: 40.7489,
    lng: -73.9680,
    activeDesignations: 1045,
    legalBasis: 'UN Charter Chapter VII (Resolutions 1267, 1989, 2253, 1718)',
    legalEffectQuote: 'Member states shall freeze without delay the funds and other financial assets or economic resources of these individuals, groups, undertakings and entities.',
    breakdown: {
      individuals: 710,
      entities: 310,
      vessels: 25,
      aircraft: 0
    },
    lastGazetteDate: '2026-08-30',
    officialGazetteUrl: 'https://www.un.org/securitycouncil/content/un-sc-consolidated-list'
  },
  {
    id: 'mas-sg',
    regimeName: 'Monetary Authority of Singapore Targeted Sanctions',
    authority: 'Monetary Authority of Singapore (MAS)',
    headquarters: 'Singapore',
    lat: 1.2833,
    lng: 103.8500,
    activeDesignations: 285,
    legalBasis: 'Monetary Authority of Singapore Act 1970 / MAS Notice 655',
    legalEffectQuote: 'Financial institutions shall immediately freeze funds and financial assets owned or controlled by designated entities under the UN Security Council Act.',
    breakdown: {
      individuals: 120,
      entities: 165,
      vessels: 0,
      aircraft: 0
    },
    lastGazetteDate: '2026-09-01',
    officialGazetteUrl: 'https://www.mas.gov.sg'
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

export function SanctionsJurisdictionMap() {
  const [selectedRegime, setSelectedRegime] = useState<SanctionsRegime>(MONITORED_REGIMES[0]);

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-sm my-6">
      {/* Header bar */}
      <div className="bg-[#F6F8FB] px-5 py-4 border-b border-[#E4E9F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0E63C4] animate-pulse"></span>
            <h2 className="text-base font-bold text-[#101828] uppercase tracking-wide">
              Global Sanctions Authorities & Enforcing Jurisdictions Map
            </h2>
            <span className="text-xs bg-[#E4E9F0] text-[#344054] px-2 py-0.5 rounded font-mono font-semibold">
              OFAC / EU FSD / UK OFSI / UN
            </span>
          </div>
          <p className="text-xs text-[#667085] mt-1">
            Strict Invariant: A listing is an administrative measure, not a judicial conviction. Records are categorized by entity type and never summed as persons.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-xs font-mono font-bold bg-[#EFF8FF] text-[#0E63C4] border border-[#B2DDFF] px-2.5 py-1 rounded-md flex items-center gap-1.5">
            <Scale className="w-3.5 h-3.5" />
            Official Gazette Verbatim Text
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
          {/* Multilateral enforcement links */}
          <path d="M 290,140 Q 380,100 500,114" fill="none" stroke="#0E63C4" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.6" />
          <path d="M 500,114 Q 500,80 490,100" fill="none" stroke="#0E63C4" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.6" />
          <path d="M 500,114 Q 650,180 780,240" fill="none" stroke="#0E63C4" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.6" />
        </svg>

        {/* Regime Markers */}
        <div className="absolute inset-0 pointer-events-auto">
          {MONITORED_REGIMES.map((regime) => {
            const { x, y } = projectGlobalCoords(regime.lat, regime.lng);
            const isSelected = selectedRegime.id === regime.id;
            return (
              <div
                key={regime.id}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
                onClick={() => setSelectedRegime(regime)}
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
                    <Scale className="w-3 h-3" />
                  </div>

                  {/* Tooltip */}
                  <div
                    className={`absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold shadow-xs border pointer-events-none transition ${
                      isSelected
                        ? 'bg-[#101828] text-[#FFFFFF] border-[#101828]'
                        : 'bg-[#FFFFFF]/95 text-[#344054] border-[#E4E9F0]'
                    }`}
                  >
                    {regime.id.toUpperCase()}: {regime.activeDesignations.toLocaleString()}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Regime Dossier */}
      <div className="p-5 bg-[#FFFFFF] border-t border-[#E4E9F0] grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-[#101828]">{selectedRegime.regimeName}</h3>
            <span className="text-xs font-mono font-semibold px-2 py-0.5 bg-[#F6F8FB] border border-[#E4E9F0] text-[#344054] rounded">
              {selectedRegime.headquarters}
            </span>
          </div>

          <div className="grid grid-cols-4 gap-2 pt-2">
            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2 text-center">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold">
                Entities
              </span>
              <span className="text-sm font-bold font-mono text-[#101828]">
                {selectedRegime.breakdown.entities.toLocaleString()}
              </span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2 text-center">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold">
                Individuals
              </span>
              <span className="text-sm font-bold font-mono text-[#101828]">
                {selectedRegime.breakdown.individuals.toLocaleString()}
              </span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2 text-center">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold">
                Vessels
              </span>
              <span className="text-sm font-bold font-mono text-[#101828]">
                {selectedRegime.breakdown.vessels.toLocaleString()}
              </span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2 text-center">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold">
                Aircraft
              </span>
              <span className="text-sm font-bold font-mono text-[#101828]">
                {selectedRegime.breakdown.aircraft.toLocaleString()}
              </span>
            </div>
          </div>
        </div>

        {/* Legal Effect Quote & Invariant Column */}
        <div className="md:col-span-2 bg-[#F8FAFC] border border-[#E4E9F0] rounded-lg p-3.5 flex flex-col justify-between">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
              <FileText className="w-4 h-4 text-[#0E63C4]" />
              <span>Legal Effect & Authority Basis (Verbatim)</span>
            </div>
            <p className="text-xs text-[#344054] italic bg-[#FFFFFF] p-2 rounded border border-[#E4E9F0]">
              "{selectedRegime.legalEffectQuote}"
            </p>
          </div>

          <div className="pt-2 border-t border-[#E4E9F0] flex items-center justify-between text-xs text-[#667085]">
            <span>Statute: {selectedRegime.legalBasis}</span>
            <a
              href={selectedRegime.officialGazetteUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#0E63C4] hover:underline flex items-center gap-0.5 font-medium"
            >
              Gazette Link <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
