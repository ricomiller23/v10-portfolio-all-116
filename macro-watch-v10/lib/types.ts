export type ObservationFrequency = 'daily' | 'monthly' | 'quarterly' | 'annual';
export type SurpriseDirection = 'above' | 'in_line' | 'below';
export type SeverityLevel = 'critical' | 'high' | 'medium' | 'info';

export interface CitationItem {
  source_name: string;
  url: string;
  published_at?: string;
}

export interface Observation {
  id: string;
  indicator_slug: string;
  indicator_name?: string;
  country_iso: string;
  period_start: string;
  period_end: string;
  period_label: string;
  frequency: ObservationFrequency;
  value: number | null;
  unit: string;
  seasonal_adj: boolean;
  vintage: string; // YYYY-MM-DD
  revision_of: string | null;
  is_preliminary: boolean;
  is_forecast: boolean;
  release_time: string; // ISO
  source_id: string;
  source_name?: string;
  source_url: string;
  consensus: number | null;
  consensus_source: string | null;
  prior: number | null;
  surprise: number | null;
  surprise_direction: SurpriseDirection | null;
  notes?: string;
  is_seed?: boolean;
  is_contested?: boolean;
  citations?: Array<string | CitationItem>;
}

export interface PolicyEvent {
  id: string;
  bank_code: 'FED' | 'ECB' | 'BOJ' | 'BOE' | 'PBOC' | 'RBA' | 'BOC' | 'SNB' | 'RBI';
  bank_name?: string;
  country_iso?: string;
  decision_date: string;
  action: 'hike' | 'cut' | 'hold';
  change_bp: number;
  rate_name: string;
  rate_value: number;
  vote: string;
  statement_url: string;
  guidance_summary: string;
  guidance_diff?: { prior: string; current: string };
  projections?: Record<string, any>;
  source_url?: string;
}

export interface ForecastRecord {
  id: string;
  institution: 'IMF' | 'OECD' | 'WORLD_BANK' | 'FED_SEP' | 'CONSENSUS';
  indicator_slug: string;
  indicator_name?: string;
  country_iso: string;
  period_label: string;
  value: number;
  prior_value: number | null;
  change_reason?: string;
  source_url: string;
  published_at?: string;
}

export interface CalendarEvent {
  id: string;
  indicator_slug: string;
  indicator_name?: string;
  country_iso: string;
  scheduled_at: string; // ISO
  importance: 'high' | 'medium' | 'low';
  source_url: string;
  consensus: number | null;
  prior: number | null;
  actual_observation_id?: string | null;
  status: 'upcoming' | 'released' | 'delayed' | 'cancelled';
}

export interface RegionScore {
  country_iso: string;
  region_name: string;
  composite_score: number; // -2.0 to +2.0
  policy_stance: number;
  inflation_momentum: number;
  growth_momentum: number;
  labour_conditions: number;
  financial_conditions: number;
  policy_rate: number;
  core_cpi_yoy: number;
  real_policy_rate: number; // policy_rate - core_cpi_yoy
  gdp_growth_yoy: number;
  trend_arrows: string[]; // ['▲', '▲', '▼']
  last_updated: string;
}

export interface SourceDefinition {
  id: string;
  name: string;
  url: string;
  type: 'api' | 'rss' | 'html_table' | 'pdf_report' | 'sdmx' | 'calendar';
  tier: 1 | 2 | 3;
  cadence: string;
  bias_note: string;
  enabled: boolean;
  last_success_at?: string;
  last_error?: string;
}
