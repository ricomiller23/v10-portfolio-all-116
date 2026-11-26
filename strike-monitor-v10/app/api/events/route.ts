import { NextRequest, NextResponse } from "next/server";
import { getEvents } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const type = searchParams.get("type") || undefined;
  const actor = searchParams.get("actor") || undefined;
  const verification = searchParams.get("verification") || undefined;
  const search = searchParams.get("search") || undefined;
  const since = searchParams.get("since") || undefined;
  const limit = searchParams.get("limit") ? parseInt(searchParams.get("limit")!, 10) : 50;

  const events = await getEvents({ type, actor, verification, search, since, limit });

  return NextResponse.json(
    {
      count: events.length,
      timestamp: new Date().toISOString(),
      items: events
    },
    {
      headers: {
        "Cache-Control": "public, s-maxage=60, stale-while-revalidate=600"
      }
    }
  );
}
