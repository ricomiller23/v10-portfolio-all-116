import { Incident, Person, Evidence, BankHistory, AppSettings } from './types';

export function generateHTMLReport(
  incidents: Incident[],
  people: Person[],
  evidence: Evidence[],
  history: BankHistory[],
  settings: AppSettings
): string {
  const now = new Date();
  const formatted = now.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const incidentTypeLabel: Record<string, string> = {
    age_discrimination: 'Age Discrimination',
    hostile_environment: 'Hostile Environment',
    retaliation: 'Retaliation',
    unequal_treatment: 'Unequal Treatment',
    verbal_abuse: 'Verbal Abuse',
    written_abuse: 'Written Abuse',
    exclusion: 'Exclusion',
    demotion_threat: 'Demotion Threat',
    pip_pressure: 'PIP Pressure',
    favoritism: 'Favoritism',
    wrongful_discipline: 'Wrongful Discipline',
    other: 'Other',
  };

  const evStatusLabel: Record<string, string> = {
    in_hand: 'IN HAND',
    need_to_obtain: 'NEED TO OBTAIN',
    submitted_to_attorney: 'SUBMITTED TO ATTORNEY',
  };

  const severityStars = (s: number) => '★'.repeat(s) + '☆'.repeat(5 - s);

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${settings.caseAlias} — Case Report — ${formatted}</title>
<style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { font-family: Georgia, serif; background: #fff; color: #1a1a2e; font-size: 13px; line-height: 1.6; }
  @media print { body { font-size: 11px; } .no-print { display: none; } }
  .cover { page-break-after: always; display: flex; flex-direction: column; justify-content: center; align-items: center; height: 100vh; border: 3px solid #1a1a2e; margin: 20px; padding: 60px; text-align: center; }
  .cover-title { font-size: 48px; font-weight: bold; letter-spacing: 8px; margin-bottom: 16px; color: #1a1a2e; }
  .cover-subtitle { font-size: 18px; color: #4a4a6a; margin-bottom: 40px; }
  .cover-rule { width: 200px; height: 3px; background: #c9a84c; margin: 24px auto; }
  .cover-meta { font-size: 13px; color: #666; line-height: 2; }
  h1 { font-size: 22px; border-bottom: 2px solid #c9a84c; padding-bottom: 8px; margin: 32px 0 16px; color: #1a1a2e; }
  h2 { font-size: 16px; color: #2a2a4e; margin: 20px 0 8px; }
  h3 { font-size: 13px; color: #4a4a6a; margin: 12px 0 4px; }
  .section { padding: 20px 40px; page-break-inside: avoid; }
  .incident-card { border: 1px solid #ddd; border-left: 4px solid #c9a84c; margin-bottom: 24px; padding: 16px; page-break-inside: avoid; }
  .incident-header { display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; }
  .case-num { font-size: 11px; color: #888; font-family: monospace; }
  .incident-type { display: inline-block; background: #1a1a2e; color: #c9a84c; padding: 2px 10px; font-size: 10px; letter-spacing: 1px; text-transform: uppercase; }
  .severity { color: #c9a84c; font-size: 14px; }
  .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; margin: 8px 0; }
  .label { font-size: 10px; color: #888; text-transform: uppercase; letter-spacing: 0.5px; }
  .value { font-size: 12px; color: #222; }
  .narrative { background: #f9f9f9; border-left: 3px solid #ddd; padding: 12px; margin: 12px 0; font-style: italic; color: #333; }
  .person-card { border: 1px solid #ddd; margin-bottom: 16px; padding: 14px; }
  .evidence-card { border: 1px solid #ddd; margin-bottom: 16px; padding: 14px; }
  .status-badge { display: inline-block; padding: 2px 8px; font-size: 10px; font-weight: bold; letter-spacing: 0.5px; }
  .status-in-hand { background: #dcfce7; color: #166534; }
  .status-need { background: #fef9c3; color: #854d0e; }
  .status-submitted { background: #dbeafe; color: #1e40af; }
  .history-card { border: 1px solid #ddd; border-left: 4px solid #ef4444; margin-bottom: 16px; padding: 14px; }
  .summary-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 16px; margin: 16px 0; }
  .stat-box { border: 2px solid #1a1a2e; padding: 16px; text-align: center; }
  .stat-num { font-size: 32px; font-weight: bold; color: #c9a84c; }
  .stat-lbl { font-size: 11px; color: #666; text-transform: uppercase; letter-spacing: 0.5px; }
  .page-break { page-break-before: always; }
  table { width: 100%; border-collapse: collapse; margin: 12px 0; }
  th { background: #1a1a2e; color: #c9a84c; padding: 8px 12px; text-align: left; font-size: 11px; }
  td { padding: 8px 12px; border-bottom: 1px solid #eee; font-size: 12px; }
  tr:nth-child(even) td { background: #f9f9f9; }
  .footer { text-align: center; color: #aaa; font-size: 10px; padding: 20px; border-top: 1px solid #eee; margin-top: 40px; }
  .confidential { background: #1a1a2e; color: #c9a84c; text-align: center; padding: 8px; font-size: 11px; letter-spacing: 3px; }
</style>
</head>
<body>

<div class="confidential">CONFIDENTIAL — ATTORNEY-CLIENT PRIVILEGE — DO NOT DISTRIBUTE</div>

<!-- COVER PAGE -->
<div class="cover">
  <div class="incident-type" style="font-size:12px; padding: 6px 24px; margin-bottom: 24px;">CONFIDENTIAL LEGAL DOCUMENTATION</div>
  <div class="cover-title">${settings.caseAlias}</div>
  <div class="cover-subtitle">Workplace Abuse &amp; Discrimination Case File</div>
  <div class="cover-rule"></div>
  <div class="cover-meta">
    <strong>Report Generated:</strong> ${formatted}<br>
    <strong>Total Incidents Documented:</strong> ${incidents.length}<br>
    <strong>Evidence Items Catalogued:</strong> ${evidence.length}<br>
    <strong>People of Interest:</strong> ${people.length}<br>
    ${settings.attorneyName ? `<strong>Attorney:</strong> ${settings.attorneyName}<br>` : ''}
    ${settings.attorneyContact ? `<strong>Attorney Contact:</strong> ${settings.attorneyContact}` : ''}
  </div>
  <div class="cover-rule"></div>
  <div style="color: #888; font-size: 11px; margin-top: 24px;">
    This document is prepared in anticipation of litigation.<br>
    All contents are protected under attorney-client privilege and work-product doctrine.
  </div>
</div>

<!-- SUMMARY -->
<div class="section page-break">
  <h1>EXECUTIVE SUMMARY</h1>
  <div class="summary-grid">
    <div class="stat-box"><div class="stat-num">${incidents.length}</div><div class="stat-lbl">Total Incidents</div></div>
    <div class="stat-box"><div class="stat-num">${evidence.length}</div><div class="stat-lbl">Evidence Items</div></div>
    <div class="stat-box"><div class="stat-num">${people.length}</div><div class="stat-lbl">People Involved</div></div>
    <div class="stat-box"><div class="stat-num">${history.length}</div><div class="stat-lbl">Prior Lawsuits</div></div>
  </div>

  <h2>Incident Types Breakdown</h2>
  <table>
    <thead><tr><th>Incident Type</th><th>Count</th><th>% of Total</th></tr></thead>
    <tbody>
      ${Object.entries(
        incidents.reduce((acc: Record<string, number>, i) => {
          acc[i.type] = (acc[i.type] || 0) + 1;
          return acc;
        }, {})
      )
        .sort((a, b) => b[1] - a[1])
        .map(
          ([type, count]) =>
            `<tr><td>${incidentTypeLabel[type] || type}</td><td>${count}</td><td>${Math.round((count / incidents.length) * 100)}%</td></tr>`
        )
        .join('')}
    </tbody>
  </table>

  <h2>Severity Distribution</h2>
  <table>
    <thead><tr><th>Severity</th><th>Count</th></tr></thead>
    <tbody>
      ${[5, 4, 3, 2, 1]
        .map((s) => {
          const count = incidents.filter((i) => i.severity === s).length;
          return count > 0
            ? `<tr><td>${severityStars(s)} (${s}/5)</td><td>${count}</td></tr>`
            : '';
        })
        .join('')}
    </tbody>
  </table>
</div>

<!-- INCIDENTS -->
<div class="section page-break">
  <h1>INCIDENT LOG (Chronological)</h1>
  ${
    incidents.length === 0
      ? '<p>No incidents recorded.</p>'
      : incidents
          .map(
            (inc) => `
  <div class="incident-card">
    <div class="incident-header">
      <div>
        <div class="case-num">${inc.caseNumber}</div>
        <h2 style="margin: 4px 0;">${inc.title}</h2>
        <span class="incident-type">${incidentTypeLabel[inc.type] || inc.type}</span>
      </div>
      <div style="text-align:right;">
        <div class="severity">${severityStars(inc.severity)}</div>
        <div class="label">Severity ${inc.severity}/5</div>
      </div>
    </div>
    <div class="grid-2">
      <div><div class="label">Date &amp; Time</div><div class="value">${new Date(inc.date).toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} at ${inc.time}</div></div>
      <div><div class="label">Location</div><div class="value">${inc.location || 'Not specified'}</div></div>
    </div>
    ${inc.personsInvolved.length > 0 ? `<div><div class="label">Persons Involved</div><div class="value">${inc.personsInvolved.join(', ')}</div></div>` : ''}
    ${inc.witnesses.length > 0 ? `<div><div class="label">Witnesses</div><div class="value">${inc.witnesses.join(', ')}</div></div>` : ''}
    <div class="label" style="margin-top:12px;">Detailed Account</div>
    <div class="narrative">${inc.narrative.replace(/\n/g, '<br>')}</div>
    ${inc.evidenceDescription ? `<div><div class="label">Evidence Available</div><div class="value">${inc.evidenceDescription}</div></div>` : ''}
    ${inc.emotionalImpact ? `<div style="margin-top:8px;"><div class="label">Personal Impact</div><div class="value">${inc.emotionalImpact}</div></div>` : ''}
    ${inc.followUpRequired ? `<div style="margin-top:8px; color: #ef4444; font-weight: bold; font-size: 11px;">⚠ FOLLOW-UP REQUIRED</div>` : ''}
  </div>`
          )
          .join('')
  }
</div>

<!-- PEOPLE -->
<div class="section page-break">
  <h1>PERSONS OF INTEREST</h1>
  ${
    people.length === 0
      ? '<p>No people recorded.</p>'
      : people
          .map(
            (p) => `
  <div class="person-card">
    <h2>${p.name}</h2>
    <div class="grid-2">
      <div><div class="label">Role / Title</div><div class="value">${p.role}</div></div>
      <div><div class="label">Department</div><div class="value">${p.department}</div></div>
    </div>
    ${p.behaviorPatterns ? `<div style="margin-top:8px;"><div class="label">Behavior Patterns Observed</div><div class="narrative">${p.behaviorPatterns}</div></div>` : ''}
    ${p.statementsRecorded ? `<div style="margin-top:8px;"><div class="label">Recorded Statements</div><div class="narrative">${p.statementsRecorded}</div></div>` : ''}
    ${p.notes ? `<div style="margin-top:8px;"><div class="label">Additional Notes</div><div class="value">${p.notes}</div></div>` : ''}
  </div>`
          )
          .join('')
  }
</div>

<!-- EVIDENCE -->
<div class="section page-break">
  <h1>EVIDENCE CATALOG</h1>
  ${
    evidence.length === 0
      ? '<p>No evidence recorded.</p>'
      : evidence
          .map(
            (ev) => `
  <div class="evidence-card">
    <div style="display:flex; justify-content:space-between; align-items:flex-start;">
      <h2>${ev.title}</h2>
      <span class="status-badge status-${ev.status === 'in_hand' ? 'in-hand' : ev.status === 'need_to_obtain' ? 'need' : 'submitted'}">${evStatusLabel[ev.status]}</span>
    </div>
    <div class="grid-2">
      <div><div class="label">Type</div><div class="value">${ev.type.replace(/_/g, ' ').replace(/\b\w/g, (l) => l.toUpperCase())}</div></div>
      <div><div class="label">Date</div><div class="value">${ev.date ? new Date(ev.date).toLocaleDateString() : 'N/A'}</div></div>
    </div>
    <div style="margin-top:8px;"><div class="label">Description</div><div class="value">${ev.description}</div></div>
    <div style="margin-top:8px;"><div class="label">Case Significance</div><div class="narrative">${ev.significance}</div></div>
  </div>`
          )
          .join('')
  }
</div>

<!-- BANK HISTORY -->
<div class="section page-break">
  <h1>EMPLOYER LEGAL HISTORY (Pattern of Conduct)</h1>
  <p style="color:#666; margin-bottom:16px; font-size:12px;">The following documents the employer's history of litigation and settlements, establishing a pattern of conduct relevant to this matter.</p>
  ${
    history.length === 0
      ? '<p>No prior history recorded.</p>'
      : history
          .map(
            (h) => `
  <div class="history-card">
    <div style="display:flex; justify-content:space-between;">
      <h2>${h.caseTitle}</h2>
      <div style="font-weight:bold; color:#c9a84c;">${h.year}</div>
    </div>
    <div class="grid-2">
      ${h.caseNumber ? `<div><div class="label">Case Number</div><div class="value">${h.caseNumber}</div></div>` : ''}
      <div><div class="label">Claim Type</div><div class="value">${h.claimType}</div></div>
      <div><div class="label">Outcome</div><div class="value">${h.outcome}</div></div>
      ${h.settlementAmount ? `<div><div class="label">Settlement Amount</div><div class="value">${h.settlementAmount}</div></div>` : ''}
    </div>
    ${h.notes ? `<div style="margin-top:8px;"><div class="label">Notes &amp; Relevance</div><div class="narrative">${h.notes}</div></div>` : ''}
    ${h.sourceUrl ? `<div style="margin-top:8px;"><div class="label">Source</div><div class="value"><a href="${h.sourceUrl}">${h.sourceUrl}</a></div></div>` : ''}
  </div>`
          )
          .join('')
  }
</div>

<div class="footer">
  ${settings.caseAlias} &mdash; CONFIDENTIAL LEGAL DOCUMENT &mdash; Generated ${formatted}<br>
  This document is prepared in anticipation of litigation and protected by attorney-client privilege and work-product doctrine.
</div>

<div class="confidential">CONFIDENTIAL — ATTORNEY-CLIENT PRIVILEGE — DO NOT DISTRIBUTE</div>

</body>
</html>`;
}
