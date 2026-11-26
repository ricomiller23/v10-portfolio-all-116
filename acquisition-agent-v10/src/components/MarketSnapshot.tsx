'use client';

import React from 'react';
import type { MarketSnapshot } from '@/lib/types';

interface StatCardProps {
    label: string;
    value: string | number;
    sub?: string;
    accent?: string;
    icon: string;
}

function StatCard({ label, value, sub, accent, icon }: StatCardProps) {
    return (
        <div className="stat-card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div>
                    <p className="stat-label">{label}</p>
                    <p className="stat-value" style={{ color: accent || 'var(--text-primary)' }}>
                        {value}
                    </p>
                    {sub && <p className="stat-sub">{sub}</p>}
                </div>
                <span style={{
                    fontSize: '1.5rem',
                    width: 44,
                    height: 44,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    background: 'var(--bg-elevated)',
                    borderRadius: 10,
                }}>
                    {icon}
                </span>
            </div>
        </div>
    );
}

export default function MarketSnapshotPanel({ data }: { data: MarketSnapshot }) {
    return (
        <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <span style={{ fontSize: '1.125rem' }}>📊</span>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Market Snapshot</h2>
                <span className="label-tactical" style={{ marginLeft: 'auto' }}>30-MILE RADIUS • SCOTTSDALE, AZ</span>
            </div>
            <div className="stat-grid">
                <StatCard
                    label="Active Roles"
                    value={data.activeRoles30mi}
                    sub="Within 30 miles"
                    accent="var(--acq-blue)"
                    icon="🎯"
                />
                <StatCard
                    label="Prime Targets"
                    value={data.primeTargets}
                    sub="High-value matches"
                    accent="var(--acq-crimson)"
                    icon="🔴"
                />
                <StatCard
                    label="Apps Submitted"
                    value={data.appsSubmitted}
                    sub="This session"
                    accent="var(--acq-green)"
                    icon="📤"
                />
                <StatCard
                    label="Strike Rate"
                    value={`${data.strikeRate}%`}
                    sub="Interview probability"
                    accent="var(--acq-amber)"
                    icon="⚡"
                />
            </div>

            {/* Secondary Info */}
            <div style={{
                display: 'flex',
                gap: 24,
                marginTop: 16,
                padding: '14px 20px',
                background: 'var(--bg-card)',
                borderRadius: 10,
                border: '1px solid var(--border-default)',
                flexWrap: 'wrap',
            }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="label-tactical">Avg Salary</span>
                    <span className="mono" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--acq-green)' }}>
                        {data.avgSalaryRange}
                    </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="label-tactical">Remote Opps</span>
                    <span className="mono" style={{ fontSize: '0.875rem', fontWeight: 600, color: 'var(--acq-blue)' }}>
                        {data.remoteOpportunities}
                    </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span className="label-tactical">Hot Stacks</span>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                        {data.hotStacks.map((s) => (
                            <span key={s} className="tech-tag">{s}</span>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
