'use client';

import { useState, useMemo } from 'react';
import { SENATE_2026 } from '@/lib/senate-data';
import { ratingBgClass, ratingLabel, confidenceBadge, partyColor } from '@/lib/utils';
import type { RaceEntry, RatingValue } from '@/lib/types';

type SortField = 'state' | 'rating' | 'confidence';
type FilterRating = 'all' | 'competitive' | 'safe';

const RATING_ORDER: RatingValue[] = ['safe_d', 'likely_d', 'lean_d', 'toss_up', 'lean_r', 'likely_r', 'safe_r'];

function getCookRating(race: RaceEntry): RatingValue {
  const cook = race.ratings.find(r => r.rater === 'cook');
  return cook?.value || 'toss_up';
}

export function SenateRaceTable() {
  const [sortField, setSortField] = useState<SortField>('rating');
  const [filterRating, setFilterRating] = useState<FilterRating>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedRace, setExpandedRace] = useState<string | null>(null);

  const filteredRaces = useMemo(() => {
    let races = [...SENATE_2026];

    // Filter
    if (filterRating === 'competitive') {
      races = races.filter(r => {
        const rating = getCookRating(r);
        return ['toss_up', 'lean_d', 'lean_r'].includes(rating);
      });
    } else if (filterRating === 'safe') {
      races = races.filter(r => {
        const rating = getCookRating(r);
        return ['safe_d', 'safe_r', 'likely_d', 'likely_r'].includes(rating);
      });
    }

    // Search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      races = races.filter(r =>
        r.state.toLowerCase().includes(q) ||
        r.stateAbbr.toLowerCase().includes(q) ||
        r.candidates.some(c => c.name.toLowerCase().includes(q))
      );
    }

    // Sort
    races.sort((a, b) => {
      if (sortField === 'state') return a.state.localeCompare(b.state);
      if (sortField === 'confidence') return a.confidence.localeCompare(b.confidence);
      // rating sort: competitive first
      const ai = RATING_ORDER.indexOf(getCookRating(a));
      const bi = RATING_ORDER.indexOf(getCookRating(b));
      const distA = Math.abs(ai - 3);
      const distB = Math.abs(bi - 3);
      return distA - distB;
    });

    return races;
  }, [sortField, filterRating, searchQuery]);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl overflow-hidden backdrop-blur-sm">
      {/* Header Controls */}
      <div className="p-4 border-b border-slate-800 space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div>
            <h2 className="text-lg font-bold text-white">Senate Races — Tier 1</h2>
            <p className="text-xs text-slate-500">
              {SENATE_2026.length} contests · {SENATE_2026.filter(r => r.isSpecialElection).length} special elections
            </p>
          </div>
          <div className="flex gap-2">
            {(['all', 'competitive', 'safe'] as FilterRating[]).map(f => (
              <button
                key={f}
                onClick={() => setFilterRating(f)}
                className={`text-xs px-3 py-1.5 rounded-lg font-semibold transition-all ${
                  filterRating === f
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'
                    : 'bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700'
                }`}
              >
                {f === 'all' ? `All (${SENATE_2026.length})` : f === 'competitive' ? 'Competitive' : 'Safe/Likely'}
              </button>
            ))}
          </div>
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Search state or candidate..."
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            className="flex-1 bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500"
          />
          <select
            value={sortField}
            onChange={e => setSortField(e.target.value as SortField)}
            className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-sm text-slate-300 focus:outline-none focus:ring-2 focus:ring-blue-500/50"
          >
            <option value="rating">Sort: Competitiveness</option>
            <option value="state">Sort: State A-Z</option>
            <option value="confidence">Sort: Data Confidence</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="text-xs text-slate-500 border-b border-slate-800">
              <th className="px-4 py-3 text-left font-semibold">State</th>
              <th className="px-4 py-3 text-left font-semibold">Seat</th>
              <th className="px-4 py-3 text-left font-semibold">Rating(s)</th>
              <th className="px-4 py-3 text-left font-semibold">Candidates</th>
              <th className="px-4 py-3 text-left font-semibold">Data</th>
            </tr>
          </thead>
          <tbody>
            {filteredRaces.map(race => {
              const isExpanded = expandedRace === race.raceId;
              const badge = confidenceBadge(race.confidence);
              return (
                <tr
                  key={race.raceId}
                  className="border-b border-slate-800/50 hover:bg-slate-800/30 cursor-pointer transition-colors"
                  onClick={() => setExpandedRace(isExpanded ? null : race.raceId)}
                >
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{race.stateAbbr}</span>
                      <span className="text-xs text-slate-400">{race.state}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="text-xs text-slate-400">
                      {race.seatClass}
                      {race.isSpecialElection && (
                        <span className="ml-1 text-amber-400 font-semibold">Special</span>
                      )}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1 flex-wrap">
                      {race.ratings.map((rt, i) => (
                        <span
                          key={i}
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${ratingBgClass(rt.value)}`}
                          title={`${rt.rater}: ${rt.verbatimLabel} (${rt.asOfDate})`}
                        >
                          {rt.rater === 'cook' ? 'C' : rt.rater === 'sabato' ? 'S' : 'IE'}: {ratingLabel(rt.value)}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    {race.candidates.length > 0 ? (
                      <div className="space-y-0.5">
                        {race.candidates.slice(0, isExpanded ? undefined : 2).map((c, i) => (
                          <div key={i} className="flex items-center gap-2 text-xs">
                            <span
                              className="w-2 h-2 rounded-full flex-shrink-0"
                              style={{ backgroundColor: partyColor(c.party) }}
                            />
                            <span className="text-white font-medium">{c.name}</span>
                            <span className="text-slate-500">({c.party})</span>
                            {c.incumbent && <span className="text-[9px] text-emerald-400 font-semibold">INC</span>}
                          </div>
                        ))}
                        {!isExpanded && race.candidates.length > 2 && (
                          <span className="text-[10px] text-slate-500">+{race.candidates.length - 2} more</span>
                        )}
                      </div>
                    ) : (
                      <span className="text-[10px] text-amber-400 italic">Pending primary</span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${badge.className}`}>
                      {badge.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {filteredRaces.length === 0 && (
        <div className="p-8 text-center text-slate-500 text-sm">
          No races match your search.
        </div>
      )}
    </div>
  );
}
