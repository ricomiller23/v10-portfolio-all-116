import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { INDICATORS } from '@/lib/indicators';
import { FALLBACK_OBSERVATIONS } from '@/lib/fallback-data';
import { buildVintageLadder } from '@/lib/vintage';
import VintageLadder from '@/components/VintageLadder';
import { ArrowLeft, ExternalLink, Calendar, Tag, ShieldCheck } from 'lucide-react';

export const revalidate = 300;

export default function IndicatorDossierPage({ params }: { params: { slug: string } }) {
  const indicator = INDICATORS.find((ind) => ind.slug.toLowerCase() === params.slug.toLowerCase());
  const matchingObs = FALLBACK_OBSERVATIONS.filter(
    (o) => o.indicator_slug.toLowerCase() === params.slug.toLowerCase()
  );

  if (!indicator && matchingObs.length === 0) {
    notFound();
  }

  const ladder = buildVintageLadder(matchingObs);
  const title = indicator ? indicator.label : params.slug.toUpperCase().replace(/_/g, ' ');
  const latest = matchingObs[0];

  return (
    <div className="space-y-6 font-mono">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-xs text-[#0E63C4] hover:underline font-semibold"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to World Board
        </Link>
      </div>

      {/* Indicator Profile */}
      <div className="bg-[#FFFFFF] border border-[#E4E9F0] p-5 rounded-xl shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#E4E9F0]">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold bg-[#0E63C4] text-white px-2 py-0.5 rounded">
                SLUG: {params.slug}
              </span>
              <span className="text-xs text-[#5B6779]">
                {indicator?.frequency.toUpperCase()} · {indicator?.country_iso}
              </span>
            </div>
            <h1 className="text-2xl font-extrabold text-[#0B1220] tracking-tight font-display">
              {title}
            </h1>
            <p className="text-xs text-[#5B6779] mt-1">
              Expected Release Cycle: <strong>{indicator?.expected_day_rule || 'Scheduled Monthly'}</strong>
            </p>
          </div>

          {latest && (
            <div className="p-3 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg text-right">
              <span className="text-[10px] text-[#5B6779] block">LATEST VALUE ({latest.period_label})</span>
              <span className="text-xl font-extrabold text-[#0B1220]">
                {latest.value}{latest.unit}
              </span>
            </div>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 text-xs">
          <div className="bg-[#F6F8FB] p-2.5 rounded border border-[#E4E9F0]">
            <span className="text-[#8494A8] text-[10px] block">TOTAL OBSERVATIONS</span>
            <strong className="text-[#24303F]">{matchingObs.length} prints stored</strong>
          </div>
          <div className="bg-[#F6F8FB] p-2.5 rounded border border-[#E4E9F0]">
            <span className="text-[#8494A8] text-[10px] block">AUDITABLE PERIODS</span>
            <strong className="text-[#24303F]">{ladder.length} distinct periods</strong>
          </div>
          <div className="bg-[#F6F8FB] p-2.5 rounded border border-[#E4E9F0]">
            <span className="text-[#8494A8] text-[10px] block">REVISION TRACKING</span>
            <strong className="text-[#067647]">Immutable Vintages Enforced</strong>
          </div>
        </div>
      </div>

      {/* Signature Vintage Ladder Component */}
      <VintageLadder ladder={ladder} indicatorSlug={params.slug} />
    </div>
  );
}
