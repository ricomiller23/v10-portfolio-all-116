'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  ShieldAlert, 
  Download, 
  Search, 
  RefreshCw, 
  CheckCircle2, 
  Lock, 
  FileText 
} from 'lucide-react';
import { verifyAuditChain } from '../../lib/audit/verify';

interface AuditClientProps {
  logs: any[];
}

export default function AuditClient({ logs }: AuditClientProps) {
  const [filterAction, setFilterAction] = useState('all');
  const [searchUser, setSearchUser] = useState('');
  const [verificationResult, setVerificationResult] = useState<{
    isValid: boolean;
    totalEntries: number;
    brokenAtIndex?: number;
    error?: string;
  } | null>(() => verifyAuditChain(logs));

  const filteredLogs = logs.filter((log) => {
    if (filterAction !== 'all' && log.action !== filterAction) return false;
    if (searchUser.trim() !== '') {
      const q = searchUser.toLowerCase();
      const matchEmail = log.userEmail?.toLowerCase().includes(q);
      const matchAction = log.action?.toLowerCase().includes(q);
      const matchResource = log.resourceId?.toLowerCase().includes(q);
      return matchEmail || matchAction || matchResource;
    }
    return true;
  });

  const handleRunVerify = () => {
    const res = verifyAuditChain(logs);
    setVerificationResult(res);
  };

  const handleExportCsv = () => {
    const headers = ['Seq', 'Timestamp', 'User Email', 'Action', 'Resource Type', 'Resource ID', 'IP Address', 'Previous Hash', 'Event Hash'];
    const rows = filteredLogs.map((l) => [
      l.sequenceNumber,
      l.timestamp,
      l.userEmail,
      l.action,
      l.resourceType,
      l.resourceId,
      l.ipAddress,
      l.previousHash,
      l.eventHash,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Project_Cliff_SHA256_Audit_Ledger_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const uniqueActions = Array.from(new Set(logs.map((l) => l.action)));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Verification Status Banner */}
      <div style={{
        backgroundColor: verificationResult?.isValid ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.15)',
        border: verificationResult?.isValid ? '1px solid rgba(16, 185, 129, 0.3)' : '1px solid rgba(239, 68, 68, 0.4)',
        borderRadius: '8px',
        padding: '16px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          {verificationResult?.isValid ? (
            <ShieldCheck size={28} color="#10b981" />
          ) : (
            <ShieldAlert size={28} color="#ef4444" />
          )}
          <div>
            <h3 style={{ fontSize: '15px', fontWeight: 700, color: verificationResult?.isValid ? '#34d399' : '#f87171' }}>
              {verificationResult?.isValid
                ? `Cryptographic Integrity Confirmed • SHA-256 Chain Intact (${verificationResult.totalEntries} Events)`
                : 'Cryptographic Discrepancy Detected'}
            </h3>
            <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>
              {verificationResult?.isValid
                ? 'Every log entry is cryptographically linked to its predecessor. No records have been altered, removed, or inserted.'
                : verificationResult?.error}
            </p>
          </div>
        </div>

        <button
          onClick={handleRunVerify}
          className="btn btn-secondary"
          style={{ fontSize: '12px', padding: '6px 12px' }}
        >
          <RefreshCw size={14} />
          Verify Hash Chain Now
        </button>
      </div>

      {/* Main Ledger Table */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '20px',
      }}>
        {/* Controls */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, maxWidth: '400px' }}>
            <div style={{ position: 'relative', width: '100%' }}>
              <Search size={14} color="#64748b" style={{ position: 'absolute', left: '10px', top: '9px' }} />
              <input
                type="text"
                placeholder="Search user email or action..."
                value={searchUser}
                onChange={(e) => setSearchUser(e.target.value)}
                style={{
                  width: '100%',
                  padding: '6px 10px 6px 32px',
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                  borderRadius: '6px',
                  color: '#f8fafc',
                  fontSize: '12px',
                  outline: 'none',
                }}
              />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <select
              value={filterAction}
              onChange={(e) => setFilterAction(e.target.value)}
              style={{
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                color: '#f8fafc',
                padding: '6px 10px',
                borderRadius: '6px',
                fontSize: '12px',
              }}
            >
              <option value="all">All Actions ({logs.length})</option>
              {uniqueActions.map((act) => (
                <option key={act} value={act}>{act}</option>
              ))}
            </select>

            <button
              onClick={handleExportCsv}
              className="btn btn-secondary"
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              <Download size={13} />
              Export Full Ledger (CSV)
            </button>
          </div>
        </div>

        {/* Audit Log Table */}
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '60px' }}>Seq #</th>
              <th>Timestamp (UTC)</th>
              <th>User Email</th>
              <th>Action Event</th>
              <th>Resource</th>
              <th>IP Origin</th>
              <th>Previous SHA-256</th>
              <th>Current Event Hash</th>
            </tr>
          </thead>
          <tbody>
            {filteredLogs.slice().reverse().map((log) => (
              <tr key={log.id}>
                <td>
                  <span className="index-code">#{log.sequenceNumber}</span>
                </td>
                <td style={{ fontSize: '11px', color: '#94a3b8' }}>
                  {new Date(log.timestamp).toISOString().replace('T', ' ').substring(0, 19)}
                </td>
                <td>
                  <strong style={{ fontSize: '12px', color: '#f8fafc' }}>{log.userEmail}</strong>
                </td>
                <td>
                  <span className="badge" style={{ backgroundColor: '#1e293b', color: '#38bdf8', fontSize: '11px' }}>
                    {log.action}
                  </span>
                </td>
                <td style={{ fontSize: '12px', color: '#cbd5e1' }}>
                  {log.resourceType}: <code style={{ color: '#94a3b8' }}>{log.resourceId}</code>
                </td>
                <td style={{ fontSize: '11px', color: '#94a3b8' }}>
                  <code>{log.ipAddress}</code>
                </td>
                <td>
                  <code style={{ fontSize: '10px', color: '#64748b' }} title={log.previousHash}>
                    {log.previousHash?.substring(0, 10)}...
                  </code>
                </td>
                <td>
                  <code style={{ fontSize: '10px', color: '#34d399', fontWeight: 600 }} title={log.eventHash}>
                    {log.eventHash?.substring(0, 12)}...
                  </code>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
