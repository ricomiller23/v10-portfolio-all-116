import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { COUNTRIES } from '@/lib/countries';
import { FALLBACK_OBSERVATIONS, FALLBACK_POLICY_EVENTS, FALLBACK_CALENDAR } from '@/lib/fallback-data';
import { calculateRegionScore } from '@/lib/severity';
import { ArrowLeft, ExternalLink } from 'lucide-react';

export const revalidate = 300;

export default function CountryDossierPage({ params }: { params: { iso: string } }) {
  const country = COUNTRIES.find((c) => c.iso.toUpperCase() === params.iso.toUpperCase());
  if (!country) {
    notFound();
  }

  const score = calculateRegionScore(country.iso);
  const countryObs = FALLBACK_OBSERVATIONS.filter((o) => o.country_iso === country.iso);

  return (
    <div className="space-y-6 font-mono">
      {/* Back link */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#0E63C4] hover:underline font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to World Board
        </Link>
      </div>

      {/* Country Header Dossier */}
      <div className="bg-[#FFFFFF] border border-[#E4E9F0] p-5 rounded-xl shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E4E9F0]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold bg-[#0E63C4] text-white px-2 py-0.5 rounded">
                ISO: {country.iso}
              </span>
              <span className="text-xs text-[#5B6779]">{country.region} Region</span>
            </div>
            <h1 className="text-2xl font-extrabold text-[#0B1220] tracking-tight font-display">
              {country.name} Macroeconomic Dossier
            </h1>
            <p className="text-xs text-[#5B6779] mt-1">
              Monetary Authority: <strong>{country.centralBank}</strong> · Currency: <strong>{country.currency}</strong>
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="p-3 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg text-right">
              <span className="text-[10px] text-[#5B6779] block">COMPOSITE MACRO SCORE</span>
              <span
                className={`text-xl font-extrabold ${
                  score.totalScore > 0 ? 'text-[#067647]' : score.totalScore < 0 ? 'text-[#B42318]' : 'text-[#8A6100]'
                }`}
              >
                {score.totalScore > 0 ? `+${score.totalScore}` : score.totalScore}
              </span>
            </div>
          </div>
        </div>

        {/* Visible Component Weights */}
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-4 text-xs">
          <div className="bg-[#F6F8FB] p-2.5 rounded border border-[#E4E9F0]">
            <span className="text-[#8494A8] text-[10px] block">POLICY STANCE</span>
            <strong className="text-[#24303F]">{score.components.policy_stance}</strong>
          </div>
          <div className="bg-[#F6F8FB] p-2.5 rounded border border-[#E4E9F0]">
            <span className="text-[#8494A8] text-[10px] block">INFLATION MOMENTUM</span>
            <strong className="text-[#24303F]">{score.components.inflation_momentum}</strong>
          </div>
          <div className="bg-[#F6F8FB] p-2.5 rounded border border-[#E4E9F0]">
            <span className="text-[#8494A8] text-[10px] block">GROWTH MOMENTUM</span>
            <strong className="text-[#24303F]">{score.components.growth_momentum}</strong>
          </div>
          <div className="bg-[#F6F8FB] p-2.5 rounded border border-[#E4E9F0]">
            <span className="text-[#8494A8] text-[10px] block">LABOR HEALTH</span>
            <strong className="text-[#24303F]">{score.components.labour}</strong>
          </div>
          <div className="bg-[#F6F8FB] p-2.5 rounded border border-[#E4E9F0]">
            <span className="text-[#8494A8] text-[10px] block">CONDITIONS</span>
            <strong className="text-[#24303F]">{score.components.financial_conditions}</strong>
          </div>
        </div>
      </div>

      {/* Latest Observations for Country */}
      <div className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl p-4 shadow-xs">
        <h3 className="font-bold text-[#0B1220] text-sm uppercase tracking-wider mb-3">
          Latest Verified Prints ({countryObs.length})
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-[#F6F8FB] text-[#0B1220]">
                <th className="py-2 px-3 font-bold">Indicator</th>
                <th className="py-2 px-3 font-bold">Period</th>
                <th className="py-2 px-3 font-bold text-right">Actual</th>
                <th className="py-2 px-3 font-bold text-right">Consensus</th>
                <th className="py-2 px-3 font-bold text-center">Surprise</th>
                <th className="py-2 px-3 font-bold">Vintage</th>
                <th className="py-2 px-3 font-bold text-right">Source</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E9F0]">
              {countryObs.map((o) => (
                <tr key={o.id} className="hover:bg-[#F6F8FB]">
                  <td className="py-2 px-3 font-bold text-[#0B1220]">
                    <Link href={`/indicator/${o.indicator_slug}`} className="hover:text-[#0E63C4]">
                      {o.indicator_slug.toUpperCase().replace(/_/g, ' ')}
                    </Link>
                  </td>
                  <td className="py-2 px-3 text-[#5B6779]">{o.period_label}</td>
                  <td className="py-2 px-3 text-right font-bold text-[#0B1220]">{o.value}{o.unit}</td>
                  <td className="py-2 px-3 text-right text-[#5B6779]">{o.consensus !== null ? `${o.consensus}${o.unit}` : '—'}</td>
                  <td className="py-2 px-3 text-center">
                    {o.surprise_direction === 'above' && <span className="text-[#B42318]">▲ Above</span>}
                    {o.surprise_direction === 'below' && <span className="text-[#067647]">▼ Below</span>}
                    {o.surprise_direction === 'in_line' && <span className="text-[#5B6779]">= In Line</span>}
                  </td>
                  <td className="py-2 px-3 text-[#5B6779]">v.{o.vintage}</td>
                  <td className="py-2 px-3 text-right">
                    <a href={o.source_url} target="_blank" rel="noopener noreferrer" className="text-[#0E63C4] hover:underline">
                      {o.source_id.toUpperCase()} →
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
