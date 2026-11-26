'use client';

import React from 'react';
import type { Target } from '@/lib/types';
import { useNav } from '@/context/NavContext';

function ScoreRing({ score }: { score: number }) {
    const radius = 28;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;
    const color = score >= 85 ? 'var(--acq-crimson)' : score >= 70 ? 'var(--acq-amber)' : 'var(--acq-blue)';

    return (
        <div style={{ position: 'relative', width: 68, height: 68, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width={68} height={68} style={{ transform: 'rotate(-90deg)' }}>
                <circle cx={34} cy={34} r={radius} stroke="var(--bg-elevated)" strokeWidth={4} fill="none" />
                <circle
                    cx={34}
                    cy={34}
                    r={radius}
                    stroke={color}
                    strokeWidth={4}
                    fill="none"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    style={{ transition: 'stroke-dashoffset 0.8s var(--ease-smooth)' }}
                />
            </svg>
            <div style={{ position: 'absolute', textAlign: 'center' }}>
                <span className="mono" style={{ fontSize: '1.125rem', fontWeight: 800, color, lineHeight: 1 }}>
                    {score}
                </span>
                <span style={{ display: 'block', fontSize: '0.5rem', color: 'var(--text-muted)', letterSpacing: '0.05em' }}>
                    STRIKE
                </span>
            </div>
        </div>
    );
}

function PriorityBadge({ priority }: { priority: Target['priority'] }) {
    switch (priority) {
        case 'HIGH_VALUE':
            return <span className="badge badge-high">🔴 HIGH VALUE</span>;
        case 'RECONNAISSANCE':
            return <span className="badge badge-recon">🟡 RECON</span>;
        case 'AUTOMATED':
            return <span className="badge badge-auto">🔵 AUTOMATED</span>;
    }
}

export default function TargetCard({ target }: { target: Target }) {
    const { applyToTarget, isApplied, getApplication, setOutreachTarget, setActiveTab } = useNav();
    const applied = isApplied(target.id);
    const existingApp = getApplication(target.id);

    const completedActions = target.actions.filter((a) => a.completed).length;
    const totalActions = target.actions.length;

    const portalUrl =
        target.companyUrl ||
        `https://www.google.com/search?q=${encodeURIComponent(target.company + ' ' + target.role + ' careers')}`;

    const handlePortalApply = (e: React.MouseEvent) => {
        applyToTarget(target, 'MANUAL', `Applied via company portal (${portalUrl})`);
    };

    const handleQuickTrack = () => {
        if (!applied) {
            applyToTarget(target, 'AUTO', 'Logged via Command Center 1-click apply');
        } else {
            setActiveTab('application-log');
        }
    };

    return (
        <div className="card card-interactive" style={{ position: 'relative' }}>
            {/* Top Row: Priority Badge + Applied Status */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <PriorityBadge priority={target.priority} />
                    <span className="mono" style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>
                        {target.id}
                    </span>
                </div>
                {applied && (
                    <span
                        className="badge badge-success"
                        style={{ cursor: 'pointer', padding: '4px 10px', fontSize: '0.75rem' }}
                        onClick={() => setActiveTab('application-log')}
                        title="Click to view in Application Log"
                    >
                        🟢 APPLIED ({existingApp?.status || 'SUBMITTED'})
                    </span>
                )}
            </div>

            {/* Header: Company, Role, Score Ring */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 12 }}>
                <div>
                    <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 2 }}>
                        {target.company}
                    </h3>
                    <p style={{ fontSize: '0.9375rem', color: 'var(--text-accent)', fontWeight: 500 }}>
                        {target.role}
                    </p>
                </div>
                <ScoreRing score={target.scores.strikeScore} />
            </div>

            {/* Location + Salary Row */}
            <div style={{ display: 'flex', gap: 16, marginBottom: 16, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: '0.8125rem' }}>📍</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                        {target.location}
                        {target.isRemote ? (
                            <span style={{ color: 'var(--acq-green)', marginLeft: 4 }}>• Remote</span>
                        ) : (
                            <span className="mono" style={{ color: target.distanceMiles <= 15 ? 'var(--acq-green)' : 'var(--acq-amber)', marginLeft: 4, fontSize: '0.75rem' }}>
                                ({target.distanceMiles}mi)
                            </span>
                        )}
                    </span>
                </div>
                {target.salary && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: '0.8125rem' }}>💰</span>
                        <span className="mono" style={{ fontSize: '0.8125rem', color: 'var(--acq-green)', fontWeight: 600 }}>
                            {target.salary}
                        </span>
                    </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span style={{ fontSize: '0.8125rem' }}>🏢</span>
                    <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>{target.companyStage}</span>
                </div>
                {target.hiringManager && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                        <span style={{ fontSize: '0.8125rem' }}>👤</span>
                        <span style={{ fontSize: '0.8125rem', color: 'var(--acq-blue)' }}>{target.hiringManager}</span>
                    </div>
                )}
            </div>

            {/* Description */}
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.6, marginBottom: 16 }}>
                {target.description}
            </p>

            {/* Strategy */}
            <div style={{
                background: 'rgba(59, 130, 246, 0.06)',
                border: '1px solid rgba(59, 130, 246, 0.12)',
                borderRadius: 8,
                padding: 12,
                marginBottom: 16,
            }}>
                <p className="label-tactical" style={{ marginBottom: 6, color: 'var(--acq-blue)' }}>⚔️ Strategy</p>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                    {target.strategy}
                </p>
            </div>

            {/* Metrics Row */}
            <div className="target-metrics-grid" style={{ gap: 12, marginBottom: 16 }}>
                <MetricBar label="Stack Align" value={target.scores.stackAlignment} />
                <MetricBar label="Cultural Fit" value={target.scores.culturalFit} />
                <MetricBar label="Mkt Velocity" value={target.scores.marketVelocity} />
                <MetricBar label="Equity" value={target.scores.equityPotential} />
            </div>

            {/* Tech Stack */}
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 16 }}>
                {target.techStack.map((tech) => (
                    <span key={tech} className="tech-tag">{tech}</span>
                ))}
            </div>

            {/* Market Data */}
            <div style={{ display: 'flex', gap: 20, marginBottom: 16, flexWrap: 'wrap' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="mono" style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>DAYS OPEN</span>
                    <span className="mono" style={{
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        color: target.daysOpen <= 7 ? 'var(--acq-green)' : target.daysOpen <= 14 ? 'var(--acq-amber)' : 'var(--text-muted)',
                    }}>
                        {target.daysOpen}
                    </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="mono" style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>APPLICANTS</span>
                    <span className="mono" style={{
                        fontSize: '0.875rem',
                        fontWeight: 700,
                        color: target.applicantCount <= 20 ? 'var(--acq-green)' : target.applicantCount <= 50 ? 'var(--acq-amber)' : 'var(--acq-crimson)',
                    }}>
                        {target.applicantCount}
                    </span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                    <span className="mono" style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>SOURCE</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{target.source}</span>
                </div>
            </div>

            {/* ========================================================
               ACTIVE TACTICAL APPLICATION ACTION BAR
               ======================================================== */}
            <div style={{
                background: 'var(--bg-elevated)',
                border: '1px solid rgba(59, 130, 246, 0.25)',
                borderRadius: 10,
                padding: '14px 16px',
                marginBottom: 16,
            }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10, flexWrap: 'wrap', gap: 8 }}>
                    <span className="label-tactical" style={{ color: 'var(--acq-blue)', margin: 0 }}>
                        ⚡ TACTICAL APPLICATION ACTIONS
                    </span>
                    {applied ? (
                        <span style={{ fontSize: '0.75rem', color: 'var(--acq-green)', fontWeight: 600 }}>
                            ✓ Tracked in Application Log
                        </span>
                    ) : (
                        <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            Choose submission route
                        </span>
                    )}
                </div>

                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                    {/* Primary Apply Button */}
                    <a
                        href={portalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={handlePortalApply}
                        className="btn btn-primary"
                        style={{
                            flex: 1,
                            minWidth: 160,
                            padding: '9px 16px',
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            textDecoration: 'none',
                        }}
                    >
                        🚀 Apply on Portal / Source ↗
                    </a>

                    {/* Direct Executive Outreach */}
                    <button
                        type="button"
                        onClick={() => setOutreachTarget(target)}
                        className="btn"
                        style={{
                            flex: 1,
                            minWidth: 160,
                            padding: '9px 16px',
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            background: 'var(--bg-card)',
                            border: '1px solid var(--border-default)',
                            color: 'var(--text-primary)',
                        }}
                    >
                        ✉️ Email Hiring Manager
                    </button>

                    {/* Quick 1-Click Track Button */}
                    <button
                        type="button"
                        onClick={handleQuickTrack}
                        className="btn"
                        style={{
                            padding: '9px 16px',
                            fontSize: '0.8125rem',
                            fontWeight: 600,
                            background: applied ? 'rgba(16, 185, 129, 0.15)' : 'var(--bg-secondary)',
                            border: applied ? '1px solid var(--acq-green)' : '1px solid var(--border-default)',
                            color: applied ? 'var(--acq-green)' : 'var(--text-secondary)',
                        }}
                    >
                        {applied ? '📋 View in Log' : '✓ Mark Applied'}
                    </button>
                </div>
            </div>

            {/* Actions Checklist */}
            <div style={{
                borderTop: '1px solid var(--border-default)',
                paddingTop: 14,
            }}>
                <p className="label-tactical" style={{ marginBottom: 8 }}>
                    Action Checklist ({completedActions}/{totalActions})
                </p>
                {target.actions.map((action, i) => (
                    <div key={i} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        padding: '6px 0',
                        fontSize: '0.8125rem',
                    }}>
                        <span style={{
                            width: 18,
                            height: 18,
                            borderRadius: 4,
                            border: `1.5px solid ${action.completed ? 'var(--acq-green)' : 'var(--text-muted)'}`,
                            background: action.completed ? 'rgba(16, 185, 129, 0.15)' : 'transparent',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '0.625rem',
                            color: 'var(--acq-green)',
                            flexShrink: 0,
                        }}>
                            {action.completed ? '✓' : ''}
                        </span>
                        <span style={{ color: action.completed ? 'var(--text-secondary)' : 'var(--text-muted)' }}>
                            {action.detail || action.type}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}

function MetricBar({ label, value }: { label: string; value: number }) {
    const colorClass = value >= 85 ? 'high' : value >= 65 ? 'success' : 'warning';
    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                <span className="mono" style={{ fontSize: '0.5625rem', color: 'var(--text-muted)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>
                    {label}
                </span>
                <span className="mono" style={{ fontSize: '0.6875rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
                    {value}
                </span>
            </div>
            <div className="progress-bar-track">
                <div className={`progress-bar-fill ${colorClass}`} style={{ width: `${value}%` }} />
            </div>
        </div>
    );
}
