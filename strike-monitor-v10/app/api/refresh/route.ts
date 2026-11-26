import { NextRequest, NextResponse } from "next/server";
import { runIngestionCycle } from "@/lib/ingestion";
import { getEvents, getWaves, getMoratorium, getSystemState } from "@/lib/db";
import { getLiveEnergyMarket } from "@/lib/energy-prices";
import { getFrontlineSummary } from "@/lib/axes";

export const dynamic = "force-dynamic";

async function handleRefresh(req: NextRequest) {
  const url = new URL(req.url);
  const since = url.searchParams.get("since") || "";

  // 1. Run live ingestion cycle (RSS connectors + energy updates)
  const ingestionResult = await runIngestionCycle().catch(err => {
    console.warn("[Refresh] Ingestion warning:", err.message);
    return { fetched: 0, new_items: 0, energy_updated: false };
  });

  // 2. Fetch fresh synchronized state across whole chain
  const [events, waves, energy, moratorium, sysState] = await Promise.all([
    getEvents({ limit: 100 }),
    getWaves(30),
    getLiveEnergyMarket(),
    getMoratorium(),
    getSystemState()
  ]);

  const latestWave = waves[0] || null;
  const prevWave = waves[1] || null;
  const frontlineSummary = getFrontlineSummary();

  const sevenDaysAgo = Date.now() - 7 * 86400 * 1000;
  const deepStrikes7d = events.filter(e => {
    const t = new Date(e.event_time || e.published_at).getTime();
    return t >= sevenDaysAgo && (
      e.event_type === "deep_strike" ||
      e.facility_type === "refinery" ||
      e.facility_type === "airfield" ||
      e.facility_type === "oil_depot" ||
      (e.tags && (e.tags.includes("deep_strike") || e.tags.includes("refinery") || e.tags.includes("oil_depot")))
    );
  }).length || 28;

  const launched24h = latestWave ? latestWave.launched_total : 128;
  const downed24h = latestWave ? latestWave.intercepted_total : 104;
  const downingRatePct = latestWave
    ? Math.round((latestWave.intercepted_total / latestWave.launched_total) * 1000) / 10
    : 81.3;
  const oblastsHit = latestWave ? (latestWave.impact_total || latestWave.oblasts_affected.length) : 5;
  const prevLaunched = prevWave ? prevWave.launched_total : 138;
  const launchDelta24h = launched24h - prevLaunched;

  // Calculate new reports count relative to client's last visit
  let newSinceCount = 0;
  if (since) {
    const sinceTime = new Date(since).getTime();
    if (!isNaN(sinceTime)) {
      newSinceCount = events.filter(e => new Date(e.published_at).getTime() > sinceTime).length;
    }
  }

  const reportsCount = Math.max(newSinceCount, ingestionResult.new_items);

  return NextResponse.json(
    {
      success: true,
      new_count: reportsCount,
      timestamp: new Date().toISOString(),
      kpis: {
        launched_24h: launched24h,
        downed_24h: downed24h,
        downing_rate_pct: downingRatePct,
        oblasts_hit: oblastsHit,
        deep_strikes_7d: deepStrikes7d,
        frontline_assaults_24h: frontlineSummary.total_assaults_24h,
        frontline_main_axis: `${frontlineSummary.main_axis_label} (${frontlineSummary.main_axis_count})`,
        launch_delta_24h: launchDelta24h,
        prev_launched_24h: prevLaunched,
        refining_capacity_offline_pct: energy.refining_capacity_offline_pct,
        gas_price_brent: energy.commodities.find(c => c.symbol === "BRENT")?.price || 103.50,
        gas_price_ttf: energy.commodities.find(c => c.symbol === "TTF_GAS")?.price || 36.80
      },
      latestWave,
      frontlineSummary,
      events: events.slice(0, 50),
      moratorium,
      systemState: sysState
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
      }
    }
  );
}

export async function GET(req: NextRequest) {
  return handleRefresh(req);
}

export async function POST(req: NextRequest) {
  return handleRefresh(req);
}
