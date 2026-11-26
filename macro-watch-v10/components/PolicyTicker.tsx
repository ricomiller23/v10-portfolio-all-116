'use client';

import React from 'react';
import Link from 'next/link';

interface TickerItem {
  code: string;
  label: string;
  value: string;
  change?: string;
  isUp?: boolean;
  isDown?: boolean;
  subtext?: string;
  link: string;
}

const TICKER_ITEMS: TickerItem[] = [
  {
    code: 'FED',
    label: 'Fed Funds Target',
    value: '3.75–4.00%',
    change: '+25 bp',
    isUp: true,
    subtext: 'Hike 16 Sep · 12-0',
    link: '/central-banks'
  },
  {
    code: 'US10Y',
    label: 'US 10Y Benchmark',
    value: '5.00%',
    change: '+80 bp',
    isUp: true,
    subtext: 'Touched 5.0% 14 Sep',
    link: '/country/USA'
  },
  {
    code: 'ECB',
    label: 'ECB Deposit Facility',
    value: '3.25%',
    change: 'Hold',
    subtext: 'Next: 24 Oct 2026',
    link: '/central-banks'
  },
  {
    code: 'BOJ',
    label: 'Bank of Japan Policy',
    value: '0.25%',
    change: 'Hold',
    subtext: 'Normalisation path',
    link: '/central-banks'
  },
  {
    code: 'BOE',
    label: 'Bank of England Base',
    value: '5.00%',
    change: 'Hold',
    subtext: '8-1 Vote',
    link: '/central-banks'
  },
  {
    code: 'PBOC',
    label: 'PBoC 1Y LPR',
    value: '3.35%',
    change: 'Hold',
    subtext: 'Support measures',
    link: '/central-banks'
  },
  {
    code: 'SPX',
    label: 'S&P 500 Index',
    value: '7,747.71',
    change: '+13.2% YTD',
    isUp: true,
    subtext: '27 record closes',
    link: '/archive'
  },
  {
    code: 'TTF',
    label: 'EU Natural Gas (TTF)',
    value: '€78.95/MWh',
    change: '+24.6% MoM',
    isUp: true,
    subtext: 'Storage 67%',
    link: '/archive'
  },
  {
    code: 'BRENT',
    label: 'Brent Crude Spot',
    value: '$103.50/bbl',
    change: 'Parity Anchor',
    isUp: true,
    subtext: 'Workspace Sync',
    link: '/archive'
  }
];

export default function PolicyTicker() {
  return (
    <div className="bg-[#F6F8FB] border-b border-[#E4E9F0] py-2 px-4 overflow-x-auto text-xs font-mono">
      <div className="max-w-7xl mx-auto flex items-center gap-6 whitespace-nowrap">
        <span className="font-semibold text-[#0B1220] flex items-center gap-1.5 shrink-0 uppercase tracking-wider text-[11px]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0E63C4]"></span>
          Policy & Yield Ticker
        </span>
        <div className="flex items-center gap-5">
          {TICKER_ITEMS.map((item) => (
            <Link
              key={item.code}
              href={item.link}
              className="flex items-center gap-2 px-2 py-1 rounded bg-[#FFFFFF] border border-[#E4E9F0] hover:border-[#0E63C4] transition group"
            >
              <span className="font-bold text-[#0B1220] group-hover:text-[#0E63C4]">{item.code}</span>
              <span className="text-[#5B6779] hidden lg:inline">{item.label}</span>
              <span className="font-bold text-[#0B1220]">{item.value}</span>
              {item.change && (
                <span
                  className={`text-[11px] px-1 py-0.2 rounded font-medium ${
                    item.isUp
                      ? 'text-[#067647] bg-[#F0FDF4]'
                      : item.isDown
                      ? 'text-[#B42318] bg-[#FEF2F2]'
                      : 'text-[#5B6779] bg-[#F6F8FB]'
                  }`}
                >
                  {item.change}
                </span>
              )}
              {item.subtext && <span className="text-[#8494A8] text-[10px]">({item.subtext})</span>}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
