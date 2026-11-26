"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { format } from 'date-fns';
import { ArrowLeft, Share2, ShieldAlert, Network } from 'lucide-react';

export default function EntityDetailsV4() {
  const { id } = useParams();
  const router = useRouter();
  const [entity, setEntity] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/v4/entity/${id}`)
      .then(res => res.json())
      .then(json => {
        if (json.success) setEntity(json.data);
        setLoading(false);
      });
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-v4-primary" />
    </div>
  );

  if (!entity) return (
    <div className="min-h-screen flex items-center justify-center flex-col gap-4">
      <h2 className="text-2xl font-bold text-v4-text-muted">Target Not Found</h2>
      <button onClick={() => router.back()} className="text-v4-primary">Go Back</button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      {/* Header */}
      <div className="mb-12 flex items-center justify-between">
        <button onClick={() => router.back()} className="p-3 v4-glass-card hover:text-v4-primary">
          <ArrowLeft size={20} />
        </button>
        <div className="flex gap-3">
          <button className="p-3 v4-glass-card hover:text-v4-primary"><Share2 size={20} /></button>
          <button className="px-6 py-3 bg-v4-primary text-black font-bold rounded-xl hover:scale-105 transition-all">
            Add to Watchlist
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Dossier Sidebar */}
        <div className="lg:col-span-1 space-y-6">
          <div className="v4-glass-card p-8">
            <div className="w-20 h-20 rounded-3xl bg-v4-primary/10 border-2 border-v4-primary flex items-center justify-center mb-6 v4-glow-text">
              <span className="text-3xl font-bold text-v4-primary">
                {entity.name.substring(0, 1)}
              </span>
            </div>
            <h1 className="text-3xl font-bold font-outfit mb-2 leading-tight">{entity.entity_name || entity.name}</h1>
            <div className="flex gap-2 mb-6">
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-v4-primary uppercase">
                {entity.ticker || 'Private'}
              </span>
              <span className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold text-v4-text-muted uppercase">
                {entity.cik}
              </span>
            </div>

            <div className="space-y-4 pt-6 border-t border-white/5 text-sm">
              <div className="flex justify-between">
                <span className="text-v4-text-muted uppercase text-[10px] font-bold">Role</span>
                <span className="text-white font-medium uppercase tracking-widest">{entity.role}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-v4-text-muted uppercase text-[10px] font-bold">Market Tier</span>
                <span className="text-v4-primary font-medium">{entity.marketTier || 'OTCPK'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-v4-text-muted uppercase text-[10px] font-bold">Updated</span>
                <span className="text-white">{format(new Date(entity.updatedAt), 'MMM d, yyyy')}</span>
              </div>
            </div>
          </div>

          <div className="v4-glass-card p-6 bg-v4-accent/5 border-v4-accent/20">
            <div className="flex items-center gap-3 text-v4-accent mb-4 font-bold text-sm uppercase">
              <ShieldAlert size={16} />
              Forensic Risk Level
            </div>
            <div className="text-3xl font-bold font-outfit mb-1">Elevated</div>
            <p className="text-v4-text-muted text-xs leading-relaxed">
              Target has multiple Form 4 filings with complex footnotes indicating potential liquidity signals.
            </p>
          </div>
        </div>

        {/* Intelligence Center */}
        <div className="lg:col-span-2 space-y-8">
          {/* Relationship Graph (Conceptual) */}
          <div className="v4-glass-card p-8 h-[300px] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,242,255,0.05)_0%,transparent_70%)]" />
            <div className="z-10 flex flex-col items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-v4-primary/20 border-2 border-v4-primary flex items-center justify-center animate-pulse">
                <Network size={32} className="text-v4-primary" />
              </div>
              <div className="text-center">
                <h3 className="font-bold font-outfit text-xl mb-1">Relationship Graph</h3>
                <p className="text-v4-text-muted text-sm">Connected to {(entity.filingsAsIssuer?.length || 0) + (entity.filingsAsInsider?.length || 0)} forensic events</p>
              </div>
            </div>
            
            {/* Background elements to represent "nodes" */}
            <div className="absolute top-1/4 left-1/4 w-8 h-8 rounded-full bg-v4-primary/10 border border-v4-primary/30 blur-[1px]" />
            <div className="absolute bottom-1/4 right-1/4 w-12 h-12 rounded-full bg-v4-accent/10 border border-v4-accent/30 blur-[1px]" />
            <div className="absolute top-1/2 right-1/3 w-6 h-6 rounded-full bg-v4-secondary/10 border border-v4-secondary/30 blur-[1px]" />
          </div>

          {/* Filing History */}
          <div>
            <h2 className="text-xl font-bold font-outfit mb-6 flex items-center gap-3">
              Forensic Record
              <span className="text-xs font-normal text-v4-text-muted">({entity.filingsAsIssuer?.length || 0} items)</span>
            </h2>
            <div className="space-y-4">
              {entity.filingsAsIssuer?.map((filing: unknown) => (
                <div key={filing.id} className="v4-glass-card p-6 flex items-center justify-between hover:border-v4-primary/30 transition-all cursor-pointer">
                  <div>
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-lg font-bold">Form {filing.formType}</span>
                      <span className="text-xs text-v4-text-muted uppercase">{format(new Date(filing.filedAt), 'MMMM d, yyyy')}</span>
                    </div>
                    <p className="text-sm text-v4-text-secondary truncate max-w-md">
                      {filing.aiSummary || 'Automated score detected with elevated risk signals.'}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl border border-v4-primary/20 flex flex-col items-center justify-center bg-v4-primary/5">
                      <span className="text-[10px] font-bold text-v4-text-muted uppercase">Score</span>
                      <span className="text-sm font-bold text-v4-primary">{filing.score}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
