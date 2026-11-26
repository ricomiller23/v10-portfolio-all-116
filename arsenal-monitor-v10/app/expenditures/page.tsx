import React from 'react';
import Link from 'next/link';
import { MILITARY_EXPENDITURES, GLOBAL_ARSENAL_METRICS } from '@/lib/arsenal-data';
import { DollarSign, ExternalLink, Shield } from 'lucide-react';

export default function ExpendituresPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <DollarSign className="w-4 h-4 text-emerald-600" />
          <span>SIPRI Milex Database 2026</span>
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-1">
          Global Military Expenditures by Country
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Standardized defense outlays in current USD, GDP percentage shares, and real annual growth.
        </p>
      </div>

      <div className="overflow-x-auto border border-[#E4E9F0] rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#F6F8FB] border-b border-[#E4E9F0] text-gray-600 font-semibold uppercase tracking-wider">
              <th className="py-3 px-4">Rank & Country</th>
              <th className="py-3 px-4">Current Outlay (USD)</th>
              <th className="py-3 px-4">Share of GDP</th>
              <th className="py-3 px-4">Real YoY Change</th>
              <th className="py-3 px-4">Global Share</th>
              <th className="py-3 px-4 text-right">Primary Agency Source</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E9F0]">
            {MILITARY_EXPENDITURES.map((item) => (
              <tr key={item.country} className="hover:bg-gray-50/80 transition">
                <td className="py-4 px-4">
                  <div className="flex items-center space-x-2">
                    <span className="font-mono text-gray-400 font-bold w-5">#{item.rank}</span>
                    <span className="font-bold text-gray-900 text-sm">{item.country}</span>
                    <span className="text-[10px] px-1.5 py-0.5 bg-gray-100 rounded text-gray-600 font-mono">
                      {item.iso}
                    </span>
                  </div>
                </td>
                <td className="py-4 px-4 font-mono font-bold text-gray-900 text-sm">
                  ${item.spendingCurrentBillionUsd.toFixed(1)} Billion
                </td>
                <td className="py-4 px-4">
                  <span className={`px-2 py-0.5 rounded font-mono font-bold ${
                    item.gdpSharePercent >= 3.0
                      ? 'bg-red-50 text-red-700 border border-red-200'
                      : item.gdpSharePercent >= 2.0
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {item.gdpSharePercent.toFixed(1)}%
                  </span>
                </td>
                <td className="py-4 px-4 font-mono font-semibold">
                  <span className={item.realChangePercentYoY >= 0 ? 'text-blue-700' : 'text-red-700'}>
                    {item.realChangePercentYoY >= 0 ? '+' : ''}{item.realChangePercentYoY.toFixed(1)}%
                  </span>
                </td>
                <td className="py-4 px-4 font-mono text-gray-700">
                  {item.globalSharePercent.toFixed(1)}%
                </td>
                <td className="py-4 px-4 text-right">
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-[11px] text-blue-600 hover:text-blue-800 font-medium"
                  >
                    <span>{item.source}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
