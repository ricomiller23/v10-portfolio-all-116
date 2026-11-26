"use client";

import React, { useEffect, useState } from 'react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

export default function V4Dashboard() {
  const [filings, setFilings] = useState<unknown[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    fetch('/api/v4/filings')
      .then(res => res.json())
      .then(json => {
        if (json.success) setFilings(json.data);
        setLoading(false);
      });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header Section */}
      <header className="mb-12 flex justify-between items-end">
        <div>
          <h1 className="text-4xl font-bold font-outfit mb-2 v4-glow-text">
            Forensic Intelligence
          </h1>
          <p className="text-v4-text-secondary">
            Real-time insider scout & liquidity signal detection
          </p>
        </div>
        <div className="flex gap-3">
          <div className="px-4 py-2 v4-glass-card border-v4-primary/20 text-v4-primary text-sm font-medium">
            41 New Today
          </div>
          <div className="px-4 py-2 v4-glass-card border-v4-accent/20 text-v4-accent text-sm font-medium">
            3 High Risk
          </div>
        </div>
      </header>

      {/* Main Feed */}
      <div className="grid grid-cols-1 gap-6">
        {loading ? (
          <div className="h-64 flex items-center justify-center">
            <div className="animate-pulse text-v4-primary font-medium">Analyzing SEC Stream...</div>
          </div>
        ) : filings.length === 0 ? (
          <div className="v4-glass-card p-12 text-center text-v4-text-muted">
            No intelligence signals detected in the current window.
          </div>
        ) : (
          filings.map((filing) => (
            <div 
              key={filing.id} 
              onClick={() => router.push(`/v4/entity/${filing.issuerId}`)}
              className="v4-glass-card p-6 flex items-center justify-between group cursor-pointer"
            >
              <div className="flex items-center gap-6">
                {/* Score Indicator */}
                <div className={`w-16 h-16 rounded-2xl flex flex-col items-center justify-center border-2 ${
                  filing.score >= 80 ? 'border-v4-danger text-v4-danger bg-v4-danger/10' :
                  filing.score >= 50 ? 'border-v4-warning text-v4-warning bg-v4-warning/10' :
                  'border-v4-primary text-v4-primary bg-v4-primary/10'
                }`}>
                  <span className="text-xs font-bold uppercase opacity-60">Score</span>
                  <span className="text-xl font-bold">{filing.score}</span>
                </div>

                {/* Filing Info */}
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-bold group-hover:text-v4-primary transition-colors">
                      {filing.issuer?.name}
                    </h3>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-xs font-mono uppercase tracking-wider text-v4-text-secondary">
                      {filing.formType}
                    </span>
                    {filing.issuer?.ticker && (
                      <span className="text-v4-primary font-bold">{filing.issuer.ticker}</span>
                    )}
                  </div>
                  <p className="text-v4-text-secondary text-sm">
                    {filing.insider?.name || ''} • {format(new Date(filing.filedAt), 'MMM d, h:mm a')}
                  </p>
                  {filing.aiSummary && (
                    <p className="mt-3 p-3 rounded-lg bg-v4-primary/5 border border-v4-primary/10 text-xs text-v4-primary/80 leading-relaxed italic">
                      {filing.aiSummary}
                    </p>
                  )}
                </div>
              </div>

              {/* Signals & Actions */}
              <div className="flex items-center gap-4">
                <div className="flex gap-2">
                  {filing.signals?.agedDebt && (
                    <span className="px-2 py-1 rounded-lg bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase border border-emerald-500/20">
                      Aged Debt
                    </span>
                  )}
                  {filing.signals?.restricted && (
                    <span className="px-2 py-1 rounded-lg bg-amber-500/10 text-amber-400 text-[10px] font-bold uppercase border border-amber-500/20">
                      Restricted
                    </span>
                  )}
                </div>
                <button className="px-5 py-2.5 rounded-xl bg-v4-primary text-black font-bold text-sm hover:scale-105 transition-transform">
                  Inspect
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
