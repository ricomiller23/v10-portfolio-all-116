import { RawEvent } from "@/connectors/types";
import { StrikeEvent, EventType, Actor, TargetCountry, Severity, VerificationState } from "./types";
import { extractWeapons } from "./weapons";
import { resolveRegion } from "./regions";
import { FACILITIES_REGISTRY } from "./facilities";
import { determineVerification } from "./claims";

export function enrichRawEvent(raw: RawEvent): StrikeEvent {
  const text = `${raw.title} ${raw.summary}`.toLowerCase();

  // 1. Event Type
  let event_type: EventType = "impact_event";
  if (raw.kind === "podcast" || raw.source_name.toLowerCase().includes("podcast") || raw.source_name.toLowerCase().includes("warfronts")) {
    event_type = "analysis";
  } else if (text.includes("wave") || text.includes("overnight attack") || (text.includes("launched") && text.includes("downed"))) {
    event_type = "strike_wave";
  } else if (
    text.includes("refinery") ||
    text.includes("oil depot") ||
    text.includes("airbase") ||
    text.includes("deep strike") ||
    text.includes("radar") ||
    text.includes("plant") ||
    text.includes("terminal")
  ) {
    event_type = "deep_strike";
  } else if (text.includes("assault") || text.includes("frontline") || text.includes("advance") || text.includes("counter-attack") || text.includes("axis")) {
    event_type = "front_line_action";
  } else if (text.includes("intercepted") || text.includes("shot down") || text.includes("air defense")) {
    event_type = "interception_report";
  } else if (text.includes("moratorium") || text.includes("ceasefire") || text.includes("truce")) {
    event_type = "policy_or_moratorium";
  }

  // 2. Actor & Target Country
  let actor: Actor = "russia";
  let country_target: TargetCountry = "ukraine";

  if (raw.claim_party === "ukraine_official" || raw.claim_party === "ukraine_media") {
    if (text.includes("ukrainian drone") || text.includes("ukrainian forces struck") || text.includes("strikes refinery in russia") || text.includes("saky")) {
      actor = "ukraine";
      country_target = text.includes("crimea") ? "occupied_ukraine" : "russia";
    }
  } else if (raw.claim_party === "russia_official" || raw.claim_party === "russia_media") {
    if (text.includes("drone attack repelled") || text.includes("refinery on fire") || text.includes("drones shot down over")) {
      actor = "ukraine";
      country_target = "russia";
    }
  }

  if (event_type === "analysis") {
    actor = "—";
    country_target = "international";
  }

  // 3. Weapons
  const weapons = extractWeapons(text);

  // 4. Region & Facility
  const regionObj = resolveRegion(text);
  const oblast_slug = regionObj?.slug || null;
  const regionName = regionObj?.name_en || null;

  let facility_name: string | null = null;
  let facility_operator: string | null = null;
  let facility_distance_km: number | null = null;

  for (const fac of FACILITIES_REGISTRY) {
    if (text.includes(fac.name_en.toLowerCase()) || text.includes(fac.kind)) {
      facility_name = fac.name_en;
      facility_operator = fac.operator;
      facility_distance_km = fac.distance_km || null;
      break;
    }
  }

  // 5. Counts (regex extraction)
  let launched_count: number | null = null;
  let intercepted_count: number | null = null;

  const launchMatch = text.match(/launched\s+(\d+)|(\d+)\s+(?:drones|missiles|uavs)\s+launched/);
  if (launchMatch) {
    launched_count = parseInt(launchMatch[1] || launchMatch[2], 10);
  }

  const downMatch = text.match(/(?:downed|intercepted|shot down)\s+(\d+)|(\d+)\s+downed/);
  if (downMatch) {
    intercepted_count = parseInt(downMatch[1] || downMatch[2], 10);
  }

  // 6. Casualties
  let casualties_killed: number | null = null;
  let casualties_injured: number | null = null;
  const killMatch = text.match(/(\d+)\s+(?:killed|dead|fatalities)/);
  if (killMatch) casualties_killed = parseInt(killMatch[1], 10);
  const injMatch = text.match(/(\d+)\s+(?:injured|wounded)/);
  if (injMatch) casualties_injured = parseInt(injMatch[1], 10);

  // 7. Severity
  let severity: Severity = "medium";
  if ((launched_count && launched_count >= 100) || (casualties_killed && casualties_killed >= 5) || text.includes("bomber") || text.includes("refinery struck")) {
    severity = "critical";
  } else if ((launched_count && launched_count >= 30) || casualties_killed || text.includes("power outage") || text.includes("port utilities")) {
    severity = "high";
  } else if (event_type === "policy_or_moratorium" || event_type === "analysis") {
    severity = event_type === "analysis" ? "medium" : "info";
  }

  // 8. Verification
  const isWire = raw.claim_party === "independent_media";
  const verification: VerificationState = determineVerification(
    [raw.claim_party],
    isWire,
    false,
    false
  );

  const id = `ev-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;

  return {
    id,
    event_type,
    title: raw.title,
    title_en: raw.title,
    summary: raw.summary.slice(0, 450),
    country_target,
    actor,
    severity,
    event_time: raw.published_at,
    time_precision: "hour",
    oblast_slug,
    region: regionName,
    facility_name,
    facility_operator,
    facility_distance_km,
    weapons: weapons.length ? weapons : undefined,
    launched_count,
    intercepted_count,
    casualties_killed,
    casualties_injured,
    source_count: 1,
    claim_class: raw.claim_party,
    verification,
    is_live: true,
    is_podcast: event_type === "analysis",
    published_at: raw.published_at,
    sources: [
      {
        name: raw.source_name,
        party: raw.claim_party,
        primary: true,
        url: raw.source_url
      }
    ]
  };
}
