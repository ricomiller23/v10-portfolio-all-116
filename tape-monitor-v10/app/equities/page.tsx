import React from 'react';
import Link from 'next/link';
import { EQUITIES } from '@/lib/tape-data';
import { BarChart3, ExternalLink } from 'lucide-react';

export default function EquitiesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <BarChart3 className="w-4 h-4 text-emerald-600" />
          <span>Major Global Securities Benchmarks</span>
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-1">
          Global Equity Market Tape & Performance
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Standardized Price Return benchmarks with all-time high tracking and exchange telemetry.
        </p>
      </div>

      <div className="overflow-x-auto border border-[#E4E9F0] rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#F6F8FB] border-b border-[#E4E9F0] text-gray-600 font-semibold uppercase tracking-wider">
              <th className="py-3 px-4">Index & Exchange</th>
              <th className="py-3 px-3">Return Basis</th>
              <th className="py-3 px-3">Latest Close</th>
              <th className="py-3 px-3">24h Change</th>
              <th className="py-3 px-3">YTD Return</th>
              <th className="py-3 px-3">2026 ATH Closes</th>
              <th className="py-3 px-4 text-right">Primary Authority</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E9F0]">
            {EQUITIES.map((eq) => (
              <tr key={eq.id} className="hover:bg-gray-50/80 transition">
                <td className="py-4 px-4">
                  <div className="font-bold text-gray-900 text-sm">{eq.name}</div>
                  <div className="text-[11px] font-mono text-gray-500">{eq.symbol} | {eq.exchange}</div>
                </td>
                <td className="py-4 px-3">
                  <span className="px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-mono text-[10px] font-semibold">
                    {eq.returnBasis.replace('_', ' ')}
                  </span>
                </td>
                <td className="py-4 px-3 font-mono font-black text-gray-900 text-sm">
                  {eq.closePrice.toLocaleString()}
                </td>
                <td className="py-4 px-3 font-mono font-semibold">
                  <span className={eq.change24hPercent >= 0 ? 'text-emerald-700' : 'text-red-700'}>
                    {eq.change24hPercent >= 0 ? '+' : ''}{eq.change24hPercent.toFixed(2)}%
                  </span>
                </td>
                <td className="py-4 px-3 font-mono font-bold text-emerald-700">
                  +{eq.changeYtdPercent.toFixed(1)}%
                </td>
                <td className="py-4 px-3 font-mono font-bold text-purple-700">
                  {eq.recordsSet2026} Records
                </td>
                <td className="py-4 px-4 text-right">
                  <a
                    href={eq.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-1 text-[11px] text-blue-600 hover:text-blue-800 font-medium"
                  >
                    <span>{eq.sourceAgency}</span>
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
