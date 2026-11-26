'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ListTodo, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  Download, 
  FileText, 
  Plus, 
  Search,
  Filter
} from 'lucide-react';

interface TrackersClientProps {
  currentUser: any;
  items: any[];
  documents: any[];
}

export default function TrackersClient({
  currentUser,
  items: initialItems,
  documents,
}: TrackersClientProps) {
  const router = useRouter();
  const [items, setItems] = useState(initialItems);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const canEdit = currentUser.role === 'admin' || currentUser.role === 'seller_team';

  const filteredItems = items.filter((item) => {
    if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
    if (statusFilter !== 'all' && item.status !== statusFilter) return false;
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = item.title?.toLowerCase().includes(q);
      const matchNum = item.itemNumber?.toLowerCase().includes(q);
      const matchOwner = item.owner?.toLowerCase().includes(q);
      return matchTitle || matchNum || matchOwner;
    }
    return true;
  });

  const handleStatusChange = async (itemId: string, newStatus: string) => {
    try {
      const res = await fetch('/api/trackers/status', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ itemId, status: newStatus }),
      });

      if (!res.ok) throw new Error('Failed to update status');

      setItems(items.map((i) => (i.id === itemId ? { ...i, status: newStatus } : i)));
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    }
  };

  const exportCsv = () => {
    const headers = ['Request ID', 'Category', 'Title', 'Description', 'Owner', 'Due Date', 'Status'];
    const rows = filteredItems.map((i) => [
      i.itemNumber,
      `"${i.category}"`,
      `"${i.title.replace(/"/g, '""')}"`,
      `"${i.description.replace(/"/g, '""')}"`,
      `"${i.owner}"`,
      i.dueDate ? new Date(i.dueDate).toLocaleDateString() : 'N/A',
      i.status,
    ]);

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `Project_Cliff_Diligence_Tracker_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const countVerified = items.filter((i) => i.status === 'verified').length;
  const countFlagged = items.filter((i) => i.status === 'flagged').length;
  const countInProgress = items.filter((i) => i.status === 'in_progress').length;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Tracker Status Summary Cards */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-label">Verified Items</div>
          <div className="metric-value" style={{ color: '#34d399' }}>{countVerified}</div>
          <div className="metric-sub">Sourced & reconciled in data room</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Flagged / Deficit Items</div>
          <div className="metric-value" style={{ color: '#f87171' }}>{countFlagged}</div>
          <div className="metric-sub">Missing executed legal receipts</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">In Progress</div>
          <div className="metric-value" style={{ color: '#fbbf24' }}>{countInProgress}</div>
          <div className="metric-sub">Third-party payoff & lender drafts</div>
        </div>
        <div className="metric-card">
          <div className="metric-label">Total Diligence Scope</div>
          <div className="metric-value" style={{ color: '#38bdf8' }}>{items.length}</div>
          <div className="metric-sub">100% indexed to deal folders</div>
        </div>
      </div>

      {/* Main Table Container */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '20px',
      }}>
        {/* Controls Bar */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, maxWidth: '400px' }}>
            <div style={{ position: 'relative', width: '100%' }}>
              <Search size={14} color="#64748b" style={{ position: 'absolute', left: '10px', top: '9px' }} />
              <input
                type="text"
                placeholder="Search request ID, keyword or owner..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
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
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => setStatusFilter('all')}
                className={`btn ${statusFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 8px' }}
              >
                All
              </button>
              <button
                onClick={() => setStatusFilter('verified')}
                className={`btn ${statusFilter === 'verified' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 8px', color: '#34d399' }}
              >
                Verified
              </button>
              <button
                onClick={() => setStatusFilter('flagged')}
                className={`btn ${statusFilter === 'flagged' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 8px', color: '#f87171' }}
              >
                Flagged
              </button>
            </div>

            <button
              onClick={exportCsv}
              className="btn btn-secondary"
              style={{ fontSize: '11px', padding: '6px 12px' }}
            >
              <Download size={13} />
              Export CSV
            </button>
          </div>
        </div>

        {/* Tracker Table */}
        <table className="data-table">
          <thead>
            <tr>
              <th style={{ width: '90px' }}>Request ID</th>
              <th>Category</th>
              <th>Requirement & Description</th>
              <th>Responsible Owner</th>
              <th>Due Date</th>
              <th>Status</th>
              <th>Linked Document</th>
            </tr>
          </thead>
          <tbody>
            {filteredItems.map((item) => {
              const linkedDoc = documents.find((d) => d.id === item.linkedDocumentId);

              return (
                <tr key={item.id}>
                  <td>
                    <span className="index-code">{item.itemNumber}</span>
                  </td>
                  <td>
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#cbd5e1' }}>{item.category}</span>
                  </td>
                  <td style={{ maxWidth: '380px' }}>
                    <strong style={{ fontSize: '13px', color: '#f8fafc', display: 'block', marginBottom: '2px' }}>
                      {item.title}
                    </strong>
                    <span style={{ fontSize: '12px', color: '#94a3b8', lineHeight: 1.4 }}>
                      {item.description}
                    </span>
                  </td>
                  <td>
                    <span style={{ fontSize: '12px', color: '#f1f5f9' }}>{item.owner}</span>
                  </td>
                  <td style={{ fontSize: '12px', color: '#94a3b8' }}>
                    {item.dueDate ? new Date(item.dueDate).toLocaleDateString() : 'Closing'}
                  </td>
                  <td>
                    {canEdit ? (
                      <select
                        value={item.status}
                        onChange={(e) => handleStatusChange(item.id, e.target.value)}
                        style={{
                          backgroundColor: item.status === 'verified' ? 'rgba(16, 185, 129, 0.2)' :
                                           item.status === 'flagged' ? 'rgba(239, 68, 68, 0.2)' : 'rgba(245, 158, 11, 0.2)',
                          color: item.status === 'verified' ? '#34d399' :
                                 item.status === 'flagged' ? '#f87171' : '#fbbf24',
                          border: '1px solid #334155',
                          borderRadius: '4px',
                          padding: '3px 8px',
                          fontSize: '11px',
                          fontWeight: 700,
                          cursor: 'pointer',
                          outline: 'none',
                        }}
                      >
                        <option value="verified">VERIFIED</option>
                        <option value="flagged">FLAGGED</option>
                        <option value="in_progress">IN PROGRESS</option>
                        <option value="not_started">NOT STARTED</option>
                      </select>
                    ) : (
                      <span className={`badge ${
                        item.status === 'verified' ? 'badge-good' :
                        item.status === 'flagged' ? 'badge-ugly' : 'badge-bad'
                      }`}>
                        {item.status.replace('_', ' ').toUpperCase()}
                      </span>
                    )}
                  </td>
                  <td>
                    {linkedDoc ? (
                      <Link
                        href={`/viewer/${linkedDoc.id}`}
                        style={{ fontSize: '11px', color: '#38bdf8', display: 'flex', alignItems: 'center', gap: '4px' }}
                      >
                        <FileText size={12} />
                        <span>{linkedDoc.indexNumber} {linkedDoc.title.substring(0, 18)}...</span>
                      </Link>
                    ) : (
                      <span style={{ fontSize: '11px', color: '#64748b' }}>Not yet provided</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
