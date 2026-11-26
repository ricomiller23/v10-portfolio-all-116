import { NextResponse } from "next/server";
import { FALLBACK_OUTBREAK_EVENTS } from "@/lib/fallback-data";

export async function GET() {
  return NextResponse.json({
    events: FALLBACK_OUTBREAK_EVENTS,
    asOf: new Date().toISOString(),
  });
}
