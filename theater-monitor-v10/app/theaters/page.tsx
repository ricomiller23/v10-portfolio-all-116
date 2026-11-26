import React from 'react';
import Link from 'next/link';
import { THEATERS } from '@/lib/theaters';
import { computeEmpiricalBounds } from '@/lib/casualty-guard';
import { Layers, ArrowUpRight, ShieldCheck, MapPin, Users } from 'lucide-react';

export default function TheatersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <Layers className="w-4 h-4 text-blue-600" />
          <span>Complete Global Registry</span>
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-1">
          The 14 Monitored Armed Conflict Theaters
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Statutory coverage across active wars, high-intensity insurgencies, and geopolitical standoff flashpoints.
        </p>
      </div>

      <div className="overflow-x-auto border border-[#E4E9F0] rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-[#F6F8FB] border-b border-[#E4E9F0] text-gray-600 font-semibold uppercase tracking-wider">
              <th className="py-3 px-4">Theater & Region</th>
              <th className="py-3 px-3">Severity</th>
              <th className="py-3 px-3">Combat Status</th>
              <th className="py-3 px-4">Casualty Claim Spread (No Midpoint)</th>
              <th className="py-3 px-4">Forced Displacement</th>
              <th className="py-3 px-3">Key Nodes</th>
              <th className="py-3 px-3 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E4E9F0]">
            {THEATERS.map((theater) => {
              const bounds = computeEmpiricalBounds(theater.casualtyClaims);
              const severityBadge =
                theater.severity === 'CRITICAL'
                  ? 'bg-red-50 text-red-700 border-red-200'
                  : theater.severity === 'HIGH'
                  ? 'bg-amber-50 text-amber-700 border-amber-200'
                  : 'bg-blue-50 text-blue-700 border-blue-200';

              return (
                <tr key={theater.slug} className="hover:bg-gray-50/80 transition">
                  <td className="py-4 px-4">
                    <Link
                      href={`/theaters/${theater.slug}`}
                      className="font-bold text-gray-900 hover:text-red-600 transition"
                    >
                      {theater.name}
                    </Link>
                    <div className="text-[11px] text-gray-500">{theater.region}</div>
                  </td>
                  <td className="py-4 px-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${severityBadge}`}>
                      {theater.severity}
                    </span>
                  </td>
                  <td className="py-4 px-3 font-mono text-[11px] text-gray-700">
                    {theater.status.replace('_', ' ')}
                  </td>
                  <td className="py-4 px-4 font-mono font-medium text-gray-900">
                    <div>{bounds.spreadText}</div>
                    <div className="text-[10px] text-gray-400 mt-0.5">
                      {theater.casualtyClaims.length} primary claim{theater.casualtyClaims.length > 1 ? 's' : ''}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-gray-700 max-w-xs truncate">
                    {theater.civilianDisplaced}
                  </td>
                  <td className="py-4 px-3 text-gray-500 text-[11px]">
                    {theater.keyGeographicNodes.slice(0, 2).join(', ')}...
                  </td>
                  <td className="py-4 px-3 text-right">
                    <Link
                      href={`/theaters/${theater.slug}`}
                      className="inline-flex items-center space-x-1 px-2.5 py-1 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded font-medium transition"
                    >
                      <span>Dossier</span>
                      <ArrowUpRight className="w-3 h-3" />
                    </Link>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
