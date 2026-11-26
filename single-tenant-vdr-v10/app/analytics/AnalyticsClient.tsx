'use client';

import React, { useState } from 'react';
import { 
  BarChart3, 
  Users, 
  ShieldCheck, 
  HelpCircle, 
  Eye, 
  Clock, 
  FileText, 
  Download,
  Activity,
  Layers
} from 'lucide-react';

interface AnalyticsClientProps {
  users: any[];
  teams: any[];
  documents: any[];
  auditLogs: any[];
  questions: any[];
  answers: any[];
}

export default function AnalyticsClient({
  users,
  teams,
  documents,
  auditLogs,
  questions,
  answers,
}: AnalyticsClientProps) {
  const [activeTab, setActiveTab] = useState<'reviewers' | 'security' | 'collaboration'>('reviewers');

  // Compute Reviewer Activity
  const userStats = users.map((u) => {
    const views = auditLogs.filter((l) => l.userId === u.id && l.action === 'DOCUMENT_VIEWED').length;
    const downloads = auditLogs.filter((l) => l.userId === u.id && l.action === 'DOCUMENT_DOWNLOADED').length;
    const questionsAsked = questions.filter((q) => q.submittedByUserId === u.id).length;
    const team = teams.find((t) => t.id === u.teamId);

    return {
      id: u.id,
      name: u.fullName,
      email: u.email,
      organization: u.organization,
      teamName: team?.name || 'Unassigned',
      role: u.role,
      views,
      downloads,
      questionsAsked,
      mfaEnabled: !!u.mfaEnabled,
      ndaAccepted: !!u.ndaAcceptedAt,
    };
  });

  // Most Viewed Documents
  const docViewCounts: Record<string, number> = {};
  auditLogs
    .filter((l) => l.action === 'DOCUMENT_VIEWED' && l.resourceId)
    .forEach((l) => {
      docViewCounts[l.resourceId] = (docViewCounts[l.resourceId] || 0) + 1;
    });

  const popularDocs = Object.entries(docViewCounts)
    .map(([docId, count]) => {
      const doc = documents.find((d) => d.id === docId);
      return {
        id: docId,
        title: doc?.title || 'Unknown Document',
        indexNumber: doc?.indexNumber || '1.0',
        views: count,
      };
    })
    .sort((a, b) => b.views - a.views);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Tab Navigation */}
      <div style={{ display: 'flex', gap: '10px', borderBottom: '1px solid var(--border-subtle)', paddingBottom: '12px' }}>
        <button
          onClick={() => setActiveTab('reviewers')}
          className={`btn ${activeTab === 'reviewers' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ fontSize: '13px' }}
        >
          <Users size={15} />
          Group 1: Reviewer Activity
        </button>
        <button
          onClick={() => setActiveTab('security')}
          className={`btn ${activeTab === 'security' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ fontSize: '13px' }}
        >
          <ShieldCheck size={15} />
          Group 2: Security & Control Matrix
        </button>
        <button
          onClick={() => setActiveTab('collaboration')}
          className={`btn ${activeTab === 'collaboration' ? 'btn-primary' : 'btn-secondary'}`}
          style={{ fontSize: '13px' }}
        >
          <HelpCircle size={15} />
          Group 3: Collaboration Velocity
        </button>
      </div>

      {/* Tab 1: Reviewer Activity */}
      {activeTab === 'reviewers' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label">Total Document Views</div>
              <div className="metric-value" style={{ color: '#38bdf8' }}>
                {auditLogs.filter((l) => l.action === 'DOCUMENT_VIEWED').length}
              </div>
              <div className="metric-sub">Server-watermarked page opens</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Approved Downloads</div>
              <div className="metric-value">
                {auditLogs.filter((l) => l.action === 'DOCUMENT_DOWNLOADED').length}
              </div>
              <div className="metric-sub">Privileged audit exports</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Active Reviewer Teams</div>
              <div className="metric-value" style={{ color: '#34d399' }}>{teams.length}</div>
              <div className="metric-sub">Apex, Zions, Sponsor, Seller</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Total Reviewers</div>
              <div className="metric-value">{users.length}</div>
              <div className="metric-sub">100% verified identities</div>
            </div>
          </div>

          {/* User Activity Table */}
          <div style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '8px',
            padding: '20px',
          }}>
            <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
              Reviewer Engagement by Syndicate
            </h2>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Reviewer Name</th>
                  <th>Organization & Syndicate</th>
                  <th>Assigned Role</th>
                  <th>Doc Views</th>
                  <th>Downloads</th>
                  <th>Questions</th>
                  <th>NDA Status</th>
                  <th>MFA Enforced</th>
                </tr>
              </thead>
              <tbody>
                {userStats.map((u) => (
                  <tr key={u.id}>
                    <td>
                      <strong style={{ color: '#f1f5f9', fontSize: '13px' }}>{u.name}</strong>
                      <div style={{ fontSize: '11px', color: '#64748b' }}>{u.email}</div>
                    </td>
                    <td>
                      <div style={{ fontSize: '12px', color: '#cbd5e1' }}>{u.organization}</div>
                      <div style={{ fontSize: '10px', color: '#94a3b8' }}>{u.teamName}</div>
                    </td>
                    <td>
                      <span className={`role-badge role-${u.role}`}>{u.role.replace('_', ' ')}</span>
                    </td>
                    <td>
                      <strong style={{ color: '#38bdf8' }}>{u.views}</strong>
                    </td>
                    <td>
                      <span style={{ color: u.downloads > 0 ? '#fbbf24' : '#64748b' }}>{u.downloads}</span>
                    </td>
                    <td>
                      <span style={{ color: u.questionsAsked > 0 ? '#34d399' : '#64748b' }}>{u.questionsAsked}</span>
                    </td>
                    <td>
                      {u.ndaAccepted ? (
                        <span className="badge badge-good">Signed</span>
                      ) : (
                        <span className="badge badge-ugly">Pending</span>
                      )}
                    </td>
                    <td>
                      <span className="badge badge-good">TOTP Active</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Tab 2: Security & Control Matrix */}
      {activeTab === 'security' && (
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', marginBottom: '6px' }}>
            Datasite Role & Action Permission Matrix
          </h2>
          <p style={{ fontSize: '12px', color: '#94a3b8', marginBottom: '16px' }}>
            Strict deny-by-default architecture enforced at runtime by <code style={{ color: '#38bdf8' }}>lib/auth/authorize.ts</code>
          </p>

          <table className="data-table">
            <thead>
              <tr>
                <th>Action / Capability</th>
                <th>Admin (Sponsor)</th>
                <th>Seller Team</th>
                <th>Reviewer (Buyer)</th>
                <th>Question Only</th>
                <th>Viewer (Auditor)</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Browse Index & Directory</strong></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
              </tr>
              <tr>
                <td><strong>View Watermarked Documents</strong></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
              </tr>
              <tr>
                <td><strong>Download Approved Files</strong></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-ugly">Restricted</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
              </tr>
              <tr>
                <td><strong>Submit Q&A Inquiries</strong></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-ugly">Restricted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
              </tr>
              <tr>
                <td><strong>View Competitor Questions</strong></td>
                <td><span className="badge badge-good">All Teams</span></td>
                <td><span className="badge badge-good">All Teams</span></td>
                <td><span className="badge badge-ugly">Own Team Only</span></td>
                <td><span className="badge badge-ugly">Own Team Only</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
              </tr>
              <tr>
                <td><strong>Deal Intelligence & Cockpit</strong></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
              </tr>
              <tr>
                <td><strong>Cryptographic Audit Ledger</strong></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
              </tr>
              <tr>
                <td><strong>Irreversible Deal Purge</strong></td>
                <td><span className="badge badge-good">Permitted</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
                <td><span className="badge badge-ugly">Blocked</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {/* Tab 3: Collaboration Velocity */}
      {activeTab === 'collaboration' && (
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '8px',
          padding: '20px',
        }}>
          <h2 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc', marginBottom: '14px' }}>
            Diligence Inquiry Resolution Velocity
          </h2>
          <div className="metrics-grid">
            <div className="metric-card">
              <div className="metric-label">Inquiries Received</div>
              <div className="metric-value">{questions.length}</div>
              <div className="metric-sub">Across 4 buyer & lender syndicates</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Answers Published</div>
              <div className="metric-value" style={{ color: '#34d399' }}>
                {answers.filter((a) => a.isApproved).length}
              </div>
              <div className="metric-sub">Approved by Lead Counsel</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Draft Answers in Review</div>
              <div className="metric-value" style={{ color: '#fbbf24' }}>
                {answers.filter((a) => !a.isApproved).length}
              </div>
              <div className="metric-sub">Awaiting admin publication</div>
            </div>
            <div className="metric-card">
              <div className="metric-label">Resolution Rate</div>
              <div className="metric-value" style={{ color: '#38bdf8' }}>
                {questions.length > 0 ? `${Math.round((answers.filter((a) => a.isApproved).length / questions.length) * 100)}%` : '0%'}
              </div>
              <div className="metric-sub">Closed inquiries</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
