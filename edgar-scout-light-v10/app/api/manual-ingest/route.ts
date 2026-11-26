import { NextResponse } from "next/server";
import { runDailyPoll } from "@/lib/edgar/ingestion";

export async function GET(request: Request) {
  try {
    const result = await runDailyPoll();
    return NextResponse.json(result);
  } catch (error) {
    console.error("[MANUAL_INGEST]", error);
    return NextResponse.json({ error: "Failed to process" }, { status: 500 });
  }
}
