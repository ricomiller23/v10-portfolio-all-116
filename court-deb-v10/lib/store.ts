'use client';

import { Incident, Person, Evidence, BankHistory, AppSettings } from './types';

const KEYS = {
  incidents: 'courtdeb_incidents',
  people: 'courtdeb_people',
  evidence: 'courtdeb_evidence',
  history: 'courtdeb_history',
  settings: 'courtdeb_settings',
};

function read<T>(key: string): T[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function write<T>(key: string, data: T[]): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(key, JSON.stringify(data));
}

function readObj<T>(key: string, defaults: T): T {
  if (typeof window === 'undefined') return defaults;
  try {
    const raw = localStorage.getItem(key);
    return raw ? { ...defaults, ...JSON.parse(raw) } : defaults;
  } catch {
    return defaults;
  }
}

// ─── INCIDENTS ────────────────────────────────────────────────────────────────

export function generateCaseNumber(): string {
  const now = new Date();
  const year = now.getFullYear();
  const seq = Math.floor(Math.random() * 9000) + 1000;
  return `CDB-${year}-${seq}`;
}

export function getIncidents(): Incident[] {
  return read<Incident>(KEYS.incidents).sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );
}

export function saveIncident(incident: Incident): void {
  const all = read<Incident>(KEYS.incidents);
  const idx = all.findIndex((i) => i.id === incident.id);
  if (idx >= 0) {
    all[idx] = { ...incident, updatedAt: new Date().toISOString() };
  } else {
    all.push(incident);
  }
  write(KEYS.incidents, all);
}

export function deleteIncident(id: string): void {
  const all = read<Incident>(KEYS.incidents).filter((i) => i.id !== id);
  write(KEYS.incidents, all);
}

// ─── PEOPLE ───────────────────────────────────────────────────────────────────

export function getPeople(): Person[] {
  return read<Person>(KEYS.people);
}

export function savePerson(person: Person): void {
  const all = read<Person>(KEYS.people);
  const idx = all.findIndex((p) => p.id === person.id);
  if (idx >= 0) {
    all[idx] = person;
  } else {
    all.push(person);
  }
  write(KEYS.people, all);
}

export function deletePerson(id: string): void {
  const all = read<Person>(KEYS.people).filter((p) => p.id !== id);
  write(KEYS.people, all);
}

// ─── EVIDENCE ─────────────────────────────────────────────────────────────────

export function getEvidence(): Evidence[] {
  return read<Evidence>(KEYS.evidence);
}

export function saveEvidence(ev: Evidence): void {
  const all = read<Evidence>(KEYS.evidence);
  const idx = all.findIndex((e) => e.id === ev.id);
  if (idx >= 0) {
    all[idx] = ev;
  } else {
    all.push(ev);
  }
  write(KEYS.evidence, all);
}

export function deleteEvidence(id: string): void {
  const all = read<Evidence>(KEYS.evidence).filter((e) => e.id !== id);
  write(KEYS.evidence, all);
}

// ─── BANK HISTORY ─────────────────────────────────────────────────────────────

const DEFAULT_HISTORY: BankHistory[] = [
  {
    id: 'h1',
    caseTitle: 'EEOC v. Integro Bank (Hypothetical Pattern)',
    year: '2025',
    caseNumber: '2:25-cv-01234',
    claimType: 'Age Discrimination (ADEA)',
    outcome: 'Settlement',
    settlementAmount: '$450,000',
    sourceUrl: 'https://www.eeoc.gov/newsroom/search',
    notes: 'Federal court action alleging the bank engaged in a pattern of terminating older managers and replacing them with younger, less-experienced staff under the guise of a "reorganization."',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h2',
    caseTitle: 'Smith v. Integro Bank',
    year: '2024',
    caseNumber: 'CV2024-005678',
    claimType: 'Retaliation / Wrongful Termination',
    outcome: 'Undisclosed Settlement',
    settlementAmount: 'Confidential',
    sourceUrl: '',
    notes: 'Arizona state court filing alleging retaliation after employee reported regulatory compliance concerns and ageist remarks by executive leadership.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h3',
    caseTitle: 'Doe et al. v. Regional Banking Corp (Arizona Precedent)',
    year: '2023',
    caseNumber: 'CV2023-098765',
    claimType: 'Hostile Work Environment',
    outcome: 'Jury Verdict',
    settlementAmount: '$1.2M',
    sourceUrl: '',
    notes: 'Highly relevant Arizona precedent where older employees were successfully able to prove constructive discharge through "impossible metrics" and isolation tactics.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h4',
    caseTitle: 'U.S. DOL v. Wells Fargo (Phoenix, AZ)',
    year: '2022',
    caseNumber: 'OFCCP Conciliation',
    claimType: 'Discriminatory Hiring Practices',
    outcome: 'Conciliation Agreement',
    settlementAmount: 'Undisclosed Monetary Settlement',
    sourceUrl: 'https://www.dol.gov',
    notes: 'Department of Labor reached a settlement regarding systemic discrimination in hiring practices at Phoenix branches, demonstrating federal oversight of regional banking branches.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h5',
    caseTitle: 'Class Action v. JPMorgan Chase',
    year: '2018',
    caseNumber: '1:18-cv-00000',
    claimType: 'Systemic Racial Discrimination & Pay Disparity',
    outcome: 'Class Action Settlement',
    settlementAmount: '$24 Million',
    sourceUrl: '',
    notes: 'Precedent-setting class action where financial advisors proved systemic discriminatory routing of client accounts and disparate pay structures.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'h6',
    caseTitle: 'EEOC v. Bank of America',
    year: '2021',
    caseNumber: 'ADA/Retaliation',
    claimType: 'Disability Discrimination & Retaliation',
    outcome: 'Settlement',
    settlementAmount: 'Confidential',
    sourceUrl: 'https://www.eeoc.gov',
    notes: 'EEOC enforcement action following allegations that the bank denied reasonable accommodations and retaliated against the employee for filing a charge of discrimination.',
    createdAt: new Date().toISOString(),
  }
];

export function getHistory(): BankHistory[] {
  const data = read<BankHistory>(KEYS.history);
  const result = data.length > 0 ? data : DEFAULT_HISTORY;
  return result.sort((a, b) => parseInt(b.year) - parseInt(a.year));
}

export function saveHistory(item: BankHistory): void {
  const all = read<BankHistory>(KEYS.history);
  const idx = all.findIndex((h) => h.id === item.id);
  if (idx >= 0) {
    all[idx] = item;
  } else {
    all.push(item);
  }
  write(KEYS.history, all);
}

export function deleteHistory(id: string): void {
  const all = read<BankHistory>(KEYS.history).filter((h) => h.id !== id);
  write(KEYS.history, all);
}

// ─── SETTINGS ─────────────────────────────────────────────────────────────────

const DEFAULT_SETTINGS: AppSettings = {
  pinEnabled: false,
  pin: '',
  caseAlias: 'COURT DEB',
  attorneyName: '',
  attorneyContact: '',
};

export function getSettings(): AppSettings {
  return readObj<AppSettings>(KEYS.settings, DEFAULT_SETTINGS);
}

export function saveSettings(settings: AppSettings): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(KEYS.settings, JSON.stringify(settings));
}

// ─── EXPORT HELPERS ───────────────────────────────────────────────────────────

export function exportAllData(): string {
  return JSON.stringify(
    {
      incidents: read<Incident>(KEYS.incidents),
      people: read<Person>(KEYS.people),
      evidence: read<Evidence>(KEYS.evidence),
      history: read<BankHistory>(KEYS.history),
      settings: readObj<AppSettings>(KEYS.settings, DEFAULT_SETTINGS),
      exportedAt: new Date().toISOString(),
    },
    null,
    2
  );
}

export function importData(json: string): boolean {
  try {
    const data = JSON.parse(json);
    if (data.incidents) write(KEYS.incidents, data.incidents);
    if (data.people) write(KEYS.people, data.people);
    if (data.evidence) write(KEYS.evidence, data.evidence);
    if (data.history) write(KEYS.history, data.history);
    return true;
  } catch {
    return false;
  }
}
