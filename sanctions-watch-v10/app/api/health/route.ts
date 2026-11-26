import { NextResponse } from "next/server";
import { SANCTIONS_SOURCES } from "@/lib/fallback-data";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    sourcesCount: SANCTIONS_SOURCES.length,
    activeSources: SANCTIONS_SOURCES.filter(s => s.enabled).length
  });
}
