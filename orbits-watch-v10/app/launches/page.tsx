import React from 'react';
import { SEED_LAUNCHES } from '../../lib/fallback-data';
import { formatLaunchDate } from '../../lib/scales';

export default function LaunchesPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold font-display text-text">Orbital Launch Manifest</h1>
        <p className="text-sm text-text-muted">Upcoming launches with mandatory NET / Target / Confirmed qualifiers</p>
      </div>

      <div className="space-y-4">
        {SEED_LAUNCHES.map((l) => (
          <div key={l.id} className="bg-white border border-border rounded-xl p-5 shadow-sm flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <div className="font-bold text-text text-base">{l.mission}</div>
              <div className="text-xs text-text-muted font-mono">{l.vehicle} · {l.provider} · {l.pad}</div>
            </div>
            <div className="text-right font-mono text-sm">
              <span className="bg-brand-soft text-brand-ink px-2 py-0.5 rounded text-xs uppercase font-bold mr-2">
                {l.dateConfidence}
              </span>
              <span>{formatLaunchDate(l)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
