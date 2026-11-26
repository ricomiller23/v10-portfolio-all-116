// app/api/3a10-filings/refresh/route.ts

import { NextResponse } from "next/server";
import { runDailyPoll } from "@/lib/edgar/ingestion";

export const maxDuration = 300; // 5 minutes max
export const dynamic = "force-dynamic";

export async function POST() {
  try {
    console.log("[3a10-refresh] Manual refresh triggered");
    const result = await runDailyPoll();
    return NextResponse.json({
      success: true,
      message: "Scrape refresh complete",
      result
    });
  } catch (error: any) {
    console.error("[3A10_REFRESH]", error);
    return NextResponse.json({ error: "Failed to run refresh scrape", details: error.message || String(error) }, { status: 500 });
  }
}
