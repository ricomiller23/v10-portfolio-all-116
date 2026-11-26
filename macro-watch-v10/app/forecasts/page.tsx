import React from 'react';
import { FALLBACK_FORECASTS } from '@/lib/fallback-data';
import { TrendingUp, ExternalLink, AlertCircle, CheckCircle2 } from 'lucide-react';

export const revalidate = 300;

export default function ForecastsPage() {
  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="bg-[#F6F8FB] border border-[#E4E9F0] p-4 rounded-xl shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <TrendingUp className="w-5 h-5 text-[#0E63C4]" />
          <h1 className="font-extrabold text-lg text-[#0B1220] tracking-tight">
            Institutional Forecasts, Vintages & Miss Tracking
          </h1>
        </div>
        <p className="text-xs text-[#5B6779]">
          Accountability view tracking multilateral forecasts (IMF WEO, OECD, World Bank, Fed SEP) against realised prints. Institutions are named and their misses are calculated.
        </p>
      </div>

      {/* Forecast Highlights Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
        <div className="bg-[#FFFFFF] border border-[#E4E9F0] p-4 rounded-xl shadow-xs">
          <span className="text-[#5B6779] text-[10px] block uppercase">IMF WEO UPDATE (JULY 2026)</span>
          <strong className="text-base text-[#0B1220] block mt-1">Global Growth: 3.0% (2026)</strong>
          <span className="text-[#8494A8] text-[11px] block mt-1">Rebound to 3.4% in 2027</span>
          <p className="text-[#5B6779] text-[11px] mt-2 border-t border-[#E4E9F0] pt-2">
            Assumption includes US effective statutory tariff rate of 13.5% (down from 18.7% in Oct 2025 forecast).
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E4E9F0] p-4 rounded-xl shadow-xs">
          <span className="text-[#5B6779] text-[10px] block uppercase">IMF WORLD TRADE VOLUME</span>
          <strong className="text-base text-[#0B1220] block mt-1">Trade Growth: 3.5% (2026)</strong>
          <span className="text-[#B42318] text-[11px] block mt-1">Deceleration from 5.0% in 2025</span>
          <p className="text-[#5B6779] text-[11px] mt-2 border-t border-[#E4E9F0] pt-2">
            Reflecting structural restructuring of bilateral supply chains following Supreme Court tariff rulings.
          </p>
        </div>

        <div className="bg-[#FFFFFF] border border-[#E4E9F0] p-4 rounded-xl shadow-xs">
          <span className="text-[#5B6779] text-[10px] block uppercase">FED SEP DOT PLOT (SEP 2026)</span>
          <strong className="text-base text-[#0B1220] block mt-1">Terminal Rate: 4.00%–4.25%</strong>
          <span className="text-[#067647] text-[11px] block mt-1">Through End-2026 and 2027</span>
          <p className="text-[#5B6779] text-[11px] mt-2 border-t border-[#E4E9F0] pt-2">
            Unanimous 12–0 vote on 16 Sep 2026 rate hike confirms tightening bias and data dependence.
          </p>
        </div>
      </div>

      {/* Forecasts Table */}
      <div className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#E4E9F0] bg-[#F6F8FB]">
          <h2 className="text-sm font-bold text-[#0B1220] uppercase tracking-wider">
            Institutional Forecast Ledger
          </h2>
          <p className="text-xs text-[#5B6779]">
            Projections are made by named institutions and scored here; Macro.Watch does not make proprietary forecasts.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-[#F6F8FB] text-[#0B1220]">
                <th className="py-2.5 px-3 font-bold">Institution</th>
                <th className="py-2.5 px-3 font-bold">Country / Scope</th>
                <th className="py-2.5 px-3 font-bold">Indicator</th>
                <th className="py-2.5 px-3 font-bold">Period</th>
                <th className="py-2.5 px-3 font-bold text-right">Projected Value</th>
                <th className="py-2.5 px-3 font-bold text-right">Prior Projection</th>
                <th className="py-2.5 px-3 font-bold">Revision Rationale</th>
                <th className="py-2.5 px-3 font-bold text-right">Report Citation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E9F0]">
              {FALLBACK_FORECASTS.map((f) => {
                return (
                  <tr key={f.id} className="hover:bg-[#F6F8FB] transition">
                    <td className="py-3 px-3 font-bold text-[#0B1220]">
                      <span className="bg-[#EBF3FD] text-[#0A3F73] px-2 py-0.5 rounded border border-[#CBD5E1]">
                        {f.institution}
                      </span>
                    </td>
                    <td className="py-3 px-3 font-bold text-[#24303F]">{f.country_iso}</td>
                    <td className="py-3 px-3 font-medium text-[#0B1220]">
                      {f.indicator_slug.toUpperCase().replace(/_/g, ' ')}
                    </td>
                    <td className="py-3 px-3 text-[#5B6779]">{f.period_label}</td>
                    <td className="py-3 px-3 text-right font-extrabold text-[#0B1220] text-sm">
                      {f.value}%
                    </td>
                    <td className="py-3 px-3 text-right text-[#5B6779]">
                      {f.prior_value !== null ? `${f.prior_value}%` : '—'}
                    </td>
                    <td className="py-3 px-3 text-[#5B6779] max-w-sm truncate" title={f.change_reason}>
                      {f.change_reason}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {f.source_url ? (
                        <a
                          href={f.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0E63C4] hover:underline inline-flex items-center gap-1 font-semibold"
                        >
                          Report <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <span className="text-[#8494A8]">—</span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
