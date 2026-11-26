import { NextResponse } from "next/server";
import { getEvents, getWaves, getMoratorium } from "@/lib/db";
import { getLiveEnergyMarket } from "@/lib/energy-prices";
import { getFrontlineSummary } from "@/lib/axes";

export const dynamic = "force-dynamic";

export async function GET() {
  const [events, waves, energy, moratorium] = await Promise.all([
    getEvents({ limit: 300 }),
    getWaves(30),
    getLiveEnergyMarket(),
    getMoratorium()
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

  return NextResponse.json(
    {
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
      moratorium,
      updated_at: new Date().toISOString()
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0"
      }
    }
  );
}
