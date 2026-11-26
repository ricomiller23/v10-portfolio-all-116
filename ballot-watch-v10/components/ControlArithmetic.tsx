'use client';

import { SENATE_2026 } from '@/lib/senate-data';
import type { RatingValue } from '@/lib/types';

/**
 * Senate Control Arithmetic
 * 
 * Current Senate composition (119th Congress): 53 Republicans - 47 Democrats & Independents
 * Seats up in 2026: 35 total (33 Class II regular + 2 special in OH & FL)
 *   - Republicans defending: 22 seats (20 Class II + 2 specials)
 *   - Democrats defending: 13 seats (13 Class II)
 * 
 * Seats NOT up in 2026:
 *   - Republican holdovers: 53 - 22 = 31 seats
 *   - Democratic/Independent holdovers: 47 - 13 = 34 seats
 * 
 * Majority threshold: 51 seats (or 50 with Vice President tiebreak)
 *   - Republicans need 20 of 35 seats up to retain 51-seat majority
 *   - Democrats need 17 of 35 seats up to reach 51-seat majority (or 16 for 50-50 tiebreak)
 */

function getCookRating(race: typeof SENATE_2026[0]): RatingValue {
  const cook = race.ratings.find(r => r.rater === 'cook');
  return cook?.value || 'toss_up';
}

export function ControlArithmetic() {
  const ratingCounts: Record<RatingValue, number> = {
    safe_d: 0, likely_d: 0, lean_d: 0, toss_up: 0, lean_r: 0, likely_r: 0, safe_r: 0,
  };

  SENATE_2026.forEach(race => {
    const rating = getCookRating(race);
    ratingCounts[rating]++;
  });

  const repHoldovers = 31;
  const demHoldovers = 34;
  const notUp = repHoldovers + demHoldovers; // 65

  const categories = [
    { label: 'Safe D', count: ratingCounts.safe_d, color: 'bg-blue-900', textColor: 'text-white' },
    { label: 'Likely D', count: ratingCounts.likely_d, color: 'bg-blue-600', textColor: 'text-white' },
    { label: 'Lean D', count: ratingCounts.lean_d, color: 'bg-blue-400', textColor: 'text-slate-950' },
    { label: 'Toss-Up', count: ratingCounts.toss_up, color: 'bg-purple-500', textColor: 'text-white' },
    { label: 'Lean R', count: ratingCounts.lean_r, color: 'bg-red-400', textColor: 'text-slate-950' },
    { label: 'Likely R', count: ratingCounts.likely_r, color: 'bg-red-600', textColor: 'text-white' },
    { label: 'Safe R', count: ratingCounts.safe_r, color: 'bg-red-900', textColor: 'text-white' },
  ];

  const demLeaning = ratingCounts.safe_d + ratingCounts.likely_d + ratingCounts.lean_d;
  const repLeaning = ratingCounts.safe_r + ratingCounts.likely_r + ratingCounts.lean_r;

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm shadow-xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold text-white tracking-tight">Senate Control Arithmetic</h2>
            <span className="text-[10px] font-bold bg-slate-800 border border-slate-700 text-slate-300 px-2 py-0.5 rounded-full">
              35 Seats in Play
            </span>
          </div>
          <p className="text-xs text-slate-400 mt-0.5">
            Verbatim Cook Political Report ratings · 51 seats needed for majority control
          </p>
        </div>
        <div className="text-xs text-slate-400 bg-slate-950/60 px-3 py-1.5 rounded-lg border border-slate-800">
          Holdovers: <strong className="text-blue-400">{demHoldovers} D</strong> / <strong className="text-red-400">{repHoldovers} R</strong> ({notUp} total)
        </div>
      </div>

      {/* Rating bar */}
      <div className="flex rounded-xl overflow-hidden h-10 mb-4 border border-slate-700/50 shadow-inner">
        {categories.map(cat => (
          cat.count > 0 && (
            <div
              key={cat.label}
              className={`${cat.color} ${cat.textColor} flex items-center justify-center text-xs font-bold transition-all`}
              style={{ width: `${(cat.count / 35) * 100}%` }}
              title={`${cat.label}: ${cat.count} seat${cat.count !== 1 ? 's' : ''}`}
            >
              {cat.count > 0 && `${cat.label.replace('Safe ', 'S-').replace('Likely ', 'L-').replace('Lean ', 'Ln-')} (${cat.count})`}
            </div>
          )
        ))}
      </div>

      {/* Legend & Seat Counts */}
      <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
        {categories.map(cat => (
          <div key={cat.label} className="text-center bg-slate-950/50 rounded-xl p-2.5 border border-slate-800/80">
            <div className={`${cat.color} rounded-lg py-1.5 mb-1.5 shadow-sm`}>
              <span className={`text-xl font-black ${cat.textColor}`}>{cat.count}</span>
            </div>
            <span className="text-[11px] text-slate-400 font-semibold block">{cat.label}</span>
          </div>
        ))}
      </div>

      {/* Path to 51 calculation */}
      <div className="mt-5 pt-4 border-t border-slate-800 grid grid-cols-1 md:grid-cols-3 gap-4 text-xs items-center">
        <div className="bg-blue-950/30 border border-blue-900/40 rounded-xl p-3">
          <div className="flex items-center justify-between">
            <span className="text-blue-400 font-bold uppercase tracking-wider text-[11px]">Democratic Path</span>
            <span className="text-blue-200 font-mono font-bold text-sm">{demLeaning + demHoldovers} Seats</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {demHoldovers} holdovers + {demLeaning} safe/likely/lean seats. Needs <strong className="text-blue-300">{Math.max(0, 51 - (demLeaning + demHoldovers))}</strong> of {ratingCounts.toss_up} toss-ups for 51.
          </p>
        </div>

        <div className="text-center px-2 py-1 bg-slate-950/80 rounded-xl border border-slate-800">
          <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Battleground Deciders</div>
          <div className="text-2xl font-black text-purple-400 my-0.5">{ratingCounts.toss_up}</div>
          <div className="text-[11px] text-slate-400">Pure Toss-Up Seats (GA, ME, NC)</div>
        </div>

        <div className="bg-red-950/30 border border-red-900/40 rounded-xl p-3">
          <div className="flex items-center justify-between">
            <span className="text-red-400 font-bold uppercase tracking-wider text-[11px]">Republican Path</span>
            <span className="text-red-200 font-mono font-bold text-sm">{repLeaning + repHoldovers} Seats</span>
          </div>
          <p className="text-[11px] text-slate-400 mt-1">
            {repHoldovers} holdovers + {repLeaning} safe/likely/lean seats. Needs <strong className="text-red-300">{Math.max(0, 51 - (repLeaning + repHoldovers))}</strong> of {ratingCounts.toss_up} toss-ups for 51.
          </p>
        </div>
      </div>

      <p className="text-[10px] text-slate-500 mt-3 italic">
        * Toss-up races are unallocated to either party. Nonpartisan raters evaluated independently. No synthetic jitter or probabilistic model projection is applied.
      </p>
    </div>
  );
}
