import React from 'react';
import { FALLBACK_POLICY_EVENTS } from '@/lib/fallback-data';
import { Building2, ExternalLink, ArrowRight, CheckCircle2, TrendingUp } from 'lucide-react';

export const revalidate = 60;

export default function CentralBanksPage() {
  return (
    <div className="space-y-6 font-mono">
      {/* Header */}
      <div className="bg-[#F6F8FB] border border-[#E4E9F0] p-4 rounded-xl shadow-xs">
        <div className="flex items-center gap-2 mb-1">
          <Building2 className="w-5 h-5 text-[#0E63C4]" />
          <h1 className="font-extrabold text-lg text-[#0B1220] tracking-tight">
            Central-Bank Policy Decision Matrix & Guidance Diffs
          </h1>
        </div>
        <p className="text-xs text-[#5B6779]">
          Official monetary policy actions, formal committee vote tallies, and statement forward-guidance diffs across the G10 and major emerging central banks.
        </p>
      </div>

      {/* Featured FOMC 16 Sep 2026 Reversal Dossier */}
      <div className="bg-[#FFFFFF] border-2 border-[#0E63C4] rounded-xl p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E4E9F0] mb-4">
          <div className="flex items-center gap-2">
            <span className="bg-[#0E63C4] text-white text-xs font-bold px-2 py-0.5 rounded">
              REGIME REVERSAL SPOTLIGHT
            </span>
            <span className="font-bold text-sm text-[#0B1220]">
              Federal Reserve FOMC · 16 September 2026
            </span>
          </div>
          <span className="text-xs bg-[#FEF2F2] text-[#B42318] border border-[#FBD5D5] px-2 py-0.5 rounded font-bold">
            First Rate Hike Since 2023 (+25 bp)
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4 text-xs">
          <div className="bg-[#F6F8FB] p-3 rounded-lg border border-[#E4E9F0]">
            <span className="text-[#5B6779] block text-[10px]">NEW TARGET BAND</span>
            <strong className="text-[#0B1220] text-base">3.75% – 4.00%</strong>
          </div>
          <div className="bg-[#F6F8FB] p-3 rounded-lg border border-[#E4E9F0]">
            <span className="text-[#5B6779] block text-[10px]">COMMITTEE VOTE</span>
            <strong className="text-[#067647] text-base">12–0 Unanimous</strong>
          </div>
          <div className="bg-[#F6F8FB] p-3 rounded-lg border border-[#E4E9F0]">
            <span className="text-[#5B6779] block text-[10px]">SEP PROJECTIONS</span>
            <strong className="text-[#0B1220] text-base">4.00% – 4.25% (2026/2027)</strong>
          </div>
          <div className="bg-[#F6F8FB] p-3 rounded-lg border border-[#E4E9F0]">
            <span className="text-[#5B6779] block text-[10px]">OFFICIAL DOCKET</span>
            <a
              href="https://www.federalreserve.gov/newsevents/pressreleases/monetary20260916a.htm"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#0E63C4] hover:underline flex items-center gap-1 font-bold mt-1"
            >
              FOMC Statement <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Guidance Language Diff */}
        <div className="bg-[#F6F8FB] p-4 rounded-lg border border-[#CBD5E1]">
          <h4 className="text-xs font-bold text-[#0B1220] uppercase tracking-wider mb-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#0E63C4]" />
            Statement Language Diff (July 2026 vs September 2026)
          </h4>
          <div className="space-y-2 text-xs">
            <div className="p-2.5 rounded bg-[#FEF2F2] border border-[#FBD5D5] text-[#B42318]">
              <span className="font-bold block text-[10px] uppercase">Prior Language (July 2026):</span>
              "The Committee does not expect it will be appropriate to adjust the target range until it has gained greater confidence that inflation is moving sustainably toward 2 percent."
            </div>
            <div className="p-2.5 rounded bg-[#F0FDF4] border border-[#BBF0CC] text-[#067647]">
              <span className="font-bold block text-[10px] uppercase">New Language (16 September 2026):</span>
              "In light of resilient labor dynamics, persistent core services inflation, and the macro transmission of restored statutory tariff schedules, the Committee decided to raise the target range for the federal funds rate by 25 basis points to 3.75 to 4.00 percent."
            </div>
          </div>
        </div>
      </div>

      {/* Complete Central Bank Matrix */}
      <div className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl overflow-hidden shadow-xs">
        <div className="p-4 border-b border-[#E4E9F0] bg-[#F6F8FB]">
          <h2 className="text-sm font-bold text-[#0B1220] uppercase tracking-wider">
            Global Central-Bank Decision Roster
          </h2>
          <p className="text-xs text-[#5B6779]">
            Full policy rates, vote splits, last actions, and verified statement URLs.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-[#F6F8FB] text-[#0B1220]">
                <th className="py-2.5 px-3 font-bold">Central Bank</th>
                <th className="py-2.5 px-3 font-bold">Decision Date</th>
                <th className="py-2.5 px-3 font-bold text-center">Action</th>
                <th className="py-2.5 px-3 font-bold text-right">Policy Rate</th>
                <th className="py-2.5 px-3 font-bold text-center">Vote</th>
                <th className="py-2.5 px-3 font-bold">Guidance Summary</th>
                <th className="py-2.5 px-3 font-bold text-right">Official Record</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E9F0]">
              {FALLBACK_POLICY_EVENTS.map((event) => {
                const isHike = event.action === 'hike';
                const isCut = event.action === 'cut';

                return (
                  <tr key={event.id} className="hover:bg-[#F6F8FB] transition">
                    <td className="py-3 px-3 font-bold text-[#0B1220]">
                      <div className="flex items-center gap-1.5">
                        <span className="bg-[#F6F8FB] border border-[#E4E9F0] px-1.5 py-0.5 rounded">
                          {event.bank_code}
                        </span>
                        <span className="text-[#5B6779] text-[11px]">({event.rate_name})</span>
                      </div>
                    </td>
                    <td className="py-3 px-3 text-[#24303F]">{event.decision_date}</td>
                    <td className="py-3 px-3 text-center">
                      <span
                        className={`text-[11px] font-bold px-2 py-0.5 rounded uppercase ${
                          isHike
                            ? 'bg-[#FEF2F2] text-[#B42318] border border-[#FBD5D5]'
                            : isCut
                            ? 'bg-[#F0FDF4] text-[#067647] border border-[#BBF0CC]'
                            : 'bg-[#F6F8FB] text-[#5B6779] border border-[#E4E9F0]'
                        }`}
                      >
                        {event.action} {event.change_bp !== 0 ? `(${event.change_bp > 0 ? `+${event.change_bp}` : event.change_bp} bp)` : ''}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-right font-extrabold text-[#0B1220]">
                      {event.rate_value}%
                    </td>
                    <td className="py-3 px-3 text-center text-[#24303F]">
                      <span className="bg-[#F6F8FB] px-1.5 py-0.5 rounded border border-[#E4E9F0]">
                        {event.vote || 'Unanimous'}
                      </span>
                    </td>
                    <td className="py-3 px-3 text-[#5B6779] max-w-xs truncate" title={event.guidance_summary}>
                      {event.guidance_summary}
                    </td>
                    <td className="py-3 px-3 text-right">
                      {event.statement_url ? (
                        <a
                          href={event.statement_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[#0E63C4] hover:underline inline-flex items-center gap-1 font-semibold"
                        >
                          Statement <ExternalLink className="w-3 h-3" />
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
