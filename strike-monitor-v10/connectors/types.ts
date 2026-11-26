import { ClaimParty, CredibilityTier } from "@/lib/types";

export interface RawEvent {
  title: string;
  summary: string;
  source_name: string;
  source_url: string;
  published_at: string;
  credibility_tier: CredibilityTier;
  claim_party: ClaimParty;
  kind?: "rss" | "podcast" | "official" | "analyst" | "social";
  snippet?: string;
  extracted_x_urls?: string[];
  actor_hint?: "russia" | "ukraine";
  country_target_hint?: string;
  oblast_hint?: string;
  weapons_hint?: string[];
  event_type_hint?: string;
}

export interface Connector {
  id: string;
  name: string;
  type: "rss" | "api" | "telegram" | "official" | "analyst";
  enabled: boolean;
  fetchEvents(): Promise<RawEvent[]>;
}
