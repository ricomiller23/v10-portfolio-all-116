import React from 'react';
import Link from 'next/link';
import { FIXED_INCOME } from '@/lib/tape-data';
import { Activity, ExternalLink } from 'lucide-react';

export default function FixedIncomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <Activity className="w-4 h-4 text-blue-600" />
          <span>Sovereign Yield Curves</span>
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-1">
          Benchmark Treasury & Sovereign Bond Yields
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Daily par yields, basis point daily revisions, and 2026 cycle peaks.
        </p>
      </div>

      <div className="overflow-x-auto border border-[#E4E9F0] rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#F6F8FB] border-b border-[#E4E9F0] text-gray-600 font-semibold uppercase tracking-wider">
              <th className="py-3 px-4">Benchmark & Tenor</th>
              <th className="py-3 px-3">Current Yield</th>
              <th className="py-3 px-3">24h Delta</th>
              <th className="py-3 px-3">2026 Cycle Peak</th>
              <th className="py-3 px-4 text-right">Primary Authority</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E9F0]">
            {FIXED_INCOME.map((fi) => (
              <tr key={fi.id} className="hover:bg-gray-50/80 transition">
                <td className="py-4 px-4">
                  <div className="font-bold text-gray-900 text-sm">{fi.name}</div>
                  <div className="text-[11px] font-mono text-gray-500">{fi.symbol} | Tenor: {fi.tenor}</div>
                </td>
                <td className="py-4 px-3 font-mono font-black text-gray-900 text-base">
                  {fi.yieldPercent.toFixed(2)}%
                </td>
                <td className="py-4 px-3 font-mono font-semibold text-gray-700">
                  {fi.change24hBps >= 0 ? '+' : ''}{fi.change24hBps.toFixed(1)} bps
                </td>
                <td className="py-4 px-3 font-mono font-bold text-red-600">
                  {fi.peakYield2026.toFixed(2)}%
                </td>
                <td className="py-4 px-4 text-right">
                  <a
                    href={fi.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-[11px] text-blue-600 hover:text-blue-800 font-medium"
                  >
                    <span>{fi.sourceAgency}</span>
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
