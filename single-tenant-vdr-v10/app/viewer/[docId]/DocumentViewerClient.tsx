'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  ShieldAlert, 
  Lock, 
  Download, 
  HelpCircle, 
  ZoomIn, 
  ZoomOut, 
  Maximize2,
  X,
  Send,
  CheckCircle2
} from 'lucide-react';

interface DocumentViewerClientProps {
  doc: any;
  currentUser: any;
  canDownload: boolean;
  categories: any[];
}

export default function DocumentViewerClient({
  doc,
  currentUser,
  canDownload,
  categories,
}: DocumentViewerClientProps) {
  const router = useRouter();
  const [zoom, setZoom] = useState(100);
  const [isQnaDrawerOpen, setIsQnaDrawerOpen] = useState(false);
  const [questionSubject, setQuestionSubject] = useState(`Inquiry regarding ${doc.title}`);
  const [questionBody, setQuestionBody] = useState('');
  const [questionCategory, setQuestionCategory] = useState(categories[0]?.id || 'qc-1');
  const [questionPriority, setQuestionPriority] = useState('normal');
  const [submittingQ, setSubmittingQ] = useState(false);
  const [qSubmittedSuccess, setQSubmittedSuccess] = useState(false);

  // Anti-print / anti-save keyboard shortcut interceptor
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && (e.key === 'p' || e.key === 's')) {
        e.preventDefault();
        alert('Printing and saving protected documents is restricted under VDR security policy.');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleQuestionSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!questionBody.trim()) return;
    setSubmittingQ(true);

    try {
      const res = await fetch('/api/qna/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject: questionSubject,
          body: questionBody,
          categoryId: questionCategory,
          priority: questionPriority,
          linkedDocumentId: doc.id,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to submit question');
      }

      setQSubmittedSuccess(true);
      setTimeout(() => {
        setIsQnaDrawerOpen(false);
        setQSubmittedSuccess(false);
        setQuestionBody('');
      }, 1500);
    } catch (err: any) {
      alert(err.message);
    } finally {
      setSubmittingQ(false);
    }
  };

  const pdfUrl = `/api/documents/${doc.id}/watermarked`;

  return (
    <div 
      onContextMenu={(e) => e.preventDefault()}
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: 'calc(100vh - 85px)',
        backgroundColor: '#0a0e17',
        userSelect: 'none',
      }}
    >
      {/* Top Viewer Control Bar */}
      <div style={{
        height: '56px',
        backgroundColor: '#0f172a',
        borderBottom: '1px solid #1e293b',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 20px',
        zIndex: 20,
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <Link
            href="/filerooms"
            className="btn btn-secondary"
            style={{ padding: '6px 10px', fontSize: '12px' }}
          >
            <ArrowLeft size={14} />
            Filerooms
          </Link>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="index-code">{doc.indexNumber || '1.0'}</span>
              <strong style={{ fontSize: '13px', color: '#f8fafc' }}>{doc.title}</strong>
              <span className="badge" style={{ backgroundColor: '#1e293b', color: '#94a3b8' }}>v{doc.versionNumber || 1}</span>
            </div>
            <div style={{ fontSize: '11px', color: '#64748b' }}>
              SHA-256: <code style={{ fontSize: '10px' }}>{doc.sha256Checksum?.substring(0, 20)}...</code>
            </div>
          </div>
        </div>

        {/* Dynamic Watermark Indicator */}
        <div style={{
          backgroundColor: 'rgba(239, 68, 68, 0.12)',
          border: '1px solid rgba(239, 68, 68, 0.3)',
          borderRadius: '4px',
          padding: '4px 12px',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          fontSize: '11px',
          color: '#f87171',
        }}>
          <ShieldAlert size={14} />
          <span>WATERMARK EMBEDDED: <strong>{currentUser.email}</strong> (127.0.0.1)</span>
        </div>

        {/* Actions & Tools */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: '#1e293b', borderRadius: '6px', padding: '2px 6px' }}>
            <button
              onClick={() => setZoom((z) => Math.max(50, z - 10))}
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
              title="Zoom Out"
            >
              <ZoomOut size={14} />
            </button>
            <span style={{ fontSize: '11px', color: '#f1f5f9', minWidth: '40px', textAlign: 'center' }}>
              {zoom}%
            </span>
            <button
              onClick={() => setZoom((z) => Math.min(200, z + 10))}
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px' }}
              title="Zoom In"
            >
              <ZoomIn size={14} />
            </button>
          </div>

          <button
            onClick={() => setIsQnaDrawerOpen(true)}
            className="btn btn-secondary"
            style={{ fontSize: '12px', padding: '6px 12px' }}
          >
            <HelpCircle size={14} />
            Ask Question
          </button>

          {canDownload ? (
            <a
              href={`/api/documents/${doc.id}/download`}
              className="btn btn-primary"
              style={{ fontSize: '12px', padding: '6px 12px' }}
            >
              <Download size={14} />
              Download
            </a>
          ) : (
            <button
              disabled
              style={{
                fontSize: '12px',
                padding: '6px 12px',
                backgroundColor: 'transparent',
                border: '1px solid #334155',
                color: '#64748b',
                borderRadius: '6px',
                cursor: 'not-allowed',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              title="Download restricted by VDR policy"
            >
              <Lock size={14} />
              Protected
            </button>
          )}
        </div>
      </div>

      {/* Main Document Display Frame */}
      <div style={{
        flex: 1,
        overflow: 'auto',
        display: 'flex',
        justifyContent: 'center',
        padding: '20px',
        backgroundColor: '#070a12',
      }}>
        <div style={{
          width: `${Math.round(850 * (zoom / 100))}px`,
          height: '100%',
          backgroundColor: '#1e293b',
          borderRadius: '4px',
          boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 10px 10px -5px rgba(0, 0, 0, 0.4)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <iframe
            src={`${pdfUrl}#toolbar=0&navpanes=0`}
            style={{
              width: '100%',
              height: '100%',
              border: 'none',
              backgroundColor: '#ffffff',
            }}
            title={doc.title}
          />
        </div>
      </div>

      {/* Inquiry Side Drawer */}
      {isQnaDrawerOpen && (
        <div style={{
          position: 'fixed',
          top: '60px',
          right: 0,
          bottom: 0,
          width: '420px',
          backgroundColor: 'var(--bg-secondary)',
          borderLeft: '1px solid var(--border-subtle)',
          boxShadow: 'var(--shadow-lg)',
          zIndex: 40,
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={18} color="#38bdf8" />
              <h3 style={{ fontSize: '15px', fontWeight: 700, color: '#f8fafc' }}>
                Submit Diligence Inquiry
              </h3>
            </div>
            <button
              onClick={() => setIsQnaDrawerOpen(false)}
              style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
            >
              <X size={18} />
            </button>
          </div>

          <div style={{ fontSize: '11px', color: '#94a3b8', marginBottom: '16px', backgroundColor: 'var(--bg-card)', padding: '10px', borderRadius: '6px' }}>
            Linked Document: <strong style={{ color: '#f1f5f9' }}>{doc.indexNumber} • {doc.title}</strong>
          </div>

          {qSubmittedSuccess ? (
            <div style={{ textAlign: 'center', padding: '40px 10px', color: '#34d399' }}>
              <CheckCircle2 size={40} style={{ margin: '0 auto 12px' }} />
              <p style={{ fontWeight: 700, fontSize: '15px' }}>Inquiry Submitted!</p>
              <p style={{ fontSize: '12px', color: '#94a3b8', marginTop: '4px' }}>
                Assigned to deal expert for review & response.
              </p>
            </div>
          ) : (
            <form onSubmit={handleQuestionSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px', flex: 1 }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Category
                </label>
                <select
                  value={questionCategory}
                  onChange={(e) => setQuestionCategory(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    fontSize: '13px',
                  }}
                >
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Subject
                </label>
                <input
                  type="text"
                  value={questionSubject}
                  onChange={(e) => setQuestionSubject(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    fontSize: '13px',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Inquiry Details
                </label>
                <textarea
                  rows={6}
                  placeholder="Reference specific schedules, figures, or contract clauses..."
                  value={questionBody}
                  onChange={(e) => setQuestionBody(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    fontSize: '13px',
                    fontFamily: 'inherit',
                    resize: 'none',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Priority
                </label>
                <select
                  value={questionPriority}
                  onChange={(e) => setQuestionPriority(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    fontSize: '13px',
                  }}
                >
                  <option value="normal">Normal Diligence</option>
                  <option value="high">High Priority</option>
                  <option value="urgent">Urgent / Deal Closing Blocker</option>
                </select>
              </div>

              <div style={{ marginTop: 'auto', display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsQnaDrawerOpen(false)}
                  className="btn btn-secondary"
                  style={{ flex: 1 }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={submittingQ}
                  style={{ flex: 1 }}
                >
                  <Send size={14} />
                  {submittingQ ? 'Submitting...' : 'Submit Inquiry'}
                </button>
              </div>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
