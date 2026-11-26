import { NextResponse } from "next/server";
import { FIRELINE_SOURCES } from "@/lib/fallback-data";

export async function GET() {
  return NextResponse.json({
    status: "healthy",
    sourcesCount: FIRELINE_SOURCES.length,
    activeSources: FIRELINE_SOURCES.filter(s => s.enabled).length,
  });
}
