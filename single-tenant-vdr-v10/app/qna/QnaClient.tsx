'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  HelpCircle, 
  Plus, 
  CheckCircle2, 
  Clock, 
  MessageSquare, 
  Send, 
  ShieldCheck, 
  FileText, 
  Lock,
  ChevronDown,
  ChevronUp,
  AlertCircle
} from 'lucide-react';

interface QnaClientProps {
  currentUser: any;
  questions: any[];
  answers: any[];
  categories: any[];
  teams: any[];
  documents: any[];
  users: any[];
  initialDocId?: string;
}

export default function QnaClient({
  currentUser,
  questions: initialQuestions,
  answers: initialAnswers,
  categories,
  teams,
  documents,
  users,
  initialDocId,
}: QnaClientProps) {
  const router = useRouter();
  const [questions, setQuestions] = useState(initialQuestions);
  const [answers, setAnswers] = useState(initialAnswers);
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedQId, setExpandedQId] = useState<string | null>(initialQuestions[0]?.id || null);

  // New Question Modal
  const [isNewQOpen, setIsNewQOpen] = useState(!!initialDocId);
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [categoryId, setCategoryId] = useState(categories[0]?.id || 'qc-1');
  const [priority, setPriority] = useState('normal');
  const [linkedDocId, setLinkedDocId] = useState(initialDocId || '');
  const [isSubmittingQ, setIsSubmittingQ] = useState(false);

  // Answer Drafting Form
  const [replyText, setReplyText] = useState('');
  const [replyLinkedDocs, setReplyLinkedDocs] = useState<string[]>([]);
  const [isReplying, setIsReplying] = useState(false);

  const canAnswer = currentUser.role === 'admin' || currentUser.role === 'seller_team';
  const canApprove = currentUser.role === 'admin';
  const canAsk = currentUser.role === 'admin' || currentUser.role === 'reviewer' || currentUser.role === 'question_only';

  // Isolation check: reviewers only see questions submitted by their team
  const isIsolatedReviewer = currentUser.role !== 'admin' && currentUser.role !== 'seller_team';
  const userTeam = teams.find((t) => t.id === currentUser.teamId);

  const filteredQuestions = questions.filter((q) => {
    if (categoryFilter !== 'all' && q.categoryId !== categoryFilter) return false;
    if (statusFilter !== 'all' && q.status !== statusFilter) return false;
    return true;
  });

  const handleCreateQuestion = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    setIsSubmittingQ(true);

    try {
      const res = await fetch('/api/qna/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          subject,
          body,
          categoryId,
          priority,
          linkedDocumentId: linkedDocId || null,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit question');

      setQuestions([data.question, ...questions]);
      setIsNewQOpen(false);
      setSubject('');
      setBody('');
      setExpandedQId(data.question.id);
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsSubmittingQ(false);
    }
  };

  const handlePostAnswer = async (questionId: string) => {
    if (!replyText.trim()) return;
    setIsReplying(true);

    try {
      const res = await fetch('/api/qna/answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId,
          answerText: replyText,
          linkedDocumentIds: replyLinkedDocs,
          isDraft: !canApprove,
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to submit answer');

      setAnswers([...answers, data.answer]);
      setQuestions(questions.map((q) => (q.id === questionId ? { ...q, status: data.questionStatus } : q)));
      setReplyText('');
      setReplyLinkedDocs([]);
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    } finally {
      setIsReplying(false);
    }
  };

  const handleApproveAnswer = async (answerId: string) => {
    try {
      const res = await fetch('/api/qna/approve', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ answerId }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to approve');

      setAnswers(answers.map((a) => (a.id === answerId ? { ...a, isApproved: true } : a)));
      setQuestions(questions.map((q) => (q.id === data.answer.questionId ? { ...q, status: 'approved_answered' } : q)));
      router.refresh();
    } catch (err: any) {
      alert(err.message);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      {/* Isolation Status Banner */}
      <div style={{
        backgroundColor: isIsolatedReviewer ? 'rgba(56, 189, 248, 0.1)' : 'rgba(124, 58, 237, 0.1)',
        border: isIsolatedReviewer ? '1px solid rgba(56, 189, 248, 0.3)' : '1px solid rgba(124, 58, 237, 0.3)',
        borderRadius: '8px',
        padding: '12px 16px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Lock size={16} color={isIsolatedReviewer ? '#38bdf8' : '#a78bfa'} />
          <span style={{ fontSize: '13px', color: '#f1f5f9' }}>
            {isIsolatedReviewer ? (
              <>
                <strong>Competitor Isolation Active:</strong> You are viewing diligence inquiries submitted strictly by <strong style={{ color: '#38bdf8' }}>{userTeam?.name || 'Your Team'}</strong>.
              </>
            ) : (
              <>
                <strong>Privileged Deal Team View:</strong> You possess master clearance to review inquiries across all buyer & lender syndicates.
              </>
            )}
          </span>
        </div>
        {canAsk && (
          <button
            onClick={() => setIsNewQOpen(true)}
            className="btn btn-primary"
            style={{ fontSize: '12px', padding: '6px 14px' }}
          >
            <Plus size={14} />
            Submit Inquiry
          </button>
        )}
      </div>

      {/* Filter and Content Split */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
        {/* Filter Bar */}
        <div style={{
          backgroundColor: 'var(--bg-card)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '8px',
          padding: '12px 16px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '12px',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8' }}>Category:</span>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              style={{ padding: '6px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '12px' }}
            >
              <option value="all">All Categories</option>
              {categories.map((c) => (
                <option key={c.id} value={c.id}>{c.name}</option>
              ))}
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: '#94a3b8' }}>Status:</span>
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                onClick={() => setStatusFilter('all')}
                className={`btn ${statusFilter === 'all' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 10px' }}
              >
                All ({questions.length})
              </button>
              <button
                onClick={() => setStatusFilter('open')}
                className={`btn ${statusFilter === 'open' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 10px' }}
              >
                Open
              </button>
              <button
                onClick={() => setStatusFilter('approved_answered')}
                className={`btn ${statusFilter === 'approved_answered' ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '11px', padding: '4px 10px' }}
              >
                Answered
              </button>
            </div>
          </div>
        </div>

        {/* Questions Thread List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {filteredQuestions.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'var(--bg-card)', borderRadius: '8px', border: '1px solid var(--border-subtle)' }}>
              <HelpCircle size={36} color="#64748b" style={{ margin: '0 auto 12px' }} />
              <p style={{ fontSize: '14px', fontWeight: 600, color: '#cbd5e1' }}>No Q&A inquiries found</p>
              <p style={{ fontSize: '12px', color: '#64748b', marginTop: '4px' }}>Click Submit Inquiry to ask a question to the seller & deal team.</p>
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const category = categories.find((c) => c.id === q.categoryId);
              const submittingTeam = teams.find((t) => t.id === q.submittingTeamId);
              const qAnswers = answers.filter((a) => a.questionId === q.id && (canAnswer || a.isApproved));
              const isExpanded = expandedQId === q.id;

              return (
                <div
                  key={q.id}
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    border: isExpanded ? '1px solid var(--border-focus)' : '1px solid var(--border-subtle)',
                    borderRadius: '8px',
                    overflow: 'hidden',
                  }}
                >
                  {/* Question Header Accordion Bar */}
                  <div
                    onClick={() => setExpandedQId(isExpanded ? null : q.id)}
                    style={{
                      padding: '16px 20px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      cursor: 'pointer',
                      backgroundColor: isExpanded ? 'var(--bg-tertiary)' : 'transparent',
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1 }}>
                      <span className={`badge ${
                        q.priority === 'urgent' ? 'badge-ugly' :
                        q.priority === 'high' ? 'badge-bad' : 'badge-good'
                      }`}>
                        {q.priority.toUpperCase()}
                      </span>

                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '2px' }}>
                          <strong style={{ fontSize: '14px', color: '#f8fafc' }}>{q.subject}</strong>
                          <span style={{ fontSize: '11px', color: '#38bdf8', backgroundColor: '#0f172a', padding: '2px 8px', borderRadius: '4px' }}>
                            {category?.name || 'General'}
                          </span>
                        </div>
                        <div style={{ fontSize: '11px', color: '#94a3b8' }}>
                          Submitted by <strong style={{ color: '#cbd5e1' }}>{submittingTeam?.name || 'Reviewer Team'}</strong> • {new Date(q.createdAt).toLocaleDateString()}
                        </div>
                      </div>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <span className={`badge ${
                        q.status === 'approved_answered' ? 'badge-good' :
                        q.status === 'draft_answered' ? 'badge-bad' : 'badge-ugly'
                      }`}>
                        {q.status.replace('_', ' ').toUpperCase()}
                      </span>
                      {isExpanded ? <ChevronUp size={16} color="#94a3b8" /> : <ChevronDown size={16} color="#94a3b8" />}
                    </div>
                  </div>

                  {/* Expanded Body & Answers */}
                  {isExpanded && (
                    <div style={{ padding: '20px', borderTop: '1px solid var(--border-subtle)', backgroundColor: 'var(--bg-secondary)' }}>
                      {/* Original Question Body */}
                      <div style={{ marginBottom: '20px' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', marginBottom: '6px' }}>
                          Inquiry Detail:
                        </div>
                        <p style={{ fontSize: '13px', color: '#e2e8f0', lineHeight: 1.6, whiteSpace: 'pre-wrap' }}>
                          {q.body}
                        </p>

                        {q.linkedDocumentId && (
                          <div style={{ marginTop: '10px' }}>
                            <Link
                              href={`/viewer/${q.linkedDocumentId}`}
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: '#38bdf8', backgroundColor: 'var(--bg-tertiary)', padding: '4px 10px', borderRadius: '4px' }}
                            >
                              <FileText size={12} />
                              <span>View Linked Reference Document</span>
                            </Link>
                          </div>
                        )}
                      </div>

                      {/* Answers Thread */}
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '16px' }}>
                        <div style={{ fontSize: '11px', fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase' }}>
                          Official Responses ({qAnswers.length})
                        </div>

                        {qAnswers.length === 0 ? (
                          <div style={{ padding: '14px', backgroundColor: 'var(--bg-card)', borderRadius: '6px', fontSize: '12px', color: '#64748b' }}>
                            Pending response from seller deal team and lead legal counsel.
                          </div>
                        ) : (
                          qAnswers.map((ans) => {
                            const answerUser = users.find((u) => u.id === ans.answeredByUserId);

                            return (
                              <div
                                key={ans.id}
                                style={{
                                  backgroundColor: 'var(--bg-card)',
                                  border: '1px solid var(--border-subtle)',
                                  borderRadius: '6px',
                                  padding: '14px',
                                }}
                              >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                                  <div style={{ fontSize: '12px', fontWeight: 600, color: '#38bdf8' }}>
                                    {answerUser?.fullName || 'Deal Sponsor Counsel'} ({answerUser?.organization || 'Black Cliffs Partners'})
                                  </div>
                                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                                    {ans.isApproved ? (
                                      <span className="badge badge-good" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                        <CheckCircle2 size={10} />
                                        Approved & Published
                                      </span>
                                    ) : (
                                      <span className="badge badge-bad" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                        <Clock size={10} />
                                        Draft (Awaiting Counsel Approval)
                                      </span>
                                    )}
                                    <span style={{ fontSize: '11px', color: '#64748b' }}>
                                      {new Date(ans.createdAt).toLocaleDateString()}
                                    </span>
                                  </div>
                                </div>

                                <p style={{ fontSize: '13px', color: '#f1f5f9', lineHeight: 1.5, whiteSpace: 'pre-wrap' }}>
                                  {ans.answerText}
                                </p>

                                {ans.linkedDocumentIds && ans.linkedDocumentIds.length > 0 && (
                                  <div style={{ marginTop: '10px', display: 'flex', gap: '8px' }}>
                                    {ans.linkedDocumentIds.map((docId: string) => (
                                      <Link
                                        key={docId}
                                        href={`/viewer/${docId}`}
                                        style={{ fontSize: '11px', color: '#38bdf8', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
                                      >
                                        <FileText size={11} />
                                        <span>Supporting Schedule Attached</span>
                                      </Link>
                                    ))}
                                  </div>
                                )}

                                {!ans.isApproved && canApprove && (
                                  <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'flex-end' }}>
                                    <button
                                      onClick={() => handleApproveAnswer(ans.id)}
                                      className="btn btn-primary"
                                      style={{ fontSize: '11px', padding: '4px 10px' }}
                                    >
                                      <ShieldCheck size={12} />
                                      Approve & Publish to Buyer
                                    </button>
                                  </div>
                                )}
                              </div>
                            );
                          })
                        )}

                        {/* Reply Form (Deal Team / Admin only) */}
                        {canAnswer && (
                          <div style={{ marginTop: '14px', backgroundColor: 'var(--bg-tertiary)', padding: '16px', borderRadius: '6px' }}>
                            <div style={{ fontSize: '12px', fontWeight: 600, color: '#f8fafc', marginBottom: '8px' }}>
                              Draft Official Response
                            </div>
                            <textarea
                              rows={4}
                              placeholder="Type response text. Responses by reviewers will require lead counsel approval before publishing..."
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              style={{
                                width: '100%',
                                padding: '10px',
                                backgroundColor: 'var(--bg-card)',
                                border: '1px solid var(--border-subtle)',
                                borderRadius: '6px',
                                color: '#f8fafc',
                                fontSize: '13px',
                                fontFamily: 'inherit',
                                resize: 'none',
                                marginBottom: '10px',
                              }}
                            />
                            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                              <button
                                onClick={() => handlePostAnswer(q.id)}
                                disabled={isReplying || !replyText.trim()}
                                className="btn btn-primary"
                                style={{ fontSize: '12px', padding: '6px 14px' }}
                              >
                                <Send size={12} />
                                {canApprove ? 'Publish Response' : 'Submit Draft for Approval'}
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>

      {/* New Question Modal */}
      {isNewQOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '16px' }}>
              Submit Due Diligence Inquiry
            </h3>
            <form onSubmit={handleCreateQuestion} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Diligence Category
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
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
                  placeholder="e.g. Reconciliation of Salisbury 2024 Revenue Discrepancy"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Inquiry Detail
                </label>
                <textarea
                  rows={5}
                  placeholder="Reference specific line items, tax schedules, or customer contracts..."
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                    Priority Level
                  </label>
                  <select
                    value={priority}
                    onChange={(e) => setPriority(e.target.value)}
                    style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                  >
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent (Closing Critical)</option>
                  </select>
                </div>

                <div>
                  <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                    Linked Document (Optional)
                  </label>
                  <select
                    value={linkedDocId}
                    onChange={(e) => setLinkedDocId(e.target.value)}
                    style={{ width: '100%', padding: '8px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
                  >
                    <option value="">None</option>
                    {documents.map((d) => (
                      <option key={d.id} value={d.id}>{d.indexNumber} • {d.title.substring(0, 30)}...</option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsNewQOpen(false)}
                  className="btn btn-secondary"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isSubmittingQ}
                >
                  {isSubmittingQ ? 'Submitting...' : 'Submit Inquiry'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
