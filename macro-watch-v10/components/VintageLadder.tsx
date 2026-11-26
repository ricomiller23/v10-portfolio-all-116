'use client';

import React from 'react';
import { VintageLadderItem } from '@/lib/vintage';
import { History, ExternalLink, ArrowRight } from 'lucide-react';

interface VintageLadderProps {
  ladder: VintageLadderItem[];
  indicatorSlug: string;
}

export default function VintageLadder({ ladder, indicatorSlug }: VintageLadderProps) {
  return (
    <div className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl p-5 shadow-xs font-mono">
      <div className="flex items-center justify-between pb-3 mb-4 border-b border-[#E4E9F0]">
        <div className="flex items-center gap-2">
          <History className="w-4 h-4 text-[#0E63C4]" />
          <h3 className="font-bold text-[#0B1220] text-sm">
            Auditable Vintage Ladder: <span className="text-[#0E63C4]">{indicatorSlug.toUpperCase().replace(/_/g, ' ')}</span>
          </h3>
        </div>
        <span className="text-[11px] bg-[#F6F8FB] text-[#5B6779] border border-[#E4E9F0] px-2 py-0.5 rounded">
          Immutable Row History ({ladder.length} periods tracked)
        </span>
      </div>

      <p className="text-xs text-[#5B6779] mb-4">
        Macro statistics are revised over time as complete census data and seasonal filters arrive. A truthful system never
        silently mutates past records — each publication date represents an immutable vintage.
      </p>

      <div className="space-y-4">
        {ladder.map((item) => {
          const hasMultiple = item.vintages.length > 1;

          return (
            <div
              key={item.period_label}
              className={`p-3.5 rounded-lg border transition ${
                hasMultiple ? 'bg-[#FFFBEB]/30 border-[#FCE8A5]' : 'bg-[#F6F8FB]/50 border-[#E4E9F0]'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm text-[#0B1220]">{item.period_label}</span>
                {hasMultiple ? (
                  <span className="text-[10px] bg-[#FFFBEB] text-[#8A6100] border border-[#FCE8A5] px-1.5 py-0.5 rounded font-bold flex items-center gap-1">
                    <span>REVISED</span> · {item.vintages.length} Vintages
                  </span>
                ) : (
                  <span className="text-[10px] bg-[#F0FDF4] text-[#067647] border border-[#BBF0CC] px-1.5 py-0.5 rounded font-semibold">
                    Original Unrevised
                  </span>
                )}
              </div>

              {/* Step progression of vintages */}
              <div className="space-y-2 text-xs">
                {item.vintages.map((v, idx) => {
                  const isLatest = idx === item.vintages.length - 1;
                  const prev = idx > 0 ? item.vintages[idx - 1] : null;

                  return (
                    <div
                      key={v.id}
                      className={`flex flex-wrap items-center justify-between gap-2 p-2 rounded ${
                        isLatest ? 'bg-[#FFFFFF] border border-[#CBD5E1] shadow-xs' : 'text-[#5B6779]'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-[#EBF3FD] text-[#0A3F73] border border-[#CBD5E1] font-semibold">
                          Vintage: {v.vintage}
                        </span>

                        {prev && (
                          <div className="flex items-center gap-1 text-[#8A6100]">
                            <span>was {prev.value}{prev.unit}</span>
                            <ArrowRight className="w-3 h-3" />
                          </div>
                        )}

                        <span className={`font-bold ${isLatest ? 'text-[#0B1220] text-sm' : 'text-[#5B6779]'}`}>
                          {v.value !== null ? `${v.value}${v.unit}` : 'no data'}
                        </span>

                        {v.is_preliminary && (
                          <span className="text-[10px] text-[#5B6779] italic">(preliminary)</span>
                        )}
                      </div>

                      <div className="flex items-center gap-3 text-[11px]">
                        <span className="text-[#8494A8]">Source: {v.source_id.toUpperCase()}</span>
                        {v.source_url && (
                          <a
                            href={v.source_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[#0E63C4] hover:underline flex items-center gap-0.5"
                          >
                            Official Gazette <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
