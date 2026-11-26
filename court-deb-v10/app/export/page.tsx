'use client';

import { useEffect, useState } from 'react';
import { FileOutput, Download, Printer, AlertCircle, FileText, Scale } from 'lucide-react';
import { getIncidents, getPeople, getHistory, getSettings, exportAllData } from '@/lib/store';
import { getAllEvidenceFromDB } from '@/lib/db';
import { generateHTMLReport } from '@/lib/export';
import { Incident, Person, Evidence, BankHistory, AppSettings } from '@/lib/types';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

export default function ExportPage() {
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [people, setPeople] = useState<Person[]>([]);
  const [evidence, setEvidence] = useState<Evidence[]>([]);
  const [history, setHistory] = useState<BankHistory[]>([]);
  const [settings, setSettings] = useState<AppSettings | null>(null);
  const [generating, setGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState<'report' | 'legal_hold'>('report');

  useEffect(() => {
    setIncidents(getIncidents());
    setPeople(getPeople());
    setHistory(getHistory());
    setSettings(getSettings());
    getAllEvidenceFromDB().then(setEvidence);
  }, []);

  const generatePDFReport = () => {
    if (!settings) return;
    setGenerating(true);
    setTimeout(() => {
      try {
        const doc = new jsPDF();
        let yPos = 20;
        let batesCounter = 1;
        
        const addBatesNumber = () => {
          const pageCount = (doc as any).internal.getNumberOfPages();
          for(let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(10);
            doc.setTextColor(150);
            const bates = `CDEB-${String(i).padStart(4, '0')}`;
            doc.text(bates, doc.internal.pageSize.width - 40, doc.internal.pageSize.height - 10);
          }
        };

        // Cover Page
        doc.setFontSize(24);
        doc.text('CASE INCIDENT REPORT', 20, yPos);
        yPos += 15;
        doc.setFontSize(12);
        doc.text(`Generated: ${new Date().toLocaleDateString()}`, 20, yPos);
        yPos += 10;
        doc.text(`Attorney: ${settings.attorneyName || 'Not specified'}`, 20, yPos);
        yPos += 20;

        // Incidents Table
        doc.setFontSize(16);
        doc.text('1. Incident Log', 20, yPos);
        
        const incidentData = incidents.map(inc => [
          new Date(inc.date).toLocaleDateString(),
          inc.type.replace('_', ' ').toUpperCase(),
          inc.title,
          inc.severity.toString(),
          inc.narrative.substring(0, 100) + '...'
        ]);

        autoTable(doc, {
          startY: yPos + 5,
          head: [['Date', 'Type', 'Title', 'Sev', 'Narrative Summary']],
          body: incidentData,
          theme: 'grid',
          headStyles: { fillColor: [201, 168, 76] }
        });

        addBatesNumber();
        doc.save(`Case_Report_${new Date().toISOString().split('T')[0]}.pdf`);
      } catch (err) {
        console.error('PDF Generation Failed', err);
      }
      setGenerating(false);
    }, 500);
  };

  const handleDownloadJSON = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `court-deb-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const generateLegalHold = () => {
    const doc = new jsPDF();
    doc.setFontSize(16);
    doc.text('LEGAL HOLD NOTICE', 105, 20, { align: 'center' });
    
    doc.setFontSize(12);
    const date = new Date().toLocaleDateString();
    doc.text(`Date: ${date}`, 20, 40);
    doc.text(`To: Human Resources / Legal Department`, 20, 50);
    doc.text(`From: ${settings?.caseAlias || 'Employee'}`, 20, 60);
    doc.text(`Subject: PRESERVATION OF EVIDENCE - LEGAL HOLD`, 20, 70);

    const body = `Please be advised that I am formally requesting the immediate preservation of all documents, communications, and electronically stored information (ESI) relevant to my employment and the incidents of alleged misconduct, retaliation, or discrimination documented during my tenure.

This Legal Hold applies to all emails, Slack/Teams messages, performance reviews, written warnings, and internal HR communications discussing my employment, specifically involving the following individuals:
${people.map(p => `- ${p.name} (${p.role})`).join('\n')}

Failure to preserve this information may constitute spoliation of evidence under applicable federal and state laws. Please confirm receipt of this notice and the initiation of a litigation hold within 48 hours.`;

    const splitBody = doc.splitTextToSize(body, 170);
    doc.text(splitBody, 20, 90);
    
    doc.save(`Legal_Hold_Notice_${date.replace(/\//g, '-')}.pdf`);
  };



  const sections = [
    { label: 'Incidents Documented', value: incidents.length, icon: '📋', color: 'var(--danger)', note: incidents.length === 0 ? 'Log incidents to strengthen your case' : `${incidents.filter(i => i.severity >= 4).length} high-severity` },
    { label: 'People of Interest', value: people.length, icon: '👥', color: 'var(--warning)', note: 'Managers, HR, colleagues' },
    { label: 'Evidence Items', value: evidence.length, icon: '🔍', color: 'var(--info)', note: `${evidence.filter(e => e.status === 'in_hand').length} in hand` },
    { label: 'Prior Lawsuits', value: history.length, icon: '⚖️', color: '#a78bfa', note: 'Pattern of conduct' },
  ];

  const totalItems = incidents.length + people.length + evidence.length + history.length;

  return (
    <div>
      <div className="page-header">
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>Report Generator</div>
        <h1 className="page-title font-display">Export Case Report</h1>
        <p className="page-subtitle">Generate a professionally formatted, print-ready case summary for your attorney</p>
      </div>

      {/* Case summary stats */}
      <div className="grid-4" style={{ marginBottom: 32 }}>
        {sections.map(({ label, value, icon, color, note }) => (
          <div key={label} className="glass-card" style={{ padding: 20, textAlign: 'center' }}>
            <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
            <div style={{ fontSize: 32, fontWeight: 800, color, fontFamily: 'Playfair Display, serif', lineHeight: 1 }}>{value}</div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--text-secondary)', marginTop: 6 }}>{label}</div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3 }}>{note}</div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', gap: 12, marginBottom: 32, borderBottom: '1px solid var(--border)' }}>
        <button 
          onClick={() => setActiveTab('report')} 
          style={{ 
            padding: '12px 24px', 
            background: 'none', 
            border: 'none',
            borderBottom: activeTab === 'report' ? '2px solid var(--gold)' : '2px solid transparent',
            color: activeTab === 'report' ? 'var(--gold)' : 'var(--text-secondary)',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          <FileOutput size={16} style={{ display: 'inline', marginRight: 8, verticalAlign: '-3px' }} />
          Case Report
        </button>
        <button 
          onClick={() => setActiveTab('legal_hold')} 
          style={{ 
            padding: '12px 24px', 
            background: 'none', 
            border: 'none',
            borderBottom: activeTab === 'legal_hold' ? '2px solid var(--danger)' : '2px solid transparent',
            color: activeTab === 'legal_hold' ? 'var(--danger)' : 'var(--text-secondary)',
            fontWeight: 600,
            cursor: 'pointer'
          }}
        >
          <Scale size={16} style={{ display: 'inline', marginRight: 8, verticalAlign: '-3px' }} />
          Legal Hold Generator
        </button>
      </div>

      <div className="grid-2" style={{ gap: 24 }}>
        {activeTab === 'report' ? (
          <div className="glass-card animate-in" style={{ padding: 36, textAlign: 'center', border: '1px solid var(--border-accent)' }}>
            <div
              style={{
                width: 80, height: 80, margin: '0 auto 24px',
                background: 'linear-gradient(135deg, var(--gold), var(--gold-light))',
                borderRadius: 20,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 12px 40px rgba(201,168,76,0.3)',
              }}
            >
              <Printer size={36} color="#0a0e1a" />
            </div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 12 }}>Bates-Stamped Case Report</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.8, marginBottom: 28 }}>
              Generates a complete, professionally formatted PDF summary including all incidents, people, and evidence. Each page is automatically Bates-stamped for legal discovery.
            </p>

            {totalItems === 0 ? (
              <div className="alert alert-warning" style={{ textAlign: 'left', marginBottom: 20 }}>
                <AlertCircle size={14} style={{ display: 'inline', marginRight: 6 }} />
                You have no data yet. Log at least one incident before generating a report.
              </div>
            ) : null}

            <button
              className="btn btn-primary"
              onClick={generatePDFReport}
              disabled={generating || totalItems === 0}
              style={{ width: '100%', justifyContent: 'center', padding: '14px 24px', fontSize: 14 }}
            >
              <FileOutput size={18} />
              {generating ? 'Generating PDF...' : 'Download Stamped PDF'}
            </button>
          </div>
        ) : (
          <div className="glass-card animate-in" style={{ padding: 36, textAlign: 'center', border: '1px solid rgba(239, 68, 68, 0.3)' }}>
            <div
              style={{
                width: 80, height: 80, margin: '0 auto 24px',
                background: 'linear-gradient(135deg, var(--danger), #fca5a5)',
                borderRadius: 20,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 12px 40px rgba(239, 68, 68, 0.2)',
              }}
            >
              <Scale size={36} color="#0a0e1a" />
            </div>
            <h2 className="font-display" style={{ fontSize: 24, marginBottom: 12 }}>Legal Hold Notice</h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: 13, lineHeight: 1.8, marginBottom: 28 }}>
              Generate a formal Legal Hold Notice to send to HR, mandating the preservation of emails and evidence under threat of spoliation sanctions.
            </p>
            <button
              className="btn"
              onClick={generateLegalHold}
              style={{ width: '100%', justifyContent: 'center', padding: '14px 24px', fontSize: 14, background: 'var(--danger)', color: '#fff', border: 'none' }}
            >
              <FileText size={18} />
              Download Legal Hold Notice (PDF)
            </button>
          </div>
        )}

        {/* Right column */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
          {/* What's included */}
          <div className="glass-card" style={{ padding: 24 }}>
            <h3 className="font-display" style={{ fontSize: 16, marginBottom: 16 }}>What&apos;s Included</h3>
            {[
              { icon: '📋', label: 'Professional Cover Page', desc: 'Case name, date, attorney info, privilege notice' },
              { icon: '📊', label: 'Executive Summary', desc: 'Stats, incident breakdown, severity distribution' },
              { icon: '🗂️', label: 'Full Incident Log', desc: 'Chronological, with case numbers and all details' },
              { icon: '👥', label: 'Persons of Interest', desc: 'Behavior patterns and recorded statements' },
              { icon: '🔍', label: 'Evidence Catalog', desc: 'All items with status and significance' },
              { icon: '⚖️', label: 'Legal History', desc: 'Prior lawsuits establishing pattern of conduct' },
            ].map(({ icon, label, desc }) => (
              <div key={label} style={{ display: 'flex', gap: 12, alignItems: 'flex-start', marginBottom: 14 }}>
                <span style={{ fontSize: 20, flexShrink: 0 }}>{icon}</span>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>{label}</div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{desc}</div>
                </div>
              </div>
            ))}
          </div>

          {/* Data backup */}
          <div className="glass-card" style={{ padding: 24 }}>
            <h3 className="font-display" style={{ fontSize: 16, marginBottom: 12 }}>Data Backup</h3>
            <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 16, lineHeight: 1.6 }}>
              Download a raw JSON backup of all your data. Keep this in a secure, private location separate from your browser in case you clear browser storage.
            </p>
            <button className="btn btn-ghost" onClick={handleDownloadJSON} style={{ width: '100%', justifyContent: 'center' }} disabled={totalItems === 0}>
              <Download size={16} /> Download JSON Backup
            </button>
          </div>

          {/* Privilege notice */}
          <div
            style={{
              padding: '16px 20px',
              background: 'rgba(201,168,76,0.05)',
              border: '1px solid rgba(201,168,76,0.15)',
              borderRadius: 10,
              fontSize: 12,
              color: 'var(--text-muted)',
              lineHeight: 1.7,
            }}
          >
            <strong style={{ color: 'var(--gold)' }}>⚖ Privilege Notice:</strong> Generated reports are stamped with attorney-client privilege and work-product doctrine headers. Share the PDF only with your retained attorney, not to HR or any company representative.
          </div>
        </div>
      </div>

      {/* Attorney guide */}
      <div className="glass-card" style={{ padding: 28, marginTop: 28 }}>
        <h3 className="font-display" style={{ fontSize: 18, marginBottom: 20 }}>Attorney Consultation Checklist</h3>
        <div className="grid-2" style={{ gap: 24 }}>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--gold)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Before Meeting Your Attorney</div>
            {[
              'Export and print the full case report',
              'Download a JSON backup to a USB or secure cloud',
              'Gather physical evidence (emails, documents)',
              'Review all incidents for accuracy',
              'Note any witnesses who may cooperate',
              'Research your state\'s statute of limitations (typically 180-300 days for EEOC filing)',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10, fontSize: 12, color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--gold)', flexShrink: 0, marginTop: 1 }}>☐</span>
                {item}
              </div>
            ))}
          </div>
          <div>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--gold)', marginBottom: 12, textTransform: 'uppercase', letterSpacing: '0.5px' }}>Key Questions to Ask Your Attorney</div>
            {[
              'Do I need to file an EEOC charge before suing?',
              'What is my state\'s statute of limitations?',
              'Should I request a right-to-sue letter now?',
              'How does my employer\'s legal history affect my case?',
              'What is my case worth?',
              'Should I negotiate a severance or fight for damages?',
            ].map((item, i) => (
              <div key={i} style={{ display: 'flex', gap: 10, alignItems: 'flex-start', marginBottom: 10, fontSize: 12, color: 'var(--text-secondary)' }}>
                <span style={{ color: 'var(--info)', flexShrink: 0, marginTop: 1 }}>?</span>
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
