export type IncidentType =
  | 'age_discrimination'
  | 'hostile_environment'
  | 'retaliation'
  | 'unequal_treatment'
  | 'verbal_abuse'
  | 'written_abuse'
  | 'exclusion'
  | 'demotion_threat'
  | 'pip_pressure'
  | 'favoritism'
  | 'wrongful_discipline'
  | 'other';

export type Severity = 1 | 2 | 3 | 4 | 5;

export interface Incident {
  id: string;
  caseNumber: string;
  date: string; // ISO string
  time: string;
  location: string;
  type: IncidentType;
  title: string;
  narrative: string;
  witnesses: string[];
  personsInvolved: string[];
  evidenceDescription: string;
  severity: Severity;
  emotionalImpact: string;
  followUpRequired: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Person {
  id: string;
  name: string;
  role: string;
  department: string;
  notes: string;
  behaviorPatterns: string;
  statementsRecorded: string;
  createdAt: string;
}

export type EvidenceStatus = 'in_hand' | 'need_to_obtain' | 'submitted_to_attorney';
export type EvidenceType =
  | 'email'
  | 'text_message'
  | 'voicemail'
  | 'document'
  | 'recording'
  | 'photo'
  | 'witness_statement'
  | 'performance_review'
  | 'policy_document'
  | 'other';

export interface Evidence {
  id: string;
  title: string;
  type: EvidenceType;
  date: string;
  description: string;
  significance: string;
  status: EvidenceStatus;
  linkedIncidents: string[];
  fileData?: string; // Base64 encoded string from IndexedDB
  fileName?: string;
  createdAt: string;
}

export interface BankHistory {
  id: string;
  caseTitle: string;
  year: string;
  caseNumber: string;
  claimType: string;
  outcome: string;
  settlementAmount: string;
  sourceUrl: string;
  notes: string;
  createdAt: string;
}

export interface AppSettings {
  pinEnabled: boolean;
  pin: string;
  caseAlias: string;
  attorneyName: string;
  attorneyContact: string;
}
