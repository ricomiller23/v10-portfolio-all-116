'use client';

import { buildCoverageReport } from '@/lib/coverage';
import type { CoverageTier } from '@/lib/types';

function TierRow({ tier }: { tier: CoverageTier }) {
  const pct = tier.totalContests
    ? Math.round((tier.verifiedContests / tier.totalContests) * 100)
    : 0;
  const statusColors = {
    shipped: 'bg-emerald-500',
    in_progress: 'bg-amber-500',
    planned: 'bg-slate-600',
  };
  const statusLabels = {
    shipped: 'Live',
    in_progress: 'Building',
    planned: 'Planned',
  };

  return (
    <div className="group">
      <div className="flex items-center justify-between mb-1.5">
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-300">T{tier.tier}</span>
          <span className="text-sm font-semibold text-white">{tier.label}</span>
          <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded ${statusColors[tier.status]} text-white uppercase tracking-wider`}>
            {statusLabels[tier.status]}
          </span>
        </div>
        <div className="text-right">
          <span className="text-xs font-mono text-slate-400">
            {tier.verifiedContests}{tier.totalContests !== null ? `/${tier.totalContests}` : ''} verified
          </span>
          {tier.totalContests !== null && (
            <span className="text-xs font-mono text-slate-500 ml-2">({pct}%)</span>
          )}
        </div>
      </div>
      <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-700 ${
            tier.status === 'shipped' ? 'bg-gradient-to-r from-emerald-500 to-emerald-400' :
            tier.status === 'in_progress' ? 'bg-gradient-to-r from-amber-500 to-amber-400' :
            'bg-slate-700'
          }`}
          style={{ width: tier.totalContests ? `${pct}%` : '0%' }}
        />
      </div>
      <p className="text-[10px] text-slate-500 mt-1 leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity">
        {tier.notes}
      </p>
    </div>
  );
}

export function CoverageGauge() {
  const report = buildCoverageReport();
  const totalVerified = report.tiers.reduce((s, t) => s + t.verifiedContests, 0);
  const totalKnown = report.tiers.reduce((s, t) => s + (t.totalContests || 0), 0);

  return (
    <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-5 backdrop-blur-sm">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-white">Coverage Report</h2>
          <p className="text-xs text-slate-500 mt-0.5">
            {totalVerified} of {totalKnown} known contests verified · Hover tiers for details
          </p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-black text-emerald-400 font-mono">
            {totalKnown > 0 ? Math.round((totalVerified / totalKnown) * 100) : 0}%
          </div>
          <div className="text-[10px] text-slate-500 uppercase tracking-wider">Overall</div>
        </div>
      </div>

      <div className="space-y-4">
        {report.tiers.map(tier => (
          <TierRow key={tier.tier} tier={tier} />
        ))}
      </div>

      <div className="border-t border-slate-800 pt-3">
        <p className="text-[10px] text-slate-600 leading-relaxed">
          {report.disclaimer}
        </p>
      </div>
    </div>
  );
}
