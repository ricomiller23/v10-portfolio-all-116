'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { FALLBACK_CALENDAR } from '@/lib/fallback-data';
import { Calendar as CalendarIcon, Clock, Globe2, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react';

const TIMEZONES = [
  { label: 'UTC', value: 'UTC' },
  { label: 'New York (EDT)', value: 'America/New_York' },
  { label: 'London (BST)', value: 'Europe/London' },
  { label: 'Frankfurt (CEST)', value: 'Europe/Berlin' },
  { label: 'Tokyo (JST)', value: 'Asia/Tokyo' }
];

export default function CalendarPage() {
  const [selectedTz, setSelectedTz] = useState<string>('UTC');
  const [importanceFilter, setImportanceFilter] = useState<string>('ALL');

  const filteredCalendar = useMemo(() => {
    return FALLBACK_CALENDAR.filter((item) => {
      if (importanceFilter !== 'ALL' && item.importance !== importanceFilter) {
        return false;
      }
      return true;
    });
  }, [importanceFilter]);

  const nextHighRelease = useMemo(() => {
    return filteredCalendar.find((item) => item.importance === 'high' && item.status === 'upcoming');
  }, [filteredCalendar]);

  const formatTime = (isoString: string, tz: string) => {
    try {
      const date = new Date(isoString);
      return new Intl.DateTimeFormat('en-GB', {
        timeZone: tz,
        month: 'short',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false
      }).format(date);
    } catch {
      return isoString.substring(0, 16).replace('T', ' ');
    }
  };

  return (
    <div className="space-y-6 font-mono">
      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 bg-[#F6F8FB] border border-[#E4E9F0] p-4 rounded-xl shadow-xs">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <CalendarIcon className="w-4 h-4 text-[#0E63C4]" />
            <h1 className="font-extrabold text-lg text-[#0B1220] tracking-tight">
              Global Macroeconomic Release Calendar
            </h1>
          </div>
          <p className="text-xs text-[#5B6779]">
            Timezone-aware scheduled releases for central banks and national statistical agencies. Past events render actual vs consensus.
          </p>
        </div>

        {/* Timezone Switcher */}
        <div className="flex items-center gap-2 bg-[#FFFFFF] border border-[#E4E9F0] px-3 py-1.5 rounded-lg text-xs">
          <Globe2 className="w-3.5 h-3.5 text-[#0E63C4]" />
          <span className="font-semibold text-[#5B6779]">Timezone:</span>
          <select
            value={selectedTz}
            onChange={(e) => setSelectedTz(e.target.value)}
            className="bg-transparent text-[#0B1220] font-bold focus:outline-hidden cursor-pointer"
          >
            {TIMEZONES.map((tz) => (
              <option key={tz.value} value={tz.value}>
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Next High-Importance Countdown Banner */}
      {nextHighRelease && (
        <div className="bg-[#FFFBEB] border border-[#FCE8A5] p-3.5 rounded-lg flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-2 text-[#8A6100]">
            <AlertTriangle className="w-4 h-4 text-[#8A6100] shrink-0" />
            <span>
              <strong>Next High-Importance Event:</strong> {nextHighRelease.indicator_slug.toUpperCase().replace(/_/g, ' ')} ({nextHighRelease.country_iso}) on{' '}
              <strong>{formatTime(nextHighRelease.scheduled_at, selectedTz)} ({selectedTz})</strong>
            </span>
          </div>
          {nextHighRelease.source_url && (
            <a
              href={nextHighRelease.source_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0E63C4] hover:underline flex items-center gap-1 font-semibold"
            >
              Agency Docket <ExternalLink className="w-3 h-3" />
            </a>
          )}
        </div>
      )}

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 text-xs">
        <span className="text-[#5B6779]">Filter Importance:</span>
        {['ALL', 'high', 'medium', 'low'].map((imp) => (
          <button
            key={imp}
            type="button"
            onClick={() => setImportanceFilter(imp)}
            className={`px-2.5 py-1 rounded transition uppercase ${
              importanceFilter === imp
                ? 'bg-[#0E63C4] text-white font-bold'
                : 'bg-[#F6F8FB] text-[#24303F] border border-[#E4E9F0] hover:bg-[#EBF3FD]'
            }`}
          >
            {imp}
          </button>
        ))}
      </div>

      {/* Calendar Table */}
      <div className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-[#F6F8FB] text-[#0B1220]">
                <th className="py-2.5 px-3 font-bold">Scheduled Time ({selectedTz})</th>
                <th className="py-2.5 px-3 font-bold">Country</th>
                <th className="py-2.5 px-3 font-bold">Indicator / Event</th>
                <th className="py-2.5 px-3 font-bold text-center">Importance</th>
                <th className="py-2.5 px-3 font-bold text-right">Consensus</th>
                <th className="py-2.5 px-3 font-bold text-right">Prior</th>
                <th className="py-2.5 px-3 font-bold text-center">Status</th>
                <th className="py-2.5 px-3 font-bold text-right">Docket</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E9F0]">
              {filteredCalendar.map((item) => {
                const isUpcoming = item.status === 'upcoming';

                return (
                  <tr key={item.id} className="hover:bg-[#F6F8FB] transition">
                    <td className="py-2.5 px-3 font-bold text-[#0B1220] whitespace-nowrap">
                      {formatTime(item.scheduled_at, selectedTz)}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className="font-bold text-xs bg-[#F6F8FB] border border-[#E4E9F0] px-1.5 py-0.5 rounded text-[#0B1220]">
                        {item.country_iso}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 font-medium text-[#24303F]">
                      <Link
                        href={`/indicator/${item.indicator_slug}`}
                        className="hover:text-[#0E63C4] font-bold"
                      >
                        {item.indicator_slug.toUpperCase().replace(/_/g, ' ')}
                      </Link>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          item.importance === 'high'
                            ? 'bg-[#FEF2F2] text-[#B42318] border border-[#FBD5D5]'
                            : item.importance === 'medium'
                            ? 'bg-[#FFFBEB] text-[#8A6100] border border-[#FCE8A5]'
                            : 'bg-[#F6F8FB] text-[#5B6779] border border-[#E4E9F0]'
                        }`}
                      >
                        {item.importance}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#5B6779]">
                      {item.consensus !== null ? item.consensus : '—'}
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#5B6779]">
                      {item.prior !== null ? item.prior : '—'}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {isUpcoming ? (
                        <span className="text-[10px] bg-[#EBF3FD] text-[#0E63C4] border border-[#CBD5E1] px-1.5 py-0.5 rounded font-semibold flex items-center justify-center gap-1">
                          <Clock className="w-3 h-3" /> Upcoming
                        </span>
                      ) : (
                        <span className="text-[10px] bg-[#F0FDF4] text-[#067647] border border-[#BBF0CC] px-1.5 py-0.5 rounded font-semibold flex items-center justify-center gap-1">
                          <CheckCircle2 className="w-3 h-3" /> Released
                        </span>
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {item.source_url ? (
                        <a
                          href={item.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0E63C4] hover:underline inline-flex items-center gap-1"
                        >
                          Source <ExternalLink className="w-3 h-3" />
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
