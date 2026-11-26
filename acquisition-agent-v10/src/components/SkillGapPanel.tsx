'use client';

import React from 'react';

interface SkillGap {
    skill: string;
    relevantTarget: string;
    urgency: string;
    suggestion: string;
}

export default function SkillGapPanel({ gaps }: { gaps: SkillGap[] }) {
    const urgencyColor = (u: string) => {
        switch (u) {
            case 'HIGH': return 'var(--acq-crimson)';
            case 'MEDIUM': return 'var(--acq-amber)';
            default: return 'var(--text-muted)';
        }
    };

    return (
        <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                <span style={{ fontSize: '1.125rem' }}>⚡</span>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Skill Gap Analysis</h2>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                {gaps.map((gap) => (
                    <div key={gap.skill} style={{
                        padding: 14,
                        borderRadius: 8,
                        background: 'var(--bg-secondary)',
                        border: '1px solid var(--border-default)',
                    }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            <span style={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                background: urgencyColor(gap.urgency),
                            }} />
                            <span style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '0.9375rem' }}>
                                {gap.skill}
                            </span>
                            <span className="label-tactical" style={{ marginLeft: 'auto', color: urgencyColor(gap.urgency) }}>
                                {gap.urgency}
                            </span>
                        </div>
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: 6 }}>
                            🎯 {gap.relevantTarget}
                        </p>
                        <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                            → {gap.suggestion}
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
