'use client';

import React from 'react';
import { useNav, TabType } from '@/context/NavContext';

interface NavItemConfig {
    id: TabType;
    icon: string;
    label: string;
    getBadge?: (targetsCount: number, appsCount: number) => string | number | null;
}

const navConfig: NavItemConfig[] = [
    { id: 'command-center', icon: '🎯', label: 'Command Center' },
    { id: 'active-targets', icon: '🔴', label: 'Active Targets', getBadge: (t) => t },
    { id: 'application-log', icon: '📋', label: 'Application Log', getBadge: (_t, a) => a },
    { id: 'resume-intel', icon: '📄', label: 'Resume Intel' },
    { id: 'market-radar', icon: '📡', label: 'Market Radar' },
    { id: 'skill-gaps', icon: '⚡', label: 'Skill Gaps', getBadge: () => '2' },
];

export default function Sidebar() {
    const { activeTab, setActiveTab, targets, applications, stats, mobileDrawerOpen, setMobileDrawerOpen } = useNav();

    const handleSelect = (tabId: TabType) => {
        setActiveTab(tabId);
        setMobileDrawerOpen(false);
    };

    return (
        <aside className={`sidebar ${mobileDrawerOpen ? 'mobile-open' : ''}`}>
            {/* Header / Wordmark + Mobile Close Button */}
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
                <div
                    style={{ cursor: 'pointer' }}
                    onClick={() => handleSelect('command-center')}
                >
                    <div style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 10,
                        marginBottom: 4,
                    }}>
                        <span style={{ fontSize: '1.5rem' }}>🐺</span>
                        <span style={{
                            fontFamily: 'var(--font-mono)',
                            fontSize: '1rem',
                            fontWeight: 700,
                            letterSpacing: '0.15em',
                            color: 'var(--text-primary)',
                        }}>
                            ACQUISITION
                        </span>
                    </div>
                    <p style={{
                        fontFamily: 'var(--font-mono)',
                        fontSize: '0.625rem',
                        letterSpacing: '0.08em',
                        color: 'var(--text-muted)',
                        textTransform: 'uppercase',
                        paddingLeft: 36,
                    }}>
                        Career Penetration Agent
                    </p>
                </div>

                {/* Close Button on Mobile Drawer */}
                <button
                    type="button"
                    onClick={() => setMobileDrawerOpen(false)}
                    className="mobile-drawer-close"
                    aria-label="Close sidebar drawer"
                    style={{
                        background: 'transparent',
                        border: 'none',
                        color: 'var(--text-muted)',
                        fontSize: '1.25rem',
                        cursor: 'pointer',
                        padding: '4px 8px',
                        minWidth: 44,
                        minHeight: 44,
                    }}
                >
                    ✕
                </button>
            </div>

            {/* Navigation Items */}
            <nav style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
                <p className="label-tactical" style={{ marginBottom: 8, paddingLeft: 14 }}>
                    Operations
                </p>
                {navConfig.map((item) => {
                    const isActive = activeTab === item.id;
                    const badgeValue = item.getBadge ? item.getBadge(targets.length, applications.length) : null;

                    return (
                        <button
                            key={item.id}
                            type="button"
                            onClick={() => handleSelect(item.id)}
                            className={`nav-item ${isActive ? 'active' : ''}`}
                            style={{
                                width: '100%',
                                textAlign: 'left',
                                background: isActive ? 'rgba(59, 130, 246, 0.12)' : 'transparent',
                                border: isActive ? '1px solid rgba(59, 130, 246, 0.25)' : '1px solid transparent',
                                cursor: 'pointer',
                                outline: 'none',
                                minHeight: 44,
                            }}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            <span style={{ flex: 1 }}>{item.label}</span>
                            {badgeValue !== null && badgeValue !== undefined && (
                                <span className="nav-badge">{badgeValue}</span>
                            )}
                        </button>
                    );
                })}
            </nav>

            {/* Session Status Panel */}
            <div style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-default)',
                borderRadius: 10,
                padding: 16,
                marginTop: 16,
            }}>
                <p className="label-tactical" style={{ marginBottom: 10 }}>Session Status</p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Targets Found</span>
                        <span style={{ color: 'var(--acq-green)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {targets.length}
                        </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Apps Sent</span>
                        <span style={{ color: 'var(--acq-blue)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {applications.length}
                        </span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8125rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Strike Rate</span>
                        <span style={{ color: 'var(--acq-crimson)', fontFamily: 'var(--font-mono)', fontWeight: 600 }}>
                            {stats.strikeRate}%
                        </span>
                    </div>
                </div>
            </div>

            {/* Operator */}
            <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                marginTop: 20,
                padding: '12px 14px',
                borderRadius: 10,
                background: 'var(--bg-secondary)',
            }}>
                <div style={{
                    width: 36,
                    height: 36,
                    borderRadius: 8,
                    background: 'linear-gradient(135deg, var(--acq-blue), var(--acq-purple))',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.875rem',
                    fontWeight: 700,
                    color: 'white',
                }}>
                    EM
                </div>
                <div>
                    <p style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-primary)' }}>Eric Miller</p>
                    <p style={{ fontSize: '0.6875rem', color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>OPERATOR</p>
                </div>
            </div>
        </aside>
    );
}
