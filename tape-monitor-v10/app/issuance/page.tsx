import React from 'react';
import Link from 'next/link';
import { CAPITAL_ISSUANCE } from '@/lib/tape-data';
import { Landmark, ArrowUpRight, ExternalLink } from 'lucide-react';

export default function IssuancePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <Landmark className="w-4 h-4 text-purple-600" />
          <span>Capital Markets Primary Underwriting</span>
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-1">
          SIFMA Primary Issuance Volumes & Pipeline
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Corporate debt, high yield, convertibles, and equity IPO proceeds. Kept strictly distinct by event stage.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {CAPITAL_ISSUANCE.map((ci) => (
          <div
            key={ci.id}
            className="bg-white border border-[#E4E9F0] rounded-xl p-6 hover:border-gray-400 hover:shadow-sm transition flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-semibold">
                  Stage: {ci.eventStage}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  +{ci.yoyChangePercent.toFixed(1)}% YoY
                </span>
              </div>

              <Link href={`/issuance/${ci.id}`}>
                <h3 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition mt-3">
                  {ci.assetClassName}
                </h3>
              </Link>

              <div className="mt-3 p-3 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg">
                <div className="text-[10px] uppercase font-bold text-gray-400">YTD Volume (Through August 2026)</div>
                <div className="text-3xl font-mono font-black text-gray-900 mt-0.5">
                  ${ci.ytdVolumeBillionUsd.toFixed(1)} Billion
                </div>
              </div>

              <p className="mt-3 text-xs text-gray-600 leading-relaxed">
                {ci.description}
              </p>
            </div>

            <div className="mt-6 pt-3 border-t border-[#E4E9F0] flex justify-between items-center text-xs">
              <span className="text-gray-400 font-medium">{ci.sourceAgency}</span>
              <Link
                href={`/issuance/${ci.id}`}
                className="font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
              >
                <span>Full Audit</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
