'use client';

import { useState, useMemo } from 'react';
import { SENATE_2026 } from '@/lib/senate-data';
import { ratingColor, ratingLabel, confidenceBadge } from '@/lib/utils';
import { US_STATE_PATHS, US_STATE_CENTROIDS } from './UsStatePaths';
import type { RaceEntry, RatingValue } from '@/lib/types';

function getStateRating(stateAbbr: string): RatingValue | null {
  const race = SENATE_2026.find(r => r.stateAbbr === stateAbbr && !r.isSpecialElection);
  if (!race || race.ratings.length === 0) return null;
  const cookRating = race.ratings.find(r => r.rater === 'cook');
  return (cookRating || race.ratings[0]).value;
}

function getStateRace(stateAbbr: string): RaceEntry | undefined {
  return SENATE_2026.find(r => r.stateAbbr === stateAbbr);
}

const senateStateAbbrs = new Set(SENATE_2026.map(r => r.stateAbbr));

export function SenateMap() {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const [tooltip, setTooltip] = useState<{ x: number; y: number; race: RaceEntry } | null>(null);

  const stateEntries = useMemo(() => {
    return Object.entries(US_STATE_PATHS).map(([stateName, path]) => {
      const centroid = US_STATE_CENTROIDS[stateName];
      const abbr = centroid?.abbr || stateName.slice(0, 2).toUpperCase();
      return { stateName, path, abbr, centroid };
    });
  }, []);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 backdrop-blur-sm">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-lg font-bold text-white">2026 Senate Map</h2>
          <p className="text-xs text-slate-500">
            35 seats (33 Class II + OH, FL specials) · Colored by Cook Political Report rating · Slate = no 2026 Senate seat
          </p>
        </div>
        <div className="flex gap-1.5 items-center flex-wrap justify-end">
          {(['safe_d', 'likely_d', 'lean_d', 'toss_up', 'lean_r', 'likely_r', 'safe_r'] as RatingValue[]).map(v => (
            <div key={v} className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: ratingColor(v) }} />
              <span className="text-[9px] text-slate-500">{ratingLabel(v)}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox="0 0 960 600"
          className="w-full h-auto"
          onMouseLeave={() => { setHoveredState(null); setTooltip(null); }}
        >
          {stateEntries.map(({ abbr, path }) => {
            const hasSenateRace = senateStateAbbrs.has(abbr);
            const rating = getStateRating(abbr);
            const fillColor = hasSenateRace && rating
              ? ratingColor(rating)
              : '#1e293b';
            const isHovered = hoveredState === abbr;

            return (
              <path
                key={abbr}
                d={path}
                fill={fillColor}
                stroke={isHovered ? '#fff' : '#334155'}
                strokeWidth={isHovered ? 2 : 0.5}
                opacity={isHovered ? 1 : hasSenateRace ? 0.85 : 0.4}
                className="cursor-pointer transition-all duration-150"
                onMouseEnter={(e) => {
                  setHoveredState(abbr);
                  const race = getStateRace(abbr);
                  if (race) {
                    const rect = (e.target as SVGPathElement).getBoundingClientRect();
                    setTooltip({ x: rect.x + rect.width / 2, y: rect.y, race });
                  }
                }}
                onMouseLeave={() => { setHoveredState(null); setTooltip(null); }}
              />
            );
          })}
        </svg>

        {tooltip && (
          <div
            className="absolute z-50 bg-slate-800 border border-slate-700 rounded-xl p-3 shadow-2xl min-w-[260px] pointer-events-none"
            style={{
              left: '50%',
              top: '10px',
              transform: 'translateX(-50%)',
            }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="font-bold text-white text-sm">{tooltip.race.state}</span>
              <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded border ${confidenceBadge(tooltip.race.confidence).className}`}>
                {confidenceBadge(tooltip.race.confidence).label}
              </span>
            </div>
            <div className="text-xs text-slate-400 mb-2">{tooltip.race.office}</div>
            {tooltip.race.ratings.length > 0 && (
              <div className="flex gap-1.5 mb-2 flex-wrap">
                {tooltip.race.ratings.map((rt, i) => (
                  <span
                    key={i}
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded text-white"
                    style={{ backgroundColor: ratingColor(rt.value) }}
                  >
                    {rt.rater.charAt(0).toUpperCase() + rt.rater.slice(1)}: {rt.verbatimLabel}
                  </span>
                ))}
              </div>
            )}
            {tooltip.race.candidates.length > 0 ? (
              <div className="space-y-1">
                {tooltip.race.candidates.map((c, i) => (
                  <div key={i} className="flex items-center justify-between text-xs">
                    <span className="text-white font-medium">{c.name}</span>
                    <span className="text-slate-400 text-[11px]">
                      {c.party} · {c.incumbent ? 'Incumbent' : c.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-[10px] text-amber-400">Candidates pending primary certification</p>
            )}
            {tooltip.race.notes && (
              <p className="text-[10px] text-slate-400 mt-2 border-t border-slate-700 pt-2 leading-relaxed">{tooltip.race.notes}</p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
