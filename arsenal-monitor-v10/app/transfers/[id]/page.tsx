import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ARMS_TRANSFERS } from '@/lib/arsenal-data';
import { ArrowLeft, ExternalLink, Shield, Send, AlertTriangle, FileText } from 'lucide-react';

interface PageProps {
  params: {
    id: string;
  };
}

export function generateStaticParams() {
  return ARMS_TRANSFERS.map(t => ({ id: t.id }));
}

export default function TransferDetailPage({ params }: PageProps) {
  const transfer = ARMS_TRANSFERS.find(t => t.id === params.id);

  if (!transfer) {
    notFound();
  }

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <Link
          href="/transfers"
          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-gray-500 hover:text-gray-900 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to All Transfers</span>
        </Link>
      </div>

      <div className="bg-white border border-[#E4E9F0] rounded-xl p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              {transfer.supplierCountry} &rarr; {transfer.recipientCountry}
            </span>
            <span className="text-gray-300">|</span>
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-gray-100 font-semibold text-gray-700">
              {transfer.category.replace('_', ' ')}
            </span>
          </div>

          <span
            className={`text-xs font-bold px-3 py-1 rounded border ${
              transfer.notificationStatus === 'NOTIFIED'
                ? 'bg-amber-50 text-amber-700 border-amber-200'
                : transfer.notificationStatus === 'CONCLUDED_SALE'
                ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                : 'bg-blue-50 text-blue-700 border-blue-200'
            }`}
          >
            {transfer.notificationStatus.replace('_', ' ')}
          </span>
        </div>

        <h1 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
          {transfer.weaponSystem}
        </h1>

        {/* Value Box */}
        <div className="p-5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <div className="text-xs font-bold uppercase text-gray-400">Unit Typing / Metric</div>
            <div className="text-xl font-mono font-black text-blue-700 mt-0.5">{transfer.unitDisplay}</div>
            <div className="text-xs text-gray-500 mt-1 font-mono">Unit Category: {transfer.unitType}</div>
          </div>

          <div className="text-xs text-gray-500 sm:text-right">
            <div>Announcement Date:</div>
            <div className="font-mono font-bold text-gray-900">{transfer.announcementDate}</div>
          </div>
        </div>

        {/* Mandatory DSCA Disclosure */}
        {transfer.dscaMandatoryLabel && (
          <div className="p-4 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-900 space-y-1">
            <div className="flex items-center space-x-2 font-bold text-amber-950">
              <AlertTriangle className="w-4 h-4 text-amber-600" />
              <span>Statutory Legal Notice: {transfer.dscaMandatoryLabel}</span>
            </div>
            <p className="leading-relaxed">
              This determination was delivered to the United States Congress under Section 36(b)(1) of the Arms Export Control Act. This is an authorization ceiling and does not indicate a signed letter of offer and acceptance (LOA), executed commercial contract, or finalized financial sum.
            </p>
          </div>
        )}

        {/* Description & Intelligence */}
        <div className="space-y-2">
          <h2 className="text-sm font-bold text-gray-900 uppercase tracking-wider">
            Operational Scope & System Details
          </h2>
          <p className="text-sm text-gray-700 leading-relaxed">{transfer.description}</p>
        </div>

        {/* Primary Source Reference */}
        <div className="pt-6 border-t border-[#E4E9F0] flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 text-xs">
          <div>
            <span className="text-gray-400">Primary Authority: </span>
            <span className="font-bold text-gray-900">{transfer.sourceAgency}</span>
          </div>

          <a
            href={transfer.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-1.5 px-3 py-1.5 bg-blue-50 text-blue-700 hover:bg-blue-100 border border-blue-200 rounded font-semibold transition"
          >
            <span>Verify Source Documentation</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
}
