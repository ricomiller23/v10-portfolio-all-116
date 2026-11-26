/**
 * Ballot Watch v2 — Type definitions
 * 
 * Coverage tiers:
 *   Tier 1: U.S. Senate (35 seats)
 *   Tier 2: Governors (36 seats)
 *   Tier 3: U.S. House (435 districts, post-redistricting)
 *   Tier 4: Statewide offices (AG, SoS, Treasurer, etc.)
 *   Tier 5: Major Mayors (top 50 cities by pop)
 *   Tier 6: Local races (county, municipal, special district)
 */

export type Party = 'DEM' | 'REP' | 'IND' | 'LIB' | 'GRN' | 'NP' | 'WFP' | 'CON' | 'OTH';
export type CandidateStatus = 'Incumbent' | 'Challenger' | 'Open Seat' | 'Primary Winner' | 'Write-In' | 'Declared';
export type RatingValue = 'safe_d' | 'likely_d' | 'lean_d' | 'toss_up' | 'lean_r' | 'likely_r' | 'safe_r';
export type TierLevel = 1 | 2 | 3 | 4 | 5 | 6;
export type DataConfidence = 'verified' | 'provisional' | 'placeholder';

export interface SourceCitation {
  label: string;
  url: string;
  accessDate: string;
}

export interface Candidate {
  name: string;
  party: Party;
  status: CandidateStatus;
  incumbent: boolean;
  priorOffice?: string;
  age?: number;
  hometown?: string;
  website?: string;
  source?: SourceCitation;
}

export interface RatingSnapshot {
  rater: 'cook' | 'sabato' | 'inside_elections';
  value: RatingValue;
  verbatimLabel: string;
  asOfDate: string;
  sourceUrl: string;
}

export interface RaceEntry {
  raceId: string;
  tier: TierLevel;
  level: 'federal' | 'state' | 'county' | 'municipal' | 'special_district' | 'judicial';
  office: string;
  state: string;
  stateAbbr: string;
  district?: string;
  county?: string;
  municipality?: string;
  electionDate: string;
  isSpecialElection: boolean;
  isPartisan: boolean;
  seatClass?: string;
  candidates: Candidate[];
  ratings: RatingSnapshot[];
  confidence: DataConfidence;
  notes?: string;
  lastVerified: string;
  sources: SourceCitation[];
}

export interface CoverageTier {
  tier: TierLevel;
  label: string;
  totalContests: number | null;
  verifiedContests: number;
  status: 'shipped' | 'in_progress' | 'planned';
  notes: string;
  authoritativeSource: string;
  authoritativeUrl: string;
}

export interface CoverageReport {
  tiers: CoverageTier[];
  generatedAt: string;
  disclaimer: string;
}
