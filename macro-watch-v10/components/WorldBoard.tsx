'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { Observation } from '@/lib/types';
import { COUNTRIES } from '@/lib/countries';
import { calculateRegionScore, calculateDivergenceRows } from '@/lib/severity';
import { ExternalLink, Filter, ArrowUpRight, ArrowDownRight, Minus, AlertCircle, Info, Clock } from 'lucide-react';

interface WorldBoardProps {
  initialObservations: Observation[];
}

export default function WorldBoard({ initialObservations }: WorldBoardProps) {
  const [selectedRegion, setSelectedRegion] = useState<string>('ALL');
  const [selectedSurprise, setSelectedSurprise] = useState<string>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const divergenceRows = useMemo(() => calculateDivergenceRows(), []);

  const scoredRegions = useMemo(() => {
    return COUNTRIES.map((c) => {
      const score = calculateRegionScore(c.iso);
      return {
        country: c,
        score,
      };
    });
  }, []);

  const filteredObservations = useMemo(() => {
    return initialObservations.filter((obs) => {
      if (selectedRegion !== 'ALL' && obs.country_iso !== selectedRegion) {
        return false;
      }
      if (selectedSurprise !== 'ALL' && obs.surprise_direction !== selectedSurprise) {
        return false;
      }
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        const matchSlug = obs.indicator_slug.toLowerCase().includes(q);
        const matchPeriod = obs.period_label.toLowerCase().includes(q);
        const matchCountry = obs.country_iso.toLowerCase().includes(q);
        const matchNotes = obs.notes?.toLowerCase().includes(q);
        if (!matchSlug && !matchPeriod && !matchCountry && !matchNotes) {
          return false;
        }
      }
      return true;
    });
  }, [initialObservations, selectedRegion, selectedSurprise, searchQuery]);

  return (
    <div className="space-y-8">
      {/* 1. Scored Region Table / Cards */}
      <section>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B1220] font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E63C4]" />
              Macro Stance & Momentum Scoreboard
            </h2>
            <p className="text-xs text-[#5B6779]">
              Deterministic composite score (−10 to +10) exposing all 5 sub-components: Policy Stance, Inflation, Growth, Labour & Conditions.
            </p>
          </div>
          <span className="text-[11px] font-mono bg-[#EBF3FD] text-[#0A3F73] px-2 py-0.5 rounded border border-[#CBD5E1]">
            Formula: w1·Policy + w2·Inflation + w3·Growth + w4·Labour + w5·Financial
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {scoredRegions.map(({ country, score }) => {
            const isTight = score.totalScore < -2;
            const isAccommodative = score.totalScore > 2;

            return (
              <div
                key={country.iso}
                className="bg-[#FFFFFF] border border-[#E4E9F0] hover:border-[#CBD5E1] p-3.5 rounded-xl shadow-xs transition"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono font-bold text-xs bg-[#F6F8FB] border border-[#E4E9F0] px-1.5 py-0.5 rounded text-[#0B1220]">
                      {country.iso}
                    </span>
                    <Link
                      href={`/country/${country.iso}`}
                      className="font-bold text-sm text-[#0B1220] hover:text-[#0E63C4] transition truncate"
                    >
                      {country.name}
                    </Link>
                  </div>
                  <span
                    className={`font-mono font-extrabold text-sm px-2 py-0.5 rounded ${
                      isTight
                        ? 'text-[#B42318] bg-[#FEF2F2] border border-[#FBD5D5]'
                        : isAccommodative
                        ? 'text-[#067647] bg-[#F0FDF4] border border-[#BBF0CC]'
                        : 'text-[#8A6100] bg-[#FFFBEB] border border-[#FCE8A5]'
                    }`}
                  >
                    {score.totalScore > 0 ? `+${score.totalScore}` : score.totalScore}
                  </span>
                </div>

                <div className="text-[11px] font-mono text-[#5B6779] space-y-1 pt-1 border-t border-[#E4E9F0]">
                  <div className="flex justify-between">
                    <span>Policy Stance:</span>
                    <span className="font-semibold text-[#24303F]">{score.components.policy_stance > 0 ? `+${score.components.policy_stance}` : score.components.policy_stance}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Inflation Momentum:</span>
                    <span className="font-semibold text-[#24303F]">{score.components.inflation_momentum > 0 ? `+${score.components.inflation_momentum}` : score.components.inflation_momentum}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Growth Momentum:</span>
                    <span className="font-semibold text-[#24303F]">{score.components.growth_momentum > 0 ? `+${score.components.growth_momentum}` : score.components.growth_momentum}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Labour Market:</span>
                    <span className="font-semibold text-[#24303F]">{score.components.labour > 0 ? `+${score.components.labour}` : score.components.labour}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Financial Conditions:</span>
                    <span className="font-semibold text-[#24303F]">{score.components.financial_conditions > 0 ? `+${score.components.financial_conditions}` : score.components.financial_conditions}</span>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-[#E4E9F0] flex justify-between items-center text-[10px] font-mono text-[#8494A8]">
                  <span>{country.centralBank}</span>
                  <Link href={`/country/${country.iso}`} className="text-[#0E63C4] hover:underline flex items-center gap-0.5">
                    Dossier →
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 2. Signature View: Divergence Table */}
      <section className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B1220] font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#067647]" />
              Major Economy Divergence Matrix
            </h2>
            <p className="text-xs text-[#5B6779]">
              Policy Rate vs Core Inflation vs Real Policy Rate (Derived) with 3-Print Momentum Arrows.
            </p>
          </div>
          <div className="text-[11px] font-mono text-[#5B6779] bg-[#F6F8FB] px-2 py-1 rounded border border-[#E4E9F0]">
            * Real Policy Rate = Policy Rate − Core CPI YoY (Derived by Macro.Watch)
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-[#F6F8FB] text-[#0B1220]">
                <th className="py-2.5 px-3 font-bold">Economy</th>
                <th className="py-2.5 px-3 font-bold">Central Bank</th>
                <th className="py-2.5 px-3 font-bold text-right">Policy Rate</th>
                <th className="py-2.5 px-3 font-bold text-right">Core CPI YoY</th>
                <th className="py-2.5 px-3 font-bold text-right">
                  Real Policy Rate <span className="text-[10px] text-[#0E63C4] font-normal bg-[#EBF3FD] px-1 py-0.2 rounded ml-1">DERIVED</span>
                </th>
                <th className="py-2.5 px-3 font-bold text-center">3-Print Trend</th>
                <th className="py-2.5 px-3 font-bold">Growth Trend</th>
                <th className="py-2.5 px-3 font-bold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E9F0]">
              {divergenceRows.map((row) => {
                const isRealPositive = row.realPolicyRate > 0;
                return (
                  <tr key={row.countryIso} className="hover:bg-[#F6F8FB] transition">
                    <td className="py-2.5 px-3 font-bold text-[#0B1220] flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#CBD5E1]" />
                      <Link href={`/country/${row.countryIso}`} className="hover:text-[#0E63C4]">
                        {row.countryIso}
                      </Link>
                    </td>
                    <td className="py-2.5 px-3 text-[#5B6779]">{row.centralBank}</td>
                    <td className="py-2.5 px-3 text-right font-bold text-[#0B1220]">{row.policyRate}%</td>
                    <td className="py-2.5 px-3 text-right text-[#24303F]">{row.coreInflation}%</td>
                    <td className="py-2.5 px-3 text-right">
                      <span
                        className={`font-bold px-1.5 py-0.5 rounded ${
                          isRealPositive
                            ? 'text-[#067647] bg-[#F0FDF4] border border-[#BBF0CC]'
                            : 'text-[#B42318] bg-[#FEF2F2] border border-[#FBD5D5]'
                        }`}
                      >
                        {row.realPolicyRate > 0 ? `+${row.realPolicyRate.toFixed(2)}%` : `${row.realPolicyRate.toFixed(2)}%`}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      <span className="font-mono text-xs tracking-wider bg-[#F6F8FB] px-2 py-0.5 rounded border border-[#E4E9F0]">
                        {row.directionArrows}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#24303F]">{row.growthTrend}</td>
                    <td className="py-2.5 px-3 text-right">
                      <Link
                        href={`/country/${row.countryIso}`}
                        className="text-[#0E63C4] hover:underline text-[11px] font-medium"
                      >
                        View Dossier →
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. Newest Observations Stream (Dense rows with full provenance) */}
      <section className="bg-[#FFFFFF] border border-[#E4E9F0] rounded-xl p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-[#0B1220] font-mono flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#0E63C4]" />
              Newest Verified Observations Stream
            </h2>
            <p className="text-xs text-[#5B6779]">
              Reverse-chronological by publication date. Revisions never overwrite prior vintages.
            </p>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {/* Search */}
            <input
              type="text"
              placeholder="Search indicator, period, country…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="px-2.5 py-1 rounded bg-[#F6F8FB] border border-[#E4E9F0] text-[#0B1220] placeholder-[#8494A8] focus:outline-hidden focus:ring-1 focus:ring-[#0E63C4]"
            />

            {/* Region Filter */}
            <select
              value={selectedRegion}
              onChange={(e) => setSelectedRegion(e.target.value)}
              className="px-2.5 py-1 rounded bg-[#F6F8FB] border border-[#E4E9F0] text-[#0B1220] focus:outline-hidden"
            >
              <option value="ALL">All Regions</option>
              <option value="USA">USA</option>
              <option value="EA">Euro Area (EA)</option>
              <option value="CHN">China (CHN)</option>
              <option value="JPN">Japan (JPN)</option>
              <option value="GBR">United Kingdom (GBR)</option>
              <option value="IND">India (IND)</option>
              <option value="WLD">Global / IMF</option>
            </select>

            {/* Surprise Filter */}
            <select
              value={selectedSurprise}
              onChange={(e) => setSelectedSurprise(e.target.value)}
              className="px-2.5 py-1 rounded bg-[#F6F8FB] border border-[#E4E9F0] text-[#0B1220] focus:outline-hidden"
            >
              <option value="ALL">All Surprises</option>
              <option value="above">Above Consensus (▲)</option>
              <option value="in_line">In Line (=)</option>
              <option value="below">Below Consensus (▼)</option>
            </select>
          </div>
        </div>

        {/* Observations Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs font-mono">
            <thead>
              <tr className="border-b border-[#CBD5E1] bg-[#F6F8FB] text-[#0B1220]">
                <th className="py-2 px-3 font-bold">Release (UTC)</th>
                <th className="py-2 px-3 font-bold">Country</th>
                <th className="py-2 px-3 font-bold">Indicator</th>
                <th className="py-2 px-3 font-bold text-right">Actual</th>
                <th className="py-2 px-3 font-bold text-right">Consensus</th>
                <th className="py-2 px-3 font-bold text-center">Surprise</th>
                <th className="py-2 px-3 font-bold text-right">Prior</th>
                <th className="py-2 px-3 font-bold">Vintage / Source</th>
                <th className="py-2 px-3 font-bold text-right">Provenance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E9F0]">
              {filteredObservations.map((obs) => {
                const releaseDate = new Date(obs.release_time);
                const timeFormatted = `${releaseDate.toISOString().substring(5, 10)} ${releaseDate.toISOString().substring(11, 16)}`;

                return (
                  <tr key={obs.id} className="hover:bg-[#F6F8FB] transition">
                    <td className="py-2.5 px-3 text-[#5B6779] whitespace-nowrap flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#8494A8]" />
                      <span>{timeFormatted}</span>
                    </td>
                    <td className="py-2.5 px-3 font-bold text-[#0B1220]">
                      <span className="bg-[#F6F8FB] border border-[#E4E9F0] px-1.5 py-0.5 rounded">
                        {obs.country_iso}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-[#0B1220]">
                      <Link
                        href={`/indicator/${obs.indicator_slug}`}
                        className="font-bold hover:text-[#0E63C4] transition"
                      >
                        {obs.indicator_slug.toUpperCase().replace(/_/g, ' ')}
                      </Link>
                      <span className="text-[#8494A8] text-[11px] ml-1.5">({obs.period_label})</span>
                    </td>
                    <td className="py-2.5 px-3 text-right font-extrabold text-[#0B1220]">
                      {obs.value !== null ? `${obs.value}${obs.unit}` : 'no data'}
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#5B6779]">
                      {obs.consensus !== null ? `${obs.consensus}${obs.unit}` : <span className="text-[#8494A8] italic">no consensus</span>}
                    </td>
                    <td className="py-2.5 px-3 text-center">
                      {obs.surprise_direction === 'above' && (
                        <span className="text-[#B42318] bg-[#FEF2F2] border border-[#FBD5D5] px-1.5 py-0.2 rounded font-bold">
                          ▲ {obs.surprise !== null ? `+${obs.surprise.toFixed(2)}` : ''}
                        </span>
                      )}
                      {obs.surprise_direction === 'below' && (
                        <span className="text-[#067647] bg-[#F0FDF4] border border-[#BBF0CC] px-1.5 py-0.2 rounded font-bold">
                          ▼ {obs.surprise !== null ? obs.surprise.toFixed(2) : ''}
                        </span>
                      )}
                      {obs.surprise_direction === 'in_line' && (
                        <span className="text-[#5B6779] bg-[#F6F8FB] border border-[#E4E9F0] px-1.5 py-0.2 rounded">
                          = in line
                        </span>
                      )}
                      {!obs.surprise_direction && <span className="text-[#8494A8]">—</span>}
                    </td>
                    <td className="py-2.5 px-3 text-right text-[#5B6779]">
                      {obs.prior !== null ? `${obs.prior}${obs.unit}` : '—'}
                    </td>
                    <td className="py-2.5 px-3 text-[#24303F]">
                      <div className="flex items-center gap-1.5">
                        <span className="text-[10px] bg-[#EBF3FD] text-[#0A3F73] px-1.5 py-0.2 rounded font-semibold border border-[#CBD5E1]">
                          v.{obs.vintage}
                        </span>
                        {obs.revision_of && (
                          <span className="text-[10px] bg-[#FFFBEB] text-[#8A6100] px-1 py-0.2 rounded border border-[#FCE8A5]">
                            Revised
                          </span>
                        )}
                        <span className="text-[#5B6779] text-[11px] truncate max-w-[120px]">{obs.source_id.toUpperCase()}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-3 text-right">
                      {obs.source_url ? (
                        <a
                          href={obs.source_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-[#0E63C4] hover:underline"
                        >
                          Official <ExternalLink className="w-3 h-3" />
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

        <div className="mt-4 pt-3 border-t border-[#E4E9F0] flex flex-wrap items-center justify-between text-xs text-[#5B6779] font-mono">
          <span>Displaying {filteredObservations.length} of {initialObservations.length} historical records</span>
          <div className="flex gap-4">
            <Link href="/calendar" className="text-[#0E63C4] hover:underline">
              View Upcoming Release Calendar →
            </Link>
            <Link href="/archive" className="text-[#0E63C4] hover:underline">
              Access 24-Month Archive →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
