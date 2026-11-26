import { NextResponse } from "next/server";
import { getLiveEnergyMarket } from "@/lib/energy-prices";
import { getFacilities, getWaves } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const [energyData, facilities, waves] = await Promise.all([
    getLiveEnergyMarket(),
    getFacilities(),
    getWaves(1)
  ]);

  return NextResponse.json(
    {
      ...energyData,
      facilities,
      latestWave: waves[0] || null
    },
    {
      headers: {
        "Cache-Control": "no-store, no-cache, must-revalidate, max-age=0"
      }
    }
  );
}
