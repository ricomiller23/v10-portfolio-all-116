'use client';

import React, { useState } from 'react';
import MarketSnapshotPanel from '@/components/MarketSnapshot';
import TargetCard from '@/components/TargetCard';
import ResumeUpload from '@/components/ResumeUpload';
import ResumeIntel from '@/components/ResumeIntel';
import SkillGapPanel from '@/components/SkillGapPanel';
import ApplicationLog from '@/components/ApplicationLog';
import ExecutiveOutreachModal from '@/components/ExecutiveOutreachModal';
import { useNav } from '@/context/NavContext';
import { resumeProfile, skillGaps } from '@/lib/data';
import type { Priority } from '@/lib/types';

export default function CommandCenter() {
  const {
    activeTab,
    setActiveTab,
    targets,
    applications,
    stats,
    outreachTarget,
    toast,
    handleTargetsFound,
  } = useNav();

  const [searchQuery, setSearchQuery] = useState('');
  const [priorityFilter, setPriorityFilter] = useState<'ALL' | Priority>('ALL');

  const today = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const primeTargets = targets.filter((t) => t.priority === 'HIGH_VALUE');
  const reconTargets = targets.filter((t) => t.priority === 'RECONNAISSANCE');
  const autoTargets = targets.filter((t) => t.priority === 'AUTOMATED');

  // Filtered targets for the Active Targets tab
  const filteredTargets = targets.filter((t) => {
    const matchesPriority = priorityFilter === 'ALL' || t.priority === priorityFilter;
    const query = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !query ||
      t.company.toLowerCase().includes(query) ||
      t.role.toLowerCase().includes(query) ||
      t.location.toLowerCase().includes(query) ||
      t.techStack.some((tech) => tech.toLowerCase().includes(query));
    return matchesPriority && matchesSearch;
  });

  return (
    <div>
      {/* Floating Toast Notification */}
      {toast && (
        <div
          className="animate-fade-in"
          style={{
            position: 'fixed',
            top: 24,
            right: 24,
            zIndex: 10000,
            background: toast.type === 'success' ? '#064E3B' : '#1E3A8A',
            border: `1px solid ${toast.type === 'success' ? 'var(--acq-green)' : 'var(--acq-blue)'}`,
            borderRadius: 8,
            padding: '12px 18px',
            color: 'white',
            fontSize: '0.8125rem',
            fontWeight: 600,
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
          }}
        >
          <span>{toast.type === 'success' ? '🟢' : 'ℹ️'}</span>
          <span>{toast.message}</span>
        </div>
      )}

      {/* Executive Outreach Modal */}
      {outreachTarget && <ExecutiveOutreachModal target={outreachTarget} />}

      {/* Page Header */}
      <div className="animate-fade-in" style={{ marginBottom: 28 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, color: 'var(--text-primary)', marginBottom: 4 }}>
              🐺 ACQUISITION — {activeTab.replace('-', ' ').toUpperCase()}
            </h1>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              {today} • Career Displacement &amp; Market Penetration Agent v1.0
            </p>
          </div>

          {/* Quick Tab Switcher Pills */}
          <div style={{ display: 'flex', gap: 8, background: 'var(--bg-secondary)', padding: 4, borderRadius: 10, border: '1px solid var(--border-default)' }}>
            <button
              type="button"
              onClick={() => setActiveTab('command-center')}
              className={`btn ${activeTab === 'command-center' ? 'btn-primary' : ''}`}
              style={{
                padding: '6px 12px',
                fontSize: '0.75rem',
                background: activeTab === 'command-center' ? 'var(--acq-blue)' : 'transparent',
                border: 'none',
                color: activeTab === 'command-center' ? 'white' : 'var(--text-muted)',
              }}
            >
              🎯 Overview
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('active-targets')}
              className={`btn ${activeTab === 'active-targets' ? 'btn-primary' : ''}`}
              style={{
                padding: '6px 12px',
                fontSize: '0.75rem',
                background: activeTab === 'active-targets' ? 'var(--acq-blue)' : 'transparent',
                border: 'none',
                color: activeTab === 'active-targets' ? 'white' : 'var(--text-muted)',
              }}
            >
              🔴 Targets ({targets.length})
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('application-log')}
              className={`btn ${activeTab === 'application-log' ? 'btn-primary' : ''}`}
              style={{
                padding: '6px 12px',
                fontSize: '0.75rem',
                background: activeTab === 'application-log' ? 'var(--acq-blue)' : 'transparent',
                border: 'none',
                color: activeTab === 'application-log' ? 'white' : 'var(--text-muted)',
              }}
            >
              📋 Apps ({applications.length})
            </button>
          </div>
        </div>
      </div>

      {/* ========================================================
         VIEW 1: COMMAND CENTER (Unified Overview)
         ======================================================== */}
      {activeTab === 'command-center' && (
        <div className="animate-fade-in">
          {/* Market Snapshot Stats Bar */}
          <div style={{ marginBottom: 32 }}>
            <MarketSnapshotPanel data={stats} />
          </div>

          <div className="dashboard-grid">
            {/* Left Targets Stream */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
              {/* Prime Targets */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '1.125rem' }}>🔴</span>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                      Prime Targets (Top Strike Probabilities)
                    </h2>
                    <span className="badge badge-high">{primeTargets.length}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveTab('active-targets')}
                    style={{ background: 'none', border: 'none', color: 'var(--acq-blue)', fontSize: '0.8125rem', cursor: 'pointer' }}
                  >
                    View All Targets →
                  </button>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {primeTargets.map((t) => (
                    <TargetCard key={t.id} target={t} />
                  ))}
                </div>
              </div>

              {/* Reconnaissance Targets */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <span style={{ fontSize: '1.125rem' }}>🟡</span>
                  <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Reconnaissance Opportunities
                  </h2>
                  <span className="badge badge-recon">{reconTargets.length}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {reconTargets.map((t) => (
                    <TargetCard key={t.id} target={t} />
                  ))}
                </div>
              </div>

              {/* Automated Pipeline */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 16 }}>
                  <span style={{ fontSize: '1.125rem' }}>🔵</span>
                  <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                    Automated Pipeline
                  </h2>
                  <span className="badge badge-auto">{autoTargets.length}</span>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {autoTargets.map((t) => (
                    <TargetCard key={t.id} target={t} />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Sticky Operations Sidebar */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, position: 'sticky', top: 24 }}>
              <ResumeUpload onTargetsFound={handleTargetsFound} />
              <ResumeIntel profile={resumeProfile} />
              <SkillGapPanel gaps={skillGaps} />
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
         VIEW 2: ACTIVE TARGETS (Dedicated Feed & Filter)
         ======================================================== */}
      {activeTab === 'active-targets' && (
        <div className="animate-fade-in">
          {/* Controls Bar: Search & Priority Filter Pills */}
          <div
            style={{
              display: 'flex',
              gap: 16,
              alignItems: 'center',
              justifyContent: 'space-between',
              marginBottom: 24,
              padding: '16px 20px',
              background: 'var(--bg-card)',
              borderRadius: 12,
              border: '1px solid var(--border-default)',
              flexWrap: 'wrap',
            }}
          >
            {/* Filter Pills */}
            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              <button
                type="button"
                onClick={() => setPriorityFilter('ALL')}
                className="btn"
                style={{
                  padding: '7px 14px',
                  fontSize: '0.8125rem',
                  background: priorityFilter === 'ALL' ? 'var(--acq-blue)' : 'var(--bg-secondary)',
                  border: `1px solid ${priorityFilter === 'ALL' ? 'var(--acq-blue)' : 'var(--border-default)'}`,
                  color: priorityFilter === 'ALL' ? 'white' : 'var(--text-secondary)',
                }}
              >
                All Targets ({targets.length})
              </button>
              <button
                type="button"
                onClick={() => setPriorityFilter('HIGH_VALUE')}
                className="btn"
                style={{
                  padding: '7px 14px',
                  fontSize: '0.8125rem',
                  background: priorityFilter === 'HIGH_VALUE' ? 'rgba(220, 38, 38, 0.2)' : 'var(--bg-secondary)',
                  border: `1px solid ${priorityFilter === 'HIGH_VALUE' ? 'var(--acq-crimson)' : 'var(--border-default)'}`,
                  color: priorityFilter === 'HIGH_VALUE' ? 'var(--acq-crimson)' : 'var(--text-secondary)',
                }}
              >
                🔴 High Value ({primeTargets.length})
              </button>
              <button
                type="button"
                onClick={() => setPriorityFilter('RECONNAISSANCE')}
                className="btn"
                style={{
                  padding: '7px 14px',
                  fontSize: '0.8125rem',
                  background: priorityFilter === 'RECONNAISSANCE' ? 'rgba(245, 158, 11, 0.2)' : 'var(--bg-secondary)',
                  border: `1px solid ${priorityFilter === 'RECONNAISSANCE' ? 'var(--acq-amber)' : 'var(--border-default)'}`,
                  color: priorityFilter === 'RECONNAISSANCE' ? 'var(--acq-amber)' : 'var(--text-secondary)',
                }}
              >
                🟡 Recon ({reconTargets.length})
              </button>
              <button
                type="button"
                onClick={() => setPriorityFilter('AUTOMATED')}
                className="btn"
                style={{
                  padding: '7px 14px',
                  fontSize: '0.8125rem',
                  background: priorityFilter === 'AUTOMATED' ? 'rgba(59, 130, 246, 0.2)' : 'var(--bg-secondary)',
                  border: `1px solid ${priorityFilter === 'AUTOMATED' ? 'var(--acq-blue)' : 'var(--border-default)'}`,
                  color: priorityFilter === 'AUTOMATED' ? 'var(--acq-blue)' : 'var(--text-secondary)',
                }}
              >
                🔵 Automated ({autoTargets.length})
              </button>
            </div>

            {/* Search Input */}
            <div style={{ position: 'relative', minWidth: 260, flex: 1, maxWidth: 360 }}>
              <input
                type="text"
                placeholder="Search company, role, tech stack..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{
                  width: '100%',
                  padding: '9px 14px',
                  background: 'var(--bg-secondary)',
                  border: '1px solid var(--border-default)',
                  borderRadius: 8,
                  color: 'var(--text-primary)',
                  fontSize: '0.8125rem',
                  outline: 'none',
                }}
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  style={{
                    position: 'absolute',
                    right: 10,
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    color: 'var(--text-muted)',
                    cursor: 'pointer',
                  }}
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Target List */}
          {filteredTargets.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', background: 'var(--bg-card)', borderRadius: 12 }}>
              <p style={{ fontSize: '1.125rem', color: 'var(--text-muted)', marginBottom: 8 }}>
                No targets matched your current filter.
              </p>
              <button
                type="button"
                onClick={() => { setPriorityFilter('ALL'); setSearchQuery(''); }}
                className="btn btn-primary"
                style={{ fontSize: '0.8125rem', marginTop: 8 }}
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              {filteredTargets.map((t) => (
                <TargetCard key={t.id} target={t} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* ========================================================
         VIEW 3: APPLICATION LOG (Live Submissions Table)
         ======================================================== */}
      {activeTab === 'application-log' && (
        <div className="animate-fade-in">
          <div style={{ marginBottom: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                Tracked outreach campaigns, direct submissions, and portal application statuses.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveTab('active-targets')}
              className="btn btn-primary"
              style={{ fontSize: '0.8125rem' }}
            >
              + Apply to More Targets
            </button>
          </div>
          <ApplicationLog applications={applications} />
        </div>
      )}

      {/* ========================================================
         VIEW 4: RESUME INTEL (Profile Matrix & Upload)
         ======================================================== */}
      {activeTab === 'resume-intel' && (
        <div className="animate-fade-in">
          <div className="two-col-grid">
            <ResumeIntel profile={resumeProfile} />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div className="card">
                <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8 }}>
                  🔄 Re-Scan Profile
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginBottom: 16 }}>
                  Upload an updated PDF or text resume to re-extract skills and regenerate targeted match scores.
                </p>
                <ResumeUpload onTargetsFound={handleTargetsFound} />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
         VIEW 5: MARKET RADAR (Talent & Industry Intelligence)
         ======================================================== */}
      {activeTab === 'market-radar' && (
        <div className="animate-fade-in">
          <div style={{ marginBottom: 24 }}>
            <MarketSnapshotPanel data={stats} />
          </div>

          <div className="three-col-grid" style={{ marginBottom: 24 }}>
            <div className="card">
              <p className="label-tactical" style={{ color: 'var(--acq-blue)', marginBottom: 8 }}>📍 Radius Analysis</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                Scottsdale, AZ (30mi)
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Concentration in Tempe, Phoenix Tech Corridor, and North Scottsdale healthcare/fintech campuses.
              </p>
            </div>
            <div className="card">
              <p className="label-tactical" style={{ color: 'var(--acq-crimson)', marginBottom: 8 }}>⚡ Strike Rate</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--acq-crimson)', marginBottom: 4 }}>
                {stats.strikeRate}% Probability
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                High alignment with Series B venture-backed fintechs requiring C-suite operational intelligence.
              </p>
            </div>
            <div className="card">
              <p className="label-tactical" style={{ color: 'var(--acq-green)', marginBottom: 8 }}>💰 Compensation Corridor</p>
              <p style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--acq-green)', marginBottom: 4 }}>
                {stats.avgSalaryRange}
              </p>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5 }}>
                Executive base salary plus meaningful founding or Series B/C equity participation.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ========================================================
         VIEW 6: SKILL GAPS (Tactical Recommendations)
         ======================================================== */}
      {activeTab === 'skill-gaps' && (
        <div className="animate-fade-in">
          <div style={{ maxWidth: 800 }}>
            <SkillGapPanel gaps={skillGaps} />
          </div>
        </div>
      )}
    </div>
  );
}
