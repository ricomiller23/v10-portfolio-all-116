import React from 'react';
import Link from 'next/link';
import { ARMS_TRANSFERS } from '@/lib/arsenal-data';
import { Send, ArrowUpRight, AlertCircle, ExternalLink } from 'lucide-react';

export default function TransfersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <div className="flex items-center space-x-2 text-xs font-semibold text-gray-500 uppercase tracking-wider">
          <Send className="w-4 h-4 text-blue-600" />
          <span>Major Conventional Arms Transfers</span>
        </div>
        <h1 className="text-2xl font-black text-gray-900 tracking-tight mt-1">
          Arms Transfers & Government Notifications Registry
        </h1>
        <p className="text-sm text-gray-600 mt-1">
          Foreign Military Sales (FMS), direct commercial sales, and SIPRI Trend-Indicator Volume metrics.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {ARMS_TRANSFERS.map((t) => (
          <div
            key={t.id}
            className="bg-white border border-[#E4E9F0] rounded-xl p-5 hover:border-gray-400 hover:shadow-sm transition flex flex-col justify-between"
          >
            <div>
              <div className="flex justify-between items-start gap-2">
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-gray-100 text-gray-700 font-semibold">
                  {t.category.replace('_', ' ')}
                </span>
                <span
                  className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                    t.notificationStatus === 'NOTIFIED'
                      ? 'bg-amber-50 text-amber-700 border-amber-200'
                      : t.notificationStatus === 'CONCLUDED_SALE'
                      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                      : 'bg-blue-50 text-blue-700 border-blue-200'
                  }`}
                >
                  {t.notificationStatus.replace('_', ' ')}
                </span>
              </div>

              <div className="mt-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
                {t.supplierCountry} &rarr; {t.recipientCountry}
              </div>

              <Link href={`/transfers/${t.id}`}>
                <h3 className="text-base font-bold text-gray-900 hover:text-blue-600 transition mt-1">
                  {t.weaponSystem}
                </h3>
              </Link>

              <div className="mt-3 p-2.5 bg-[#F6F8FB] border border-[#E4E9F0] rounded-lg">
                <div className="text-[10px] uppercase font-bold text-gray-400">Value / Volume Record</div>
                <div className="text-sm font-mono font-bold text-blue-700 mt-0.5">{t.unitDisplay}</div>
              </div>

              {t.dscaMandatoryLabel && (
                <div className="mt-2 text-[10px] font-bold text-amber-800 bg-amber-50 border border-amber-200 px-2 py-1 rounded">
                  ⚠️ {t.dscaMandatoryLabel}
                </div>
              )}

              <p className="mt-3 text-xs text-gray-600 line-clamp-2 leading-relaxed">
                {t.description}
              </p>
            </div>

            <div className="mt-5 pt-3 border-t border-[#E4E9F0] flex justify-between items-center text-xs">
              <span className="text-gray-400 font-mono text-[11px]">{t.announcementDate}</span>
              <Link
                href={`/transfers/${t.id}`}
                className="font-semibold text-blue-600 hover:text-blue-800 flex items-center space-x-1"
              >
                <span>Details</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
