import { NextResponse } from "next/server";
import { SOURCES_ROSTER } from "@/lib/fallback-data";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    activeTierASources: SOURCES_ROSTER.filter(s => s.tier === "A" && s.enabled).length,
    disabledSourcesCount: SOURCES_ROSTER.filter(s => !s.enabled).length,
    sources: SOURCES_ROSTER.map(s => ({
      id: s.id,
      name: s.name,
      status: s.lastStatus,
      items: s.itemsIngested
    }))
  });
}
