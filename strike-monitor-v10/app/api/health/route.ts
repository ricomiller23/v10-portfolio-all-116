import { NextResponse } from "next/server";
import { getSystemState } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const state = await getSystemState();
  const now = new Date();

  return NextResponse.json({
    status: "ok",
    server_time_utc: now.toISOString(),
    server_time_kyiv: now.toLocaleTimeString("en-GB", { timeZone: "Europe/Kyiv" }),
    ...state
  });
}
