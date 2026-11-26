import { NextResponse } from "next/server";
import { FALLBACK_FIRES, GLOBAL_COUNTERS } from "@/lib/fallback-data";

export async function GET() {
  return NextResponse.json({
    counters: GLOBAL_COUNTERS,
    fires: FALLBACK_FIRES,
  });
}
