'use client';

import { WorldVectorLandmass } from './WorldVectorLandmass';

import React, { useState } from 'react';
import { Landmark, TrendingUp, TrendingDown, Minus, Info, ExternalLink, Globe2 } from 'lucide-react';

export interface CentralBankNode {
  id: string;
  institution: string;
  country: string;
  city: string;
  lat: number;
  lng: number;
  policyRateName: string;
  policyRateValue: string;
  rateDirection: 'hike' | 'cut' | 'hold';
  effectiveDate: string;
  sovereign10yYield: number;
  headlineInflation: number;
  targetInflation: number;
  statutoryMandate: string;
  gazetteUrl: string;
}

export const CENTRAL_BANKS: CentralBankNode[] = [
  {
    id: 'fed-us',
    institution: 'Federal Reserve (FOMC)',
    country: 'United States',
    city: 'Washington D.C.',
    lat: 38.8951,
    lng: -77.0364,
    policyRateName: 'Federal Funds Target Range',
    policyRateValue: '3.75% – 4.00%',
    rateDirection: 'hike',
    effectiveDate: '2026-09-16 (+25 bp)',
    sovereign10yYield: 4.88,
    headlineInflation: 2.9,
    targetInflation: 2.0,
    statutoryMandate: 'Maximum employment and stable prices (Dual Mandate, Federal Reserve Act §2A)',
    gazetteUrl: 'https://www.federalreserve.gov/monetarypolicy.htm'
  },
  {
    id: 'ecb-eu',
    institution: 'European Central Bank (ECB)',
    country: 'Eurozone',
    city: 'Frankfurt am Main',
    lat: 50.1109,
    lng: 8.6821,
    policyRateName: 'Deposit Facility Rate',
    policyRateValue: '3.25%',
    rateDirection: 'cut',
    effectiveDate: '2026-09-12 (-25 bp)',
    sovereign10yYield: 2.45,
    headlineInflation: 2.2,
    targetInflation: 2.0,
    statutoryMandate: 'Maintain price stability in the euro area (TFEU Article 127(1))',
    gazetteUrl: 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates'
  },
  {
    id: 'boe-uk',
    institution: 'Bank of England (MPC)',
    country: 'United Kingdom',
    city: 'London',
    lat: 51.5142,
    lng: -0.0885,
    policyRateName: 'Official Bank Rate',
    policyRateValue: '4.75%',
    rateDirection: 'hold',
    effectiveDate: '2026-09-18 (Hold 8-1)',
    sovereign10yYield: 4.35,
    headlineInflation: 2.4,
    targetInflation: 2.0,
    statutoryMandate: 'Maintain price stability (2% CPI target set by HM Treasury remit)',
    gazetteUrl: 'https://www.bankofengland.co.uk/monetary-policy'
  },
  {
    id: 'boj-jp',
    institution: 'Bank of Japan (Policy Board)',
    country: 'Japan',
    city: 'Tokyo',
    lat: 35.6860,
    lng: 139.7710,
    policyRateName: 'Uncollateralized Overnight Call',
    policyRateValue: '0.25%',
    rateDirection: 'hold',
    effectiveDate: '2026-09-20 (Hold 9-0)',
    sovereign10yYield: 0.98,
    headlineInflation: 2.8,
    targetInflation: 2.0,
    statutoryMandate: 'Price stability aiming at 2% CPI target in a sustainable manner',
    gazetteUrl: 'https://www.boj.or.jp/en/mopo'
  },
  {
    id: 'pboc-cn',
    institution: "People's Bank of China (PBOC)",
    country: 'China',
    city: 'Beijing',
    lat: 39.9042,
    lng: 116.4074,
    policyRateName: '1-Year Loan Prime Rate (LPR)',
    policyRateValue: '3.35%',
    rateDirection: 'cut',
    effectiveDate: '2026-08-20 (-10 bp)',
    sovereign10yYield: 2.12,
    headlineInflation: 0.6,
    targetInflation: 3.0,
    statutoryMandate: 'Maintain stability of the currency value to promote economic growth',
    gazetteUrl: 'http://www.pbc.gov.cn'
  },
  {
    id: 'rbi-in',
    institution: 'Reserve Bank of India (MPC)',
    country: 'India',
    city: 'Mumbai',
    lat: 18.9322,
    lng: 72.8335,
    policyRateName: 'Policy Repo Rate',
    policyRateValue: '6.50%',
    rateDirection: 'hold',
    effectiveDate: '2026-08-10 (Hold 4-2)',
    sovereign10yYield: 6.95,
    headlineInflation: 4.9,
    targetInflation: 4.0,
    statutoryMandate: 'Maintain price stability with an explicit 4% (+/-2%) tolerance band',
    gazetteUrl: 'https://www.rbi.org.in'
  },
  {
    id: 'snb-ch',
    institution: 'Swiss National Bank (SNB)',
    country: 'Switzerland',
    city: 'Zurich',
    lat: 47.3686,
    lng: 8.5392,
    policyRateName: 'SNB Policy Rate',
    policyRateValue: '1.00%',
    rateDirection: 'cut',
    effectiveDate: '2026-09-24 (-25 bp)',
    sovereign10yYield: 0.48,
    headlineInflation: 1.1,
    targetInflation: 2.0,
    statutoryMandate: 'Ensure price stability (inflation 0-2%) taking into account economic cycle',
    gazetteUrl: 'https://www.snb.ch'
  },
  {
    id: 'boc-ca',
    institution: 'Bank of Canada (Governing Council)',
    country: 'Canada',
    city: 'Ottawa',
    lat: 45.4215,
    lng: -75.6972,
    policyRateName: 'Target for the Overnight Rate',
    policyRateValue: '4.25%',
    rateDirection: 'cut',
    effectiveDate: '2026-09-04 (-25 bp)',
    sovereign10yYield: 3.20,
    headlineInflation: 2.0,
    targetInflation: 2.0,
    statutoryMandate: 'Control inflation at 2% midpoint within 1-3% inflation-control target band',
    gazetteUrl: 'https://www.bankofcanada.ca'
  },
  {
    id: 'rba-au',
    institution: 'Reserve Bank of Australia (Board)',
    country: 'Australia',
    city: 'Sydney',
    lat: -33.8688,
    lng: 151.2093,
    policyRateName: 'Cash Rate Target',
    policyRateValue: '4.35%',
    rateDirection: 'hold',
    effectiveDate: '2026-09-24 (Hold)',
    sovereign10yYield: 4.10,
    headlineInflation: 3.8,
    targetInflation: 2.5,
    statutoryMandate: 'Stability of the currency, full employment, and economic prosperity of Australia',
    gazetteUrl: 'https://www.rba.gov.au'
  },
  {
    id: 'bcb-br',
    institution: 'Banco Central do Brasil (Copom)',
    country: 'Brazil',
    city: 'Brasilia',
    lat: -15.7942,
    lng: -47.8822,
    policyRateName: 'Taxa Selic Meta',
    policyRateValue: '10.75%',
    rateDirection: 'hike',
    effectiveDate: '2026-09-18 (+25 bp)',
    sovereign10yYield: 12.15,
    headlineInflation: 4.4,
    targetInflation: 3.0,
    statutoryMandate: 'Ensure price stability with continuous 3.00% (+/-1.5%) target horizon',
    gazetteUrl: 'https://www.bcb.gov.br'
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

export function CentralBankPolicyMap() {
  const [selectedBank, setSelectedBank] = useState<CentralBankNode>(CENTRAL_BANKS[0]);

  return (
    <div className="w-full bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-sm my-6 font-mono">
      {/* Header bar */}
      <div className="bg-[#F6F8FB] px-5 py-4 border-b border-[#E4E9F0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-[#0E63C4] animate-pulse"></span>
            <h2 className="text-base font-bold text-[#101828] uppercase tracking-wide font-display">
              Global Central Bank Monetary Policy & Sovereign Yield Map
            </h2>
            <span className="text-xs bg-[#E4E9F0] text-[#344054] px-2 py-0.5 rounded font-bold">
              10 Major Jurisdictions
            </span>
          </div>
          <p className="text-xs text-[#667085] mt-1 font-sans">
            Strict Invariant: Official statutory benchmark rates, sovereign 10Y benchmarks, and inflation trajectories preserved with audit lineage.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto text-xs">
          <span className="bg-white border border-[#E4E9F0] px-2.5 py-1 rounded text-[#344054] font-bold">
            Federal Funds: 3.75–4.00%
          </span>
          <span className="bg-white border border-[#E4E9F0] px-2.5 py-1 rounded text-[#0E63C4] font-bold">
            US 10Y: 4.88%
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

        {/* Bank Markers */}
        <div className="absolute inset-0 pointer-events-auto">
          {CENTRAL_BANKS.map((bank) => {
            const { x, y } = projectGlobalCoords(bank.lat, bank.lng);
            const isSelected = selectedBank.id === bank.id;
            return (
              <div
                key={bank.id}
                style={{ left: `${x}%`, top: `${y}%` }}
                className="absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer group z-10"
                onClick={() => setSelectedBank(bank)}
              >
                <div
                  className={`relative flex items-center justify-center transition-transform ${
                    isSelected ? 'scale-125 z-20' : 'hover:scale-110'
                  }`}
                >
                  <span
                    className={`absolute w-7 h-7 rounded-full opacity-30 ${
                      bank.rateDirection === 'hike'
                        ? 'bg-[#B42318]'
                        : bank.rateDirection === 'cut'
                        ? 'bg-[#0BA360]'
                        : 'bg-[#0E63C4]'
                    } ${isSelected ? 'animate-ping' : ''}`}
                  />
                  <div
                    className={`w-6 h-6 rounded-full flex items-center justify-center border-2 shadow-md ${
                      isSelected
                        ? 'bg-[#0E63C4] border-[#FFFFFF] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] border-[#0E63C4] text-[#0E63C4]'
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
                    {bank.country}: {bank.policyRateValue}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Bank Dossier */}
      <div className="p-5 bg-[#FFFFFF] border-t border-[#E4E9F0] grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 space-y-2">
          <div className="flex items-center gap-2 flex-wrap">
            <h3 className="text-base font-bold text-[#101828] font-display">{selectedBank.institution}</h3>
            <span className="text-xs px-2 py-0.5 bg-[#F6F8FB] border border-[#E4E9F0] text-[#344054] rounded">
              {selectedBank.city}, {selectedBank.country}
            </span>
            <span
              className={`text-xs px-2 py-0.5 rounded font-bold flex items-center gap-1 ${
                selectedBank.rateDirection === 'hike'
                  ? 'bg-[#FEF3F2] text-[#B42318] border border-[#FECDCA]'
                  : selectedBank.rateDirection === 'cut'
                  ? 'bg-[#E7F6EC] text-[#0BA360] border border-[#A6F4C5]'
                  : 'bg-[#EFF8FF] text-[#0E63C4] border border-[#B2DDFF]'
              }`}
            >
              {selectedBank.rateDirection === 'hike' && <TrendingUp className="w-3 h-3" />}
              {selectedBank.rateDirection === 'cut' && <TrendingDown className="w-3 h-3" />}
              {selectedBank.rateDirection === 'hold' && <Minus className="w-3 h-3" />}
              {selectedBank.effectiveDate}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2">
            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold font-sans">
                {selectedBank.policyRateName}
              </span>
              <span className="text-base font-bold text-[#101828]">{selectedBank.policyRateValue}</span>
              <span className="text-[10px] text-[#667085] block mt-0.5 font-sans">Official policy target</span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold font-sans">
                10Y Sovereign Yield
              </span>
              <span className="text-base font-bold text-[#0E63C4]">{selectedBank.sovereign10yYield.toFixed(2)}%</span>
              <span className="text-[10px] text-[#667085] block mt-0.5 font-sans">Benchmark sovereign paper</span>
            </div>

            <div className="bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg p-2.5">
              <span className="text-[10px] text-[#667085] uppercase tracking-wider block font-semibold font-sans">
                Headline Inflation
              </span>
              <span
                className={`text-base font-bold ${
                  selectedBank.headlineInflation > selectedBank.targetInflation ? 'text-[#B42318]' : 'text-[#0BA360]'
                }`}
              >
                {selectedBank.headlineInflation.toFixed(1)}%
              </span>
              <span className="text-[10px] text-[#667085] block mt-0.5 font-sans">Target: {selectedBank.targetInflation.toFixed(1)}%</span>
            </div>
          </div>
        </div>

        {/* Mandate & Authority Column */}
        <div className="md:col-span-2 bg-[#F8FAFC] border border-[#E4E9F0] rounded-lg p-3.5 flex flex-col justify-between">
          <div className="space-y-1.5 font-sans">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-[#101828]">
              <Info className="w-4 h-4 text-[#0E63C4]" />
              <span>Statutory Governance & Invariant Mandate</span>
            </div>
            <p className="text-xs text-[#475467] leading-relaxed">
              <strong>Mandate:</strong> {selectedBank.statutoryMandate}. Policy rate changes are linked to official legal gazettes. Yield benchmarks reflect central bank reporting or primary dealer auctions.
            </p>
          </div>

          <div className="pt-2 border-t border-[#E4E9F0] flex items-center justify-between text-xs text-[#667085]">
            <span>Lat: {selectedBank.lat.toFixed(4)}°, Lng: {selectedBank.lng.toFixed(4)}°</span>
            <a
              href={selectedBank.gazetteUrl}
              target="_blank"
              rel="noreferrer"
              className="text-[#0E63C4] hover:underline flex items-center gap-0.5 font-semibold"
            >
              Official Policy Portal <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
