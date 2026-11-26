'use client';

import React from 'react';
import { useNav, TabType } from '@/context/NavContext';

const mobileTabs: { id: TabType; icon: string; label: string; badge?: (t: number, a: number) => number | string | null }[] = [
  { id: 'command-center', icon: '🎯', label: 'Center' },
  { id: 'active-targets', icon: '🔴', label: 'Targets', badge: (t) => t },
  { id: 'application-log', icon: '📋', label: 'Apps', badge: (_t, a) => a },
  { id: 'resume-intel', icon: '📄', label: 'Intel' },
  { id: 'skill-gaps', icon: '⚡', label: 'Skills' },
];

const tabNames: Record<TabType, string> = {
  'command-center': 'Command Center',
  'active-targets': 'Active Targets',
  'application-log': 'Application Log',
  'resume-intel': 'Resume Intel',
  'market-radar': 'Market Radar',
  'skill-gaps': 'Skill Gaps',
};

export default function MobileNav() {
  const { activeTab, setActiveTab, targets, applications, mobileDrawerOpen, setMobileDrawerOpen, toggleMobileDrawer } = useNav();

  return (
    <>
      {/* Backdrop for Drawer */}
      {mobileDrawerOpen && (
        <div
          className="sidebar-backdrop"
          onClick={() => setMobileDrawerOpen(false)}
          aria-label="Close navigation drawer"
        />
      )}

      {/* Persistent Mobile Top Header */}
      <header className="mobile-top-header">
        <div
          style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}
          onClick={() => {
            setActiveTab('command-center');
            setMobileDrawerOpen(false);
          }}
        >
          <span style={{ fontSize: '1.25rem' }}>🐺</span>
          <span style={{
            fontFamily: 'var(--font-mono)',
            fontWeight: 800,
            fontSize: '0.875rem',
            letterSpacing: '0.12em',
            color: 'var(--text-primary)',
          }}>
            ACQUISITION
          </span>
        </div>

        {/* Current Active Tab Pill */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          background: 'rgba(59, 130, 246, 0.12)',
          border: '1px solid rgba(59, 130, 246, 0.25)',
          padding: '4px 10px',
          borderRadius: 20,
          fontSize: '0.75rem',
          fontFamily: 'var(--font-mono)',
          color: 'var(--acq-blue)',
        }}>
          <span>{tabNames[activeTab]}</span>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={toggleMobileDrawer}
          aria-label="Toggle navigation menu"
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-default)',
            color: 'var(--text-primary)',
            padding: '8px 12px',
            borderRadius: 8,
            fontSize: '1rem',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            minWidth: 44,
            minHeight: 44,
          }}
        >
          {mobileDrawerOpen ? '✕' : '☰'}
        </button>
      </header>

      {/* Mobile Bottom Thumb Navigation */}
      <nav className="mobile-bottom-nav">
        {mobileTabs.map((tab) => {
          const isActive = activeTab === tab.id;
          const badgeCount = tab.badge ? tab.badge(targets.length, applications.length) : null;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveTab(tab.id);
                setMobileDrawerOpen(false);
              }}
              style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 2,
                background: 'transparent',
                border: 'none',
                cursor: 'pointer',
                position: 'relative',
                padding: '6px 0',
                color: isActive ? 'var(--acq-blue)' : 'var(--text-muted)',
                minHeight: 48,
              }}
            >
              <div style={{ position: 'relative', fontSize: '1.15rem', lineHeight: 1 }}>
                <span>{tab.icon}</span>
                {badgeCount !== null && badgeCount !== undefined && badgeCount !== 0 && (
                  <span style={{
                    position: 'absolute',
                    top: -4,
                    right: -10,
                    background: 'var(--acq-crimson)',
                    color: '#FFF',
                    fontSize: '0.625rem',
                    fontWeight: 700,
                    borderRadius: 10,
                    padding: '1px 5px',
                    fontFamily: 'var(--font-mono)',
                  }}>
                    {badgeCount}
                  </span>
                )}
              </div>
              <span style={{
                fontSize: '0.6875rem',
                fontWeight: isActive ? 700 : 500,
                letterSpacing: '0.02em',
              }}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
