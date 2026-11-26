export type EventType =
  | "strike_wave"
  | "deep_strike"
  | "impact_event"
  | "front_line_action"
  | "interception_report"
  | "policy_or_moratorium"
  | "editorial"
  | "analysis";

export type TargetCountry = "ukraine" | "russia" | "occupied_ukraine" | "international";

export type Actor = "russia" | "ukraine" | "unknown" | "—";

export type Severity = "critical" | "high" | "medium" | "low" | "info";

export type TimePrecision = "exact" | "hour" | "night" | "day" | "unspecified";

export type GeoPrecision = "facility" | "settlement" | "oblast_centroid" | "axis" | "none";

export type ClaimParty =
  | "ukraine_official"
  | "russia_official"
  | "ukraine_media"
  | "russia_media"
  | "independent_media"
  | "analyst"
  | "osint"
  | "social"
  | "mixed";

export type VerificationState =
  | "confirmed"
  | "partially_confirmed"
  | "claimed_only"
  | "contested"
  | "refuted";

export type CredibilityTier = "tier_1" | "tier_2" | "tier_3";

export interface EventSourceRef {
  name: string;
  party: ClaimParty;
  primary?: boolean;
  url?: string;
  excerpt?: string;
}

export interface DisputeAccount {
  who: string;
  fig?: string;
  txt: string;
}

export interface DisputeInfo {
  ua: DisputeAccount;
  ru: DisputeAccount;
  notrecon: string;
}

export interface StrikeEvent {
  id: string;
  event_type: EventType;
  wave_id?: string | null;
  title: string;
  title_en?: string | null;
  gloss?: string | null;
  summary: string;
  country_target: TargetCountry;
  actor: Actor;
  severity: Severity;
  event_time: string;
  time_precision?: TimePrecision;
  oblast_slug?: string | null;
  region?: string | null;
  axis_slug?: string | null;
  settlement?: string | null;
  facility_name?: string | null;
  facility_operator?: string | null;
  facility_distance_km?: number | null;
  lat?: number | null;
  lon?: number | null;
  geo_precision?: GeoPrecision;
  weapons?: string[];
  launched_count?: number | null;
  intercepted_count?: number | null;
  impact_count?: number | null;
  casualties_killed?: number | null;
  casualties_injured?: number | null;
  infrastructure?: string[];
  source_count: number;
  claim_class: ClaimParty;
  verification: VerificationState;
  has_counterclaim?: boolean;
  bda_status?: string | null;
  is_seed?: boolean;
  is_live?: boolean;
  is_podcast?: boolean;
  first_seen_at?: string;
  last_updated_at?: string;
  published_at: string;
  meta_pairs?: [string, string][];
  sources: EventSourceRef[];
  claim?: {
    by: string;
    cls: string;
    note: string;
  };
  dispute?: DisputeInfo;
}

export interface StrikeWave {
  id: string;
  night_of: string;
  started_at: string;
  ended_at?: string | null;
  launched_total: number;
  intercepted_total: number;
  impact_total: number;
  weapons_breakdown: Record<string, number>;
  oblasts_affected: string[];
  targets_hit: string[];
  claimed_by_ua?: {
    launched: number;
    intercepted: number;
    source_url?: string;
    published_at?: string;
    text?: string;
  };
  claimed_by_ru?: {
    launched?: number;
    intercepted?: number;
    source_url?: string;
    published_at?: string;
    text?: string;
  };
  independent_note?: string;
  severity: Severity;
  verification: VerificationState;
  source_count: number;
}

export interface ClaimItem {
  id: string;
  event_id?: string | null;
  wave_id?: string | null;
  party: ClaimParty;
  statement: string;
  statement_en?: string;
  source_name: string;
  source_url: string;
  published_at: string;
  credibility_tier: CredibilityTier;
  verification: VerificationState;
  contested_metric?: string | null;
  counter_claim?: string | null;
  independent_assessment?: string | null;
  editor_note?: string | null;
}

export interface AxisItem {
  slug: string;
  name_en: string;
  name_local?: string;
  objective: string;
  assessed_controller: string;
  recent_activity: string;
  confirmed_changes: string;
  claimed_unconfirmed: string;
  tempo_current: number | null;
  tempo_prior: number | null;
  change_30d: string;
  last_updated_at: string;
}

export interface FacilityItem {
  id: string;
  name_en: string;
  name_local?: string;
  kind: "refinery" | "oil_terminal" | "plant" | "airbase" | "radar" | "depot" | "port" | "power";
  region: string;
  operator: string;
  capacity_units?: string | null;
  lat?: number;
  lon?: number;
  distance_km?: number | null;
  strike_count: number;
  first_strike_at: string;
  last_strike_at: string;
  status: string;
  damage_assessment?: string;
}

export interface MoratoriumState {
  status: "none" | "proposed" | "claimed_by_one_side" | "claimed_mutual" | "observed" | "broken";
  description: string;
  stated_by: string;
  stated_at: string;
  break_evidence?: string | null;
  last_checked_at: string;
}

export interface SourceRosterItem {
  id: string;
  name: string;
  kind: "rss" | "podcast" | "official" | "analyst" | "social" | "sensor";
  feed_url: string;
  credibility_tier: CredibilityTier;
  claim_party: ClaimParty;
  lang: string;
  cadence: string;
  ownership_note: string;
  bias_note: string;
  items_24h: number;
  items_archive: number;
  last_success: string;
  last_error?: string | null;
  uptime_pct: number;
  enabled: boolean;
}

export interface SystemFreshnessState {
  last_success_at: string;
  next_run_at: string;
  runs_today: number;
  last_error?: string | null;
  check_outcome?: string;
}
