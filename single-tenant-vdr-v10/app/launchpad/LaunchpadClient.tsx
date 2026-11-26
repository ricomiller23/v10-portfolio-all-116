'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  Rocket, 
  Upload, 
  FolderTree, 
  Users, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight, 
  FileText, 
  Globe, 
  Lock,
  ExternalLink,
  Layers,
  Sparkles,
  RefreshCw,
  Coins
} from 'lucide-react';
import { ingestDealPackage, RawDocumentInput, ClassifiedDocument } from '../../lib/deal-factory/ingest';

interface LaunchpadClientProps {
  currentUser: any;
  existingDeals: any[];
}

export default function LaunchpadClient({ currentUser, existingDeals }: LaunchpadClientProps) {
  const router = useRouter();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Step 1: Deal Meta & Files
  const [dealName, setDealName] = useState('Project Olympus Aerospace Component Buyout');
  const [dealCodename, setDealCodename] = useState('project-olympus');
  const [tevMillions, setTevMillions] = useState('14.5');
  const [cashAtCloseMillions, setCashAtCloseMillions] = useState('8.5');
  const [rolloverPercent, setRolloverPercent] = useState('20.0');

  // Staged Files
  const [stagedFiles, setStagedFiles] = useState<RawDocumentInput[]>([
    { name: 'Olympus_Consolidated_LBO_Model_v4.xlsx', sizeBytes: 1250000, textSnippet: 'Consolidated financial model forecast and cash flow' },
    { name: 'Olympus_Aerospace_Quality_of_Earnings_Report.pdf', sizeBytes: 3400000, textSnippet: 'QoE report inventory adjustment disallowed $240K' },
    { name: 'Executed_Letter_of_Intent_Olympus_Holdings.pdf', sizeBytes: 420000, textSnippet: 'Executed LOI 60 day exclusivity closing Dec 2026' },
    { name: 'Top_10_Customer_Master_Agreements_Concentration.pdf', sizeBytes: 1850000, textSnippet: 'Boeing and Lockheed Martin account concentration 48%' },
    { name: 'Commercial_Appraisal_Aerospace_Machining_SLC.pdf', sizeBytes: 4100000, textSnippet: 'Certified real estate appraisal $4.25M facility SLC' },
  ]);

  // Classified Documents & Findings
  const [classifiedDocs, setClassifiedDocs] = useState<ClassifiedDocument[]>(() => {
    return ingestDealPackage(stagedFiles).classifiedDocuments;
  });

  interface ParticipantItem {
    fullName: string;
    email: string;
    organization: string;
    role: 'admin' | 'seller_team' | 'reviewer' | 'question_only' | 'viewer';
    teamName: string;
  }

  // Step 3: CRM Participants
  const [participants, setParticipants] = useState<ParticipantItem[]>([
    { fullName: 'David Sterling', email: 'dsterling@summitpe.com', organization: 'Summit Equity Partners', role: 'reviewer', teamName: 'Summit Syndicate (Buyer)' },
    { fullName: 'Claire Vance', email: 'cvance@zionscredit.com', organization: 'Zions Senior Credit Facility', role: 'reviewer', teamName: 'Zions Debt Syndicate (Lender)' },
    { fullName: 'Arthur Pendelton', email: 'apendelton@aerolaw.com', organization: 'Pendelton & Vance LLP', role: 'seller_team', teamName: 'Seller Legal Counsel' },
    { fullName: 'Marcus Vance', email: 'mvance@apexcap.com', organization: 'Apex Capital Syndicate', role: 'question_only', teamName: 'Secondary Bidding Group' },
  ]);

  const [newParticipantName, setNewParticipantName] = useState('');
  const [newParticipantEmail, setNewParticipantEmail] = useState('');
  const [newParticipantOrg, setNewParticipantOrg] = useState('');
  const [newParticipantRole, setNewParticipantRole] = useState<'reviewer' | 'question_only' | 'viewer'>('reviewer');

  // Step 4: Deployment execution & telemetry
  const [isDeploying, setIsDeploying] = useState(false);
  const [deploymentResult, setDeploymentResult] = useState<any>(null);
  const [telemetryLogs, setTelemetryLogs] = useState<string[]>([]);

  const handleRunIngestion = (files: RawDocumentInput[]) => {
    const res = ingestDealPackage(files);
    setClassifiedDocs(res.classifiedDocuments);
  };

  const handleAddParticipant = () => {
    if (!newParticipantName || !newParticipantEmail) return;
    setParticipants([
      ...participants,
      {
        fullName: newParticipantName,
        email: newParticipantEmail,
        organization: newParticipantOrg || 'Invited Syndicate',
        role: newParticipantRole,
        teamName: newParticipantOrg || 'Syndicate',
      },
    ]);
    setNewParticipantName('');
    setNewParticipantEmail('');
    setNewParticipantOrg('');
  };

  const handleExecuteVercelSpinOff = async () => {
    setIsDeploying(true);
    setTelemetryLogs([
      'Initializing single-tenant deployment sequence...',
      'Compiling isolated deal configuration and terms...',
    ]);

    try {
      setTimeout(() => {
        setTelemetryLogs((prev) => [...prev, 'Classifying document package into 5 Datasite filerooms...']);
      }, 400);

      setTimeout(() => {
        setTelemetryLogs((prev) => [...prev, 'Hashing genesis SHA-256 block for tamper-evident audit ledger...']);
      }, 800);

      setTimeout(() => {
        setTelemetryLogs((prev) => [...prev, 'Enforcing server-burned watermarks and 60-second presigned URLs...']);
      }, 1200);

      const res = await fetch('/api/deals/provision', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dealName,
          dealCodename,
          headlineTevCents: Math.round(parseFloat(tevMillions) * 100000000),
          cashAtCloseCents: Math.round(parseFloat(cashAtCloseMillions) * 100000000),
          sellerRolloverBps: Math.round(parseFloat(rolloverPercent) * 100),
          participants,
          documents: classifiedDocs.map((d) => ({
            title: d.title,
            indexNumber: d.indexNumber,
            folderId: d.folderId,
            categoryName: d.categoryName,
          })),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to spin off deal room on Vercel');

      setTimeout(() => {
        setTelemetryLogs((prev) => [
          ...prev,
          `Deploying dedicated single-tenant Vercel project 'vdr-${dealCodename}'...`,
          `SUCCESS: Live deal room published at ${data.deployedUrl}`,
        ]);
        setDeploymentResult(data);
        setIsDeploying(false);
      }, 1800);
    } catch (err: any) {
      alert(err.message);
      setIsDeploying(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* Wizard Progress Stepper */}
      <div style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '16px 24px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '12px',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Rocket size={20} color="#38bdf8" />
          <strong style={{ fontSize: '15px', color: '#f8fafc' }}>Single-Tenant Deal Factory</strong>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          {[
            { num: 1, label: 'Document Ingestion' },
            { num: 2, label: 'Deal Terms & Index' },
            { num: 3, label: 'CRM & Participants' },
            { num: 4, label: 'Vercel Spin-Off' },
          ].map((s) => (
            <button
              key={s.num}
              onClick={() => setStep(s.num as any)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 12px',
                borderRadius: '6px',
                fontSize: '12px',
                fontWeight: 600,
                cursor: 'pointer',
                backgroundColor: step === s.num ? 'var(--brand-blue)' : 'var(--bg-tertiary)',
                color: step === s.num ? '#ffffff' : '#94a3b8',
                border: step === s.num ? '1px solid #60a5fa' : '1px solid var(--border-subtle)',
              }}
            >
              <span>{s.num}.</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* STEP 1: DOCUMENT INGESTION */}
      {step === 1 && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
              Step 1: Ingest Deal Materials & Set Parameters
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
              Drag and drop deal documents (CIM, Financial Models, LOIs, Appraisals). The engine automatically assigns Datasite decimal indexing.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px', marginBottom: '20px' }}>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                Deal Name
              </label>
              <input
                type="text"
                value={dealName}
                onChange={(e) => {
                  setDealName(e.target.value);
                  setDealCodename(e.target.value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''));
                }}
                style={{ width: '100%', padding: '8px 12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                Deal Codename (URL slug)
              </label>
              <input
                type="text"
                value={dealCodename}
                onChange={(e) => setDealCodename(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#38bdf8', fontSize: '13px', fontFamily: 'monospace' }}
              />
            </div>
            <div>
              <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                Headline Enterprise Value ($M)
              </label>
              <input
                type="number"
                step="0.1"
                value={tevMillions}
                onChange={(e) => setTevMillions(e.target.value)}
                style={{ width: '100%', padding: '8px 12px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '13px' }}
              />
            </div>
          </div>

          {/* Staged Documents List */}
          <div style={{ marginBottom: '20px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: '#f1f5f9' }}>
                Staged Deal Documents ({stagedFiles.length})
              </div>
              <button
                onClick={() => {
                  const newFile: RawDocumentInput = {
                    name: `Diligence_Schedule_Appendix_${stagedFiles.length + 1}.pdf`,
                    sizeBytes: 850000,
                    textSnippet: 'Supplemental operating schedule'
                  };
                  const updated = [...stagedFiles, newFile];
                  setStagedFiles(updated);
                  handleRunIngestion(updated);
                }}
                className="btn btn-secondary"
                style={{ fontSize: '11px', padding: '4px 10px' }}
              >
                + Add Sample Document
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {stagedFiles.map((f, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    backgroundColor: 'var(--bg-secondary)',
                    borderRadius: '6px',
                    border: '1px solid var(--border-subtle)',
                    fontSize: '12px',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <FileText size={16} color="#38bdf8" />
                    <span style={{ fontWeight: 600, color: '#f8fafc' }}>{f.name}</span>
                  </div>
                  <span style={{ color: '#94a3b8' }}>{Math.round((f.sizeBytes || 0) / 1024)} KB</span>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
            <button
              onClick={() => {
                handleRunIngestion(stagedFiles);
                setStep(2);
              }}
              className="btn btn-primary"
            >
              Parse & Generate Decimal Taxonomy
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 2: DECIMAL INDEX & FINDINGS REVIEW */}
      {step === 2 && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
              Step 2: Review Generated Datasite Decimal Taxonomy & Extracted Findings
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
              Documents have been classified into the 5-fileroom Datasite standard. Review findings extracted from documents.
            </p>
          </div>

          <table className="data-table" style={{ marginBottom: '20px' }}>
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Index</th>
                <th>Category</th>
                <th>Document Title</th>
                <th>Detected Diligence Findings</th>
                <th>Security Level</th>
              </tr>
            </thead>
            <tbody>
              {classifiedDocs.map((doc, idx) => (
                <tr key={idx}>
                  <td>
                    <span className="index-code">{doc.indexNumber}</span>
                  </td>
                  <td>
                    <span style={{ fontSize: '12px', color: '#cbd5e1' }}>{doc.categoryName}</span>
                  </td>
                  <td>
                    <strong style={{ fontSize: '13px', color: '#f1f5f9' }}>{doc.title}</strong>
                  </td>
                  <td>
                    {doc.detectedFindings.length > 0 ? (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        {doc.detectedFindings.map((f, fIdx) => (
                          <span key={fIdx} className={`badge badge-${f.severity}`} style={{ width: 'fit-content' }}>
                            {f.severity.toUpperCase()}: {f.title}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <span style={{ fontSize: '11px', color: '#64748b' }}>Standard Diligence File</span>
                    )}
                  </td>
                  <td>
                    <span className="badge" style={{ backgroundColor: '#1e293b', color: doc.isRestricted ? '#f87171' : '#34d399' }}>
                      {doc.isRestricted ? 'RESTRICTED / PRIVILEGED' : 'GENERAL REVIEW'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button onClick={() => setStep(1)} className="btn btn-secondary">
              Back
            </button>
            <button onClick={() => setStep(3)} className="btn btn-primary">
              Proceed to CRM & Syndicate Participants
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 3: CRM & PARTICIPANTS */}
      {step === 3 && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
              Step 3: Configure CRM Directory & Syndicate Permissions
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
              Assign clearance roles. Reviewers have competitor Q&A isolation enabled by default.
            </p>
          </div>

          {/* Add participant form */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '16px', borderRadius: '6px', marginBottom: '20px', border: '1px solid var(--border-subtle)' }}>
            <div style={{ fontSize: '12px', fontWeight: 700, color: '#f1f5f9', marginBottom: '10px' }}>
              Add Syndicate Participant
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '10px', marginBottom: '10px' }}>
              <input
                type="text"
                placeholder="Full Name"
                value={newParticipantName}
                onChange={(e) => setNewParticipantName(e.target.value)}
                style={{ padding: '8px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '12px' }}
              />
              <input
                type="email"
                placeholder="Email Address"
                value={newParticipantEmail}
                onChange={(e) => setNewParticipantEmail(e.target.value)}
                style={{ padding: '8px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '12px' }}
              />
              <input
                type="text"
                placeholder="Organization / Syndicate"
                value={newParticipantOrg}
                onChange={(e) => setNewParticipantOrg(e.target.value)}
                style={{ padding: '8px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '12px' }}
              />
              <select
                value={newParticipantRole}
                onChange={(e: any) => setNewParticipantRole(e.target.value)}
                style={{ padding: '8px 10px', backgroundColor: 'var(--bg-tertiary)', border: '1px solid var(--border-subtle)', borderRadius: '6px', color: '#f8fafc', fontSize: '12px' }}
              >
                <option value="reviewer">Reviewer (Buyer Group)</option>
                <option value="question_only">Question Only</option>
                <option value="viewer">Viewer (Auditor)</option>
              </select>
            </div>
            <button
              onClick={handleAddParticipant}
              className="btn btn-secondary"
              style={{ fontSize: '11px', padding: '6px 12px' }}
            >
              + Enroll Participant
            </button>
          </div>

          <table className="data-table" style={{ marginBottom: '20px' }}>
            <thead>
              <tr>
                <th>Participant</th>
                <th>Organization & Syndicate</th>
                <th>Clearance Role</th>
                <th>MFA Enforcement</th>
                <th>Competitor Isolation</th>
              </tr>
            </thead>
            <tbody>
              {participants.map((p, idx) => (
                <tr key={idx}>
                  <td>
                    <strong style={{ color: '#f1f5f9', fontSize: '13px' }}>{p.fullName}</strong>
                    <div style={{ fontSize: '11px', color: '#64748b' }}>{p.email}</div>
                  </td>
                  <td>
                    <span style={{ fontSize: '12px', color: '#cbd5e1' }}>{p.organization}</span>
                    <div style={{ fontSize: '10px', color: '#94a3b8' }}>{p.teamName}</div>
                  </td>
                  <td>
                    <span className={`role-badge role-${p.role}`}>{p.role.replace('_', ' ')}</span>
                  </td>
                  <td>
                    <span className="badge badge-good">MFA Mandatory</span>
                  </td>
                  <td>
                    <span className="badge badge-good">Isolated Team</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <button onClick={() => setStep(2)} className="btn btn-secondary">
              Back
            </button>
            <button onClick={() => setStep(4)} className="btn btn-primary">
              Proceed to Vercel Spin-Off & Deploy
              <ArrowRight size={14} />
            </button>
          </div>
        </div>
      )}

      {/* STEP 4: VERCEL SPIN-OFF DEPLOYMENT */}
      {step === 4 && (
        <div style={{ backgroundColor: 'var(--bg-card)', border: '1px solid var(--border-subtle)', borderRadius: '8px', padding: '24px' }}>
          <div style={{ marginBottom: '20px' }}>
            <h2 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc', marginBottom: '4px' }}>
              Step 4: Spin Off Dedicated Single-Tenant Vercel Deal App
            </h2>
            <p style={{ fontSize: '12px', color: '#94a3b8' }}>
              Spins off an isolated single-tenant Vercel project, registers deal in portfolio CRM, and issues live participant URLs.
            </p>
          </div>

          <div style={{
            backgroundColor: '#070a12',
            border: '1px solid #1e293b',
            borderRadius: '6px',
            padding: '16px',
            marginBottom: '20px',
            fontFamily: 'monospace',
            fontSize: '12px',
            color: '#38bdf8',
            minHeight: '140px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}>
            <div style={{ color: '#94a3b8' }}>// Single-Tenant Provisioning Sequence for '{dealName}'</div>
            {telemetryLogs.map((log, idx) => (
              <div key={idx} style={{ color: log.includes('SUCCESS') ? '#34d399' : '#cbd5e1' }}>
                &gt; {log}
              </div>
            ))}
            {isDeploying && (
              <div style={{ color: '#fbbf24', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <RefreshCw size={12} className="spin" />
                <span>Spinning off deployment on Vercel...</span>
              </div>
            )}
          </div>

          {deploymentResult ? (
            <div style={{
              backgroundColor: 'rgba(16, 185, 129, 0.1)',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              borderRadius: '8px',
              padding: '20px',
              marginBottom: '20px',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '10px' }}>
                <CheckCircle2 size={24} color="#34d399" />
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#34d399' }}>
                  Single-Tenant Deal Room Spun Off Successfully!
                </h3>
              </div>
              <p style={{ fontSize: '13px', color: '#cbd5e1', marginBottom: '14px' }}>
                Dedicated Vercel project created. Zero shared tenant data, cryptographically secured with SHA-256 hash chaining.
              </p>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                <a
                  href={deploymentResult.deployedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
                >
                  <Globe size={14} />
                  Open Live VDR: {deploymentResult.deployedUrl}
                  <ExternalLink size={12} />
                </a>
                <Link href="/crm" className="btn btn-secondary">
                  Go to Portfolio CRM Pipeline →
                </Link>
              </div>
            </div>
          ) : (
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <button onClick={() => setStep(3)} className="btn btn-secondary" disabled={isDeploying}>
                Back
              </button>
              <button
                onClick={handleExecuteVercelSpinOff}
                disabled={isDeploying}
                className="btn btn-primary"
                style={{ padding: '10px 20px', fontSize: '14px' }}
              >
                <Rocket size={16} />
                {isDeploying ? 'Deploying to Vercel...' : `Spin Off Deal Room for '${dealName}'`}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
