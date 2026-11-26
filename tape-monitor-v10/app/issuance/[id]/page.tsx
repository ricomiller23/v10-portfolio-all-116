import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { CAPITAL_ISSUANCE } from '@/lib/tape-data';
import { ArrowLeft, ExternalLink, Landmark, ShieldCheck } from 'lucide-react';

interface PageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return CAPITAL_ISSUANCE.map(ci => ({ id: ci.id }));
}

export default function IssuanceDetailPage({ params }: PageProps) {
  const item = CAPITAL_ISSUANCE.find(ci => ci.id === params.id);

  if (!item) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <Link
          href="/issuance"
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-gray-500 hover:text-gray-900 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Issuance</span>
        </Link>
      </div>

      <div className="bg-white border border-[#E4E9F0] rounded-xl p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">Asset Class: {item.assetClass}</span>
            <span className="text-gray-300">|</span>
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-gray-100 text-gray-700">
              Stage: {item.eventStage}
            </span>
          </div>

          <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded border border-emerald-200">
            +{item.yoyChangePercent.toFixed(1)}% YoY Growth
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
          {item.assetClassName}
        </h1>

        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl">
          <div className="text-[10px] font-bold uppercase text-gray-400">Total YTD Volume Through August 2026</div>
          <div className="text-3xl font-mono font-black text-gray-900 mt-1">
            ${item.ytdVolumeBillionUsd.toFixed(1)} Billion USD
          </div>
          <div className="text-xs text-gray-500 mt-1">Primary source: {item.sourceAgency}</div>
        </div>

        <div className="space-y-2">
          <h2 className="text-xs font-bold uppercase tracking-wider text-gray-500">
            Market Context & Underwriting Dynamics
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed bg-[#F6F8FB] p-4 rounded-lg border border-[#E4E9F0]">
            {item.description}
          </p>
        </div>

        <div className="pt-6 border-t border-[#E4E9F0] flex justify-between items-center text-xs">
          <span className="text-gray-400 font-mono">Authority: {item.sourceAgency}</span>
          <a
            href={item.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded font-semibold transition"
          >
            <span>SIFMA Statistical Release</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
