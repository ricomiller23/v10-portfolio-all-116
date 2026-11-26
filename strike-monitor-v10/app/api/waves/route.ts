import { NextResponse } from "next/server";
import { getWaves } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const waves = await getWaves(30);
  return NextResponse.json({ count: waves.length, items: waves });
}
