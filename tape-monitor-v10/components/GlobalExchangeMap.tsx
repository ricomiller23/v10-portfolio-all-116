'use client';

import { WorldVectorLandmass } from './WorldVectorLandmass';

import React, { useState } from 'react';
import { Activity, Landmark, TrendingUp, BarChart3, ExternalLink, Info } from 'lucide-react';

export interface ExchangeNode {
  id: string;
  name: string;
  city: string;
  country: string;
  lat: number;
  lng: number;
  primaryIndex: string;
  marketCapTrillionUsd: number;
  dailyTradingVolumeBillionUsd: number;
  sipTapeLatencyMicros: number;
  clearinghouse: string;
  officialGazetteUrl: string;
}

export const EXCHANGES: ExchangeNode[] = [
  {
    id: 'nyse-nasdaq',
    name: 'New York Stock Exchange / Nasdaq',
    city: 'New York',
    country: 'United States',
    lat: 40.7069,
    lng: -74.0089,
    primaryIndex: 'S&P 500 / Nasdaq Composite',
    marketCapTrillionUsd: 52.4,
    dailyTradingVolumeBillionUsd: 280,
    sipTapeLatencyMicros: 14.2,
    clearinghouse: 'DTCC / National Securities Clearing Corp (NSCC)',
    officialGazetteUrl: 'https://www.nyse.com'
  },
  {
    id: 'cme-chicago',
    name: 'CME Group (Chicago Board of Trade)',
    city: 'Chicago',
    country: 'United States',
    lat: 41.8789,
    lng: -87.6324,
    primaryIndex: 'SOFR Futures / E-mini S&P 500',
    marketCapTrillionUsd: 85.0,
    dailyTradingVolumeBillionUsd: 420,
    sipTapeLatencyMicros: 8.5,
    clearinghouse: 'CME Clearing (Derivatives DCO)',
    officialGazetteUrl: 'https://www.cmegroup.com'
  },
  {
    id: 'lse-london',
    name: 'London Stock Exchange Group (LSEG)',
    city: 'London',
    country: 'United Kingdom',
    lat: 51.5154,
    lng: -0.0988,
    primaryIndex: 'FTSE 100 / FTSE 250',
    marketCapTrillionUsd: 3.8,
    dailyTradingVolumeBillionUsd: 14.5,
    sipTapeLatencyMicros: 22.0,
    clearinghouse: 'LCH Ltd / SwapClear',
    officialGazetteUrl: 'https://www.londonstockexchange.com'
  },
  {
    id: 'xetra-frankfurt',
    name: 'Deutsche Börse (Xetra & Eurex)',
    city: 'Frankfurt am Main',
    country: 'Germany',
    lat: 50.1153,
    lng: 8.6732,
    primaryIndex: 'DAX 40 / Euro Stoxx 50',
    marketCapTrillionUsd: 2.4,
    dailyTradingVolumeBillionUsd: 8.2,
    sipTapeLatencyMicros: 18.4,
    clearinghouse: 'Eurex Clearing AG',
    officialGazetteUrl: 'https://www.deutsche-boerse.com'
  },
  {
    id: 'jpx-tokyo',
    name: 'Japan Exchange Group (Tokyo Stock Exchange)',
    city: 'Tokyo',
    country: 'Japan',
    lat: 35.6816,
    lng: 139.7770,
    primaryIndex: 'Nikkei 225 / TOPIX',
    marketCapTrillionUsd: 6.5,
    dailyTradingVolumeBillionUsd: 28.0,
    sipTapeLatencyMicros: 19.5,
    clearinghouse: 'Japan Securities Clearing Corporation (JSCC)',
    officialGazetteUrl: 'https://www.jpx.co.jp/english/'
  },
  {
    id: 'hkex-hongkong',
    name: 'Hong Kong Exchanges and Clearing (HKEX)',
    city: 'Hong Kong',
    country: 'Hong Kong / China',
    lat: 22.2833,
    lng: 114.1583,
    primaryIndex: 'Hang Seng Index / Stock Connect',
    marketCapTrillionUsd: 4.6,
    dailyTradingVolumeBillionUsd: 19.8,
    sipTapeLatencyMicros: 24.1,
    clearinghouse: 'Hong Kong Securities Clearing Company (HKSCC)',
    officialGazetteUrl: 'https://www.hkex.com.hk'
  },
  {
    id: 'sgx-singapore',
    name: 'Singapore Exchange (SGX Group)',
    city: 'Singapore',
    country: 'Singapore',
    lat: 1.2801,
    lng: 103.8509,
    primaryIndex: 'Straits Times Index / Iron Ore Derivatives',
    marketCapTrillionUsd: 0.75,
    dailyTradingVolumeBillionUsd: 3.5,
    sipTapeLatencyMicros: 16.8,
    clearinghouse: 'Central Depository (CDP) / SGX-DC',
    officialGazetteUrl: 'https://www.sgx.com'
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

export function GlobalExchangeMap() {
  const [selectedExchange, setSelectedExchange] = useState<ExchangeNode>(EXCHANGES[0]);

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-sm my-6 font-mono">
      {/* Header */}
      <div className="bg-[#F6F8FB] px-5 py-4 border-b border-[#E4E9F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0BA360] animate-pulse"></span>
            <h2 className="text-base font-bold text-[#101828] uppercase tracking-wide font-display">
              Global Financial Exchange Hubs & Consolidated Tape Map
            </h2>
            <span className="text-xs bg-[#E4E9F0] text-[#344054] px-2 py-0.5 rounded font-bold">
              SIFMA / WFE / SIP Telemetry
            </span>
          </div>
          <p className="text-xs text-[#667085] mt-1 font-sans">
            Strict Invariant: Official exchange trade timestamps and registered clearinghouse counterparties isolated from OTC dark pools.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <span className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-2.5 py-1 rounded font-bold">
            SIP Latency: 14.2 µs
          </span>
          <span className="bg-white border border-[#E4E9F0] px-2.5 py-1 rounded text-[#0E63C4] font-bold">
            S&P 500: Active Close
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
          {/* Inter-exchange fiber routes */}
          <path d="M 280,150 Q 400,100 500,114" fill="none" stroke="#0BA360" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.7" />
          <path d="M 500,114 Q 650,140 888,170" fill="none" stroke="#0BA360" strokeWidth="1.8" strokeDasharray="4 4" opacity="0.7" />
        </svg>

        {/* Exchange Markers */}
        <div className="absolute inset-0 pointer-events-auto">
          {EXCHANGES.map((exch) => {
            const { x, y } = projectGlobalCoords(exch.lat, exch.lng);
            const isSelected = selectedExchange.id === exch.id;
            return (
              <div
                key={exch.id}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
                onClick={() => setSelectedExchange(exch)}
              >
                <div
                  className={`relative flex items-center justify-center transition-transform ${
                    isSelected ? 'scale-125 z-20' : 'hover:scale-110'
                  }`}
                >
                  <span className={`absolute w-7 h-7 rounded-full opacity-30 bg-[#0BA360] ${isSelected ? 'animate-ping' : ''}`} />
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shadow-md ${
                      isSelected
                        ? 'bg-[#0BA360] border-[#FFFFFF] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#0BA360] text-[#0BA360]'
                    }`}
                  >
                    <Landmark className="w-3 h-3" />
                  </div>

                  {/* Badge */}
                  <div
                    className={`absolute top-7 left-1/2 -translate-x-1/2 whitespace-nowrap px-1.5 py-0.5 rounded text-[10px] font-mono font-semibold shadow-xs border pointer-events-none transition ${
                      isSelected
                        ? 'bg-[#101828] text-[#FFFFFF] border-[#101828]'
                        : 'bg-[#FFFFFF]/95 text-[#344054] border-[#E4E9F0]'
                    }`}
                  >
                    {exch.city}: ${exch.marketCapTrillionUsd}T
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Exchange Dossier */}
      <div className="p-5 bg-[#FFFFFF] border-t border-[#E4E9F0] grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-[#101828] font-display">{selectedExchange.name}</h3>
            <span className="text-xs px-2 py-0.5 bg-[#E7F6EC] border border-[#A6F4C5] text-[#0BA360] rounded font-bold">
              {selectedExchange.city}, {selectedExchange.country}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold font-sans">
                Market Cap
              </span>
              <span className="text-base font-bold text-[#101828]">${selectedExchange.marketCapTrillionUsd} Trillion</span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold font-sans">
                Daily Turnover
              </span>
              <span className="text-base font-bold text-[#0E63C4]">${selectedExchange.dailyTradingVolumeBillionUsd}B / day</span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold font-sans">
                SIP Latency
              </span>
              <span className="text-base font-bold text-[#0BA360]">{selectedExchange.sipTapeLatencyMicros} µs</span>
            </div>
          </div>
        </div>

        {/* Clearing & Governance */}
        <div className="md:col-span-2 bg-[#F8FAFC] border border-[#E4E9F0] rounded-lg p-3.5 flex flex-col justify-between">
          <div className="space-y-1.5 font-sans">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
              <Activity className="w-4 h-4 text-[#0BA360]" />
              <span>Registered Central Counterparty (CCP) Clearinghouse</span>
            </div>
            <p className="text-xs text-[#344054] bg-[#FFFFFF] p-2 rounded border border-[#E4E9F0] font-mono leading-relaxed">
              <strong>Clearing Entity:</strong> {selectedExchange.clearinghouse}. Benchmark Index: {selectedExchange.primaryIndex}.
            </p>
          </div>

          <div className="pt-2 border-t border-[#E4E9F0] flex items-center justify-between text-xs text-[#667085]">
            <span>Lat: {selectedExchange.lat.toFixed(4)}°, Lng: {selectedExchange.lng.toFixed(4)}°</span>
            <a
              href={selectedExchange.officialGazetteUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#0E63C4] hover:underline flex items-center gap-0.5 font-semibold font-sans"
            >
              Exchange Disclosures <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
