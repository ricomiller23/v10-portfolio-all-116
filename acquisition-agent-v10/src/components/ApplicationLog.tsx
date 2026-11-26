'use client';

import React from 'react';
import type { Application, ApplicationStatus } from '@/lib/types';

function getStatusBadge(status: ApplicationStatus) {
    switch (status) {
        case 'SUBMITTED':
            return <span className="badge badge-success">🟢 Submitted</span>;
        case 'IN_REVIEW':
            return <span className="badge badge-recon">🟡 In Review</span>;
        case 'INTERVIEW':
            return <span className="badge badge-high">🔴 Interview</span>;
        case 'REJECTED':
            return <span className="badge" style={{ background: 'rgba(148,163,184,0.1)', color: '#64748B', border: '1px solid rgba(148,163,184,0.2)' }}>⚫ Rejected</span>;
        case 'PENDING':
            return <span className="badge badge-pending">⚪ Pending</span>;
        case 'DIRECT_EMAIL':
            return <span className="badge badge-auto">📧 Direct Email</span>;
    }
}

function getMethodLabel(method: string) {
    switch (method) {
        case 'AUTO': return '🤖 Auto';
        case 'MANUAL': return '✋ Manual';
        case 'DIRECT_EMAIL': return '📧 Direct';
        default: return method;
    }
}

export default function ApplicationLog({ applications }: { applications: Application[] }) {
    return (
        <div className="card">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <span style={{ fontSize: '1.125rem' }}>📋</span>
                    <h2 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>Application Log</h2>
                    <span className="badge badge-auto" style={{ marginLeft: 8 }}>{applications.length} Total</span>
                </div>
            </div>

            <div style={{ overflowX: 'auto' }}>
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Company</th>
                            <th>Role</th>
                            <th>Method</th>
                            <th>Status</th>
                            <th>Strike</th>
                            <th>Date</th>
                            <th>Contact</th>
                        </tr>
                    </thead>
                    <tbody>
                        {applications.map((app) => (
                            <tr key={app.id}>
                                <td style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                                    {app.company}
                                </td>
                                <td>{app.role}</td>
                                <td>
                                    <span style={{ fontSize: '0.8125rem' }}>{getMethodLabel(app.method)}</span>
                                </td>
                                <td>{getStatusBadge(app.status)}</td>
                                <td>
                                    <span className="mono" style={{
                                        fontWeight: 600,
                                        color: app.strikeScore >= 80 ? 'var(--acq-crimson)' : app.strikeScore >= 60 ? 'var(--acq-amber)' : 'var(--text-muted)',
                                    }}>
                                        {app.strikeScore}%
                                    </span>
                                </td>
                                <td>
                                    <span className="mono" style={{ fontSize: '0.8125rem', color: 'var(--text-muted)' }}>
                                        {app.dateApplied}
                                    </span>
                                </td>
                                <td style={{ color: 'var(--text-accent)', fontSize: '0.8125rem' }}>
                                    {app.contactName || '—'}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
