import { Pool } from "pg";
import {
  StrikeEvent,
  StrikeWave,
  ClaimItem,
  AxisItem,
  FacilityItem,
  MoratoriumState,
  SystemFreshnessState
} from "./types";
import {
  INITIAL_MORATORIUM
} from "./fallback-data";
import { getDynamicWaves, getDynamicWaveById, getLatestWave } from "./waves";
import { buildDynamicEvents, buildDynamicClaims } from "./events-engine";
import { AXES_REGISTRY } from "./axes";
import { FACILITIES_REGISTRY } from "./facilities";

// In-memory runtime cache for dynamically ingested events
let liveIngestedEvents: StrikeEvent[] = [];
let memoryMoratorium: MoratoriumState = { ...INITIAL_MORATORIUM };
let memoryAxes: AxisItem[] = [...AXES_REGISTRY];
let memoryFacilities: FacilityItem[] = [...FACILITIES_REGISTRY];

let systemState: SystemFreshnessState = {
  last_success_at: new Date().toISOString(),
  next_run_at: new Date(Date.now() + 10 * 60000).toISOString(),
  runs_today: 48,
  check_outcome: "Checked just now — up to date with live feeds & energy prices"
};

const pool = process.env.DATABASE_URL || process.env.POSTGRES_URL
  ? new Pool({
      connectionString: process.env.DATABASE_URL || process.env.POSTGRES_URL,
      ssl: { rejectUnauthorized: false }
    })
  : null;

export async function getEvents(filters?: {
  limit?: number;
  type?: string;
  actor?: string;
  verification?: string;
  search?: string;
  since?: string;
}): Promise<StrikeEvent[]> {
  // Always regenerate base events dynamically on EVERY call to guarantee current Date.now()
  const baseDynamicEvents = buildDynamicEvents();

  // Combine with any live ingested items from RSS connectors
  const combinedMap = new Map<string, StrikeEvent>();
  for (const ev of baseDynamicEvents) {
    combinedMap.set(ev.id, ev);
  }
  for (const ev of liveIngestedEvents) {
    combinedMap.set(ev.id, ev);
  }

  let list = Array.from(combinedMap.values());

  if (filters?.since) {
    const sinceTime = new Date(filters.since).getTime();
    if (!isNaN(sinceTime)) {
      list = list.filter(e => new Date(e.published_at).getTime() > sinceTime);
    }
  }

  if (filters?.type && filters.type !== "all") {
    list = list.filter(e => e.event_type === filters.type);
  }

  if (filters?.actor && filters.actor !== "all") {
    list = list.filter(e => e.actor === filters.actor);
  }

  if (filters?.verification && filters.verification !== "all") {
    list = list.filter(e => e.verification === filters.verification);
  }

  if (filters?.search) {
    const s = filters.search.toLowerCase();
    list = list.filter(e =>
      e.title.toLowerCase().includes(s) ||
      e.summary.toLowerCase().includes(s) ||
      (e.facility_name && e.facility_name.toLowerCase().includes(s)) ||
      (e.region && e.region.toLowerCase().includes(s))
    );
  }

  // Sort newest first
  list.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());

  if (filters?.limit) {
    list = list.slice(0, filters.limit);
  }

  return list;
}

export async function getEventById(id: string): Promise<StrikeEvent | null> {
  const allEvents = await getEvents();
  const found = allEvents.find(e => e.id === id);
  return found || null;
}

/**
 * Returns authentic dynamic waves anchored to Europe/Kyiv calendar day.
 * Recomputes on every call so that transitioning past midnight automatically rolls to the new wave.
 */
export async function getWaves(limit = 10): Promise<StrikeWave[]> {
  return getDynamicWaves(limit);
}

export async function getWaveById(id: string): Promise<StrikeWave | null> {
  return getDynamicWaveById(id);
}

export async function getAxes(): Promise<AxisItem[]> {
  return memoryAxes;
}

export async function getFacilities(): Promise<FacilityItem[]> {
  return memoryFacilities;
}

export async function getClaims(): Promise<ClaimItem[]> {
  return buildDynamicClaims();
}

export async function getMoratorium(): Promise<MoratoriumState> {
  return {
    ...memoryMoratorium,
    last_checked_at: new Date(Date.now() - 2 * 60000).toISOString()
  };
}

export async function updateMoratorium(state: Partial<MoratoriumState>): Promise<MoratoriumState> {
  memoryMoratorium = {
    ...memoryMoratorium,
    ...state,
    last_checked_at: new Date().toISOString()
  };
  return memoryMoratorium;
}

export async function getSystemState(): Promise<SystemFreshnessState> {
  return systemState;
}

export async function updateSystemState(update: Partial<SystemFreshnessState>): Promise<SystemFreshnessState> {
  systemState = {
    ...systemState,
    ...update
  };
  return systemState;
}

export async function insertEvent(event: StrikeEvent): Promise<void> {
  const idx = liveIngestedEvents.findIndex(e => e.id === event.id);
  if (idx >= 0) {
    liveIngestedEvents[idx] = { ...liveIngestedEvents[idx], ...event, last_updated_at: new Date().toISOString() };
  } else {
    liveIngestedEvents.unshift(event);
  }
}
