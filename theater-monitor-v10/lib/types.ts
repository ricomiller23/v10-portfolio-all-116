export type SeverityLevel = 'CRITICAL' | 'HIGH' | 'ELEVATED' | 'MONITORED';
export type CombatStatus = 'ACTIVE_COMBAT' | 'ATTRITION_WARFARE' | 'HYBRID_STANDOFF' | 'UNGOVERNED_VIOLENCE';

export interface CasualtyClaim {
  id: string;
  source: string;
  category: 'MILITARY' | 'CIVILIAN' | 'COMBINED';
  figureText: string;
  minEstimate?: number;
  maxEstimate?: number;
  asOfDate: string;
  methodologyNote: string;
  sourceUrl: string;
}

export interface Incident {
  id: string;
  date: string;
  location: string;
  headline: string;
  description: string;
  source: string;
  fatalitiesReported?: string;
}

export interface Theater {
  slug: string;
  name: string;
  region: string;
  severity: SeverityLevel;
  status: CombatStatus;
  cfrRiskRating: string;
  civilianDisplaced: string;
  combatIntensity: 'PEAK' | 'HIGH' | 'SUSTAINED' | 'INTERMITTENT';
  humanitarianAccess: 'BLOCKED' | 'SEVERELY_RESTRICTED' | 'CONSTRAINED';
  ceasefireStatus: string;
  primaryActors: string[];
  lastIncidentDate: string;
  summary: string;
  casualtyClaims: CasualtyClaim[];
  recentIncidents: Incident[];
  keyGeographicNodes: string[];
}
