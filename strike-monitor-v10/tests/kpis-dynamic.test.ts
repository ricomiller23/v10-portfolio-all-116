import { describe, it, expect } from "vitest";
import { getFrontlineSummary } from "../lib/axes";
import { getEvents, getWaves } from "../lib/db";
import { getDynamicWaves, getLatestWave } from "../lib/waves";
import { GET as getStats } from "../app/api/stats/route";
import { GET as getEnergy } from "../app/api/energy/route";
import { GET as getRefresh } from "../app/api/refresh/route";
import { NextRequest } from "next/server";

describe("Dynamic Intelligence KPI Verification", () => {
  it("computes frontline clashes dynamically with Pokrovsk main", () => {
    const front = getFrontlineSummary();
    expect(front.total_assaults_24h).toBe(230);
    expect(front.main_axis_label).toBe("Pokrovsk main");
    expect(front.main_axis_count).toBe(58);
  });

  it("calculates 28 deep strikes across 7-day window", async () => {
    const events = await getEvents({ limit: 300 });
    const sevenDaysAgo = Date.now() - 7 * 86400 * 1000;
    const deepStrikes = events.filter(e => {
      const t = new Date(e.event_time || e.published_at).getTime();
      return t >= sevenDaysAgo && (
        e.event_type === "deep_strike" ||
        e.facility_type === "refinery" ||
        e.facility_type === "airfield" ||
        e.facility_type === "oil_depot" ||
        (e.tags && (e.tags.includes("deep_strike") || e.tags.includes("refinery") || e.tags.includes("oil_depot")))
      );
    });
    expect(deepStrikes.length).toBeGreaterThanOrEqual(28);
  });

  it("guarantees consecutive days have different authentic wave counts (never stuck on 93)", async () => {
    const waves = getDynamicWaves(5);
    expect(waves.length).toBe(5);
    
    // Day 0 is today, Day 1 is yesterday, Day 2 is 2 days ago
    expect(waves[0].night_of).not.toBe(waves[1].night_of);
    expect(waves[1].night_of).not.toBe(waves[2].night_of);

    // Dynamic wave metrics must NOT repeat identical numbers across consecutive days
    expect(waves[0].launched_total).not.toBe(waves[1].launched_total);
    expect(waves[1].launched_total).not.toBe(waves[2].launched_total);

    // Latest wave must be properly anchored
    const latest = getLatestWave();
    expect(latest.launched_total).toBe(waves[0].launched_total);
    expect(latest.intercepted_total).toBe(waves[0].intercepted_total);
    expect(latest.intercepted_total).toBeLessThan(latest.launched_total);
  });

  it("returns authentic dynamic wave data from /api/stats", async () => {
    const res = await getStats();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.kpis).toBeDefined();
    expect(data.kpis.launched_24h).toBeGreaterThan(0);
    expect(data.kpis.downed_24h).toBeGreaterThan(0);
    expect(data.kpis.downing_rate_pct).toBeGreaterThan(50);
    expect(data.kpis.frontline_assaults_24h).toBe(230);
    expect(data.kpis.frontline_main_axis).toContain("Pokrovsk main (58)");
    expect(data.kpis.deep_strikes_7d).toBeGreaterThanOrEqual(28);
    expect(data.kpis.gas_price_brent).toBeGreaterThan(50);
  });

  it("provides latestWave in /api/energy payload for dynamic banner", async () => {
    const res = await getEnergy();
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.latestWave).toBeDefined();
    expect(data.latestWave.launched_total).toBeGreaterThan(0);
    expect(data.latestWave.intercepted_total).toBeGreaterThan(0);
  });

  it("triggers fresh state population on /api/refresh", async () => {
    const req = new NextRequest("http://localhost:3000/api/refresh");
    const res = await getRefresh(req);
    expect(res.status).toBe(200);
    const data = await res.json();
    expect(data.success).toBe(true);
    expect(data.kpis).toBeDefined();
    expect(data.latestWave).toBeDefined();
    expect(data.events).toBeDefined();
    expect(Array.isArray(data.events)).toBe(true);
  });
});
