'use client';

import React from 'react';
import type { ResumeProfile } from '@/lib/types';

const categoryColors: Record<string, string> = {
    AI_TECH: 'var(--acq-crimson)',
    FINTECH: 'var(--acq-green)',
    LEADERSHIP: 'var(--acq-amber)',
    DEVELOPMENT: 'var(--acq-blue)',
    DESIGN: 'var(--acq-purple)',
};

const categoryLabels: Record<string, string> = {
    AI_TECH: 'AI & Emerging Tech',
    FINTECH: 'Fintech',
    LEADERSHIP: 'Leadership',
    DEVELOPMENT: 'Development',
    DESIGN: 'Design & UX',
};

export default function ResumeIntel({ profile }: { profile: ResumeProfile }) {
    const categories = [...new Set(profile.skills.map((s) => s.category))];

    return (
        <div className="card">
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 20 }}>
                <span style={{ fontSize: '1.125rem' }}>📄</span>
                <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Resume Intelligence</h2>
            </div>

            {/* Operator Info */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                padding: 16,
                background: 'var(--bg-secondary)',
                borderRadius: 10,
                marginBottom: 20,
            }}>
                <div style={{
                    width: 52,
                    height: 52,
                    borderRadius: 10,
                    background: 'linear-gradient(135deg, var(--acq-blue), var(--acq-purple))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    color: 'white',
                    flexShrink: 0,
                }}>
                    EM
                </div>
                <div>
                    <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: 2 }}>{profile.name}</h3>
                    <p style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                        {profile.location} • {profile.email}
                    </p>
                </div>
            </div>

            {/* Summary */}
            <div style={{ marginBottom: 20 }}>
                <p className="label-tactical" style={{ marginBottom: 8 }}>Executive Summary</p>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
                    {profile.summary}
                </p>
            </div>

            {/* Skills by Category */}
            <div style={{ marginBottom: 20 }}>
                <p className="label-tactical" style={{ marginBottom: 12 }}>Skill Heatmap</p>
                {categories.map((cat) => (
                    <div key={cat} style={{ marginBottom: 16 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                            <div style={{
                                width: 8,
                                height: 8,
                                borderRadius: '50%',
                                background: categoryColors[cat],
                            }} />
                            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                                {categoryLabels[cat]}
                            </span>
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                            {profile.skills
                                .filter((s) => s.category === cat)
                                .sort((a, b) => b.strength - a.strength)
                                .map((skill) => (
                                    <div key={skill.name} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                                        <span style={{
                                            fontSize: '0.75rem',
                                            color: 'var(--text-secondary)',
                                            width: 200,
                                            flexShrink: 0,
                                            textAlign: 'right',
                                        }}>
                                            {skill.name}
                                        </span>
                                        <div style={{
                                            flex: 1,
                                            height: 6,
                                            background: 'var(--bg-elevated)',
                                            borderRadius: 999,
                                            overflow: 'hidden',
                                        }}>
                                            <div style={{
                                                height: '100%',
                                                width: `${skill.strength}%`,
                                                background: `linear-gradient(90deg, ${categoryColors[cat]}, ${categoryColors[cat]}88)`,
                                                borderRadius: 999,
                                                transition: 'width 1s var(--ease-smooth)',
                                            }} />
                                        </div>
                                        <span className="mono" style={{
                                            fontSize: '0.6875rem',
                                            fontWeight: 600,
                                            color: categoryColors[cat],
                                            width: 28,
                                            textAlign: 'right',
                                        }}>
                                            {skill.strength}
                                        </span>
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Key Achievements */}
            <div>
                <p className="label-tactical" style={{ marginBottom: 10 }}>Key Achievements</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    {profile.keyAchievements.map((a, i) => (
                        <div key={i} style={{
                            display: 'flex',
                            alignItems: 'flex-start',
                            gap: 10,
                            padding: '10px 14px',
                            borderRadius: 8,
                            background: 'var(--bg-secondary)',
                            border: '1px solid var(--border-default)',
                        }}>
                            <span style={{ color: 'var(--acq-amber)', fontSize: '0.875rem', flexShrink: 0 }}>⭐</span>
                            <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                                {a}
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
