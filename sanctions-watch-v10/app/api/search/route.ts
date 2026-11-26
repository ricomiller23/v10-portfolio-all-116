import { NextResponse } from "next/server";
import { FALLBACK_ENTITIES, FALLBACK_CHANGES } from "@/lib/fallback-data";

export async function GET() {
  return NextResponse.json({
    entities: FALLBACK_ENTITIES,
    changes: FALLBACK_CHANGES,
    asOf: new Date().toISOString()
  });
}
