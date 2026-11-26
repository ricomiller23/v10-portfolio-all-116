import { describe, it, expect } from "vitest";
import { getLiveEnergyMarket } from "../lib/energy-prices";

describe("Live Gas & Energy Commodity Pricing Engine (§2, User Requirement)", () => {
  it("pulls live energy snapshot on request with all key commodities", async () => {
    const market = await getLiveEnergyMarket();

    expect(market).toBeDefined();
    expect(market.commodities.length).toBeGreaterThanOrEqual(4);
    
    // Validate required commodity benchmarks
    const symbols = market.commodities.map(c => c.symbol);
    expect(symbols).toContain("BRENT");
    expect(symbols).toContain("TTF_GAS");
    expect(symbols).toContain("URALS");
    expect(symbols).toContain("AI95_SPIMEX");

    // Check pricing structure
    const brent = market.commodities.find(c => c.symbol === "BRENT");
    expect(brent?.price).toBeGreaterThan(50);
    expect(brent?.unit).toBe("$/bbl");

    const ttf = market.commodities.find(c => c.symbol === "TTF_GAS");
    expect(ttf?.price).toBeGreaterThan(20);
    expect(ttf?.unit).toBe("€/MWh");
  });

  it("updates timestamps and delivers fresh news headlines on every refresh", async () => {
    const market = await getLiveEnergyMarket();
    expect(market.updated_at).toBeDefined();
    expect(market.headlines.length).toBeGreaterThan(0);
    expect(market.headlines[0].title).toBeDefined();
    expect(market.headlines[0].impact).toBeDefined();
    expect(market.refining_capacity_offline_pct).toBeGreaterThan(0);
  });
});
