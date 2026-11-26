import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { key, value, reason } = body;
    if (!key) return NextResponse.json({ error: "Missing fact key" }, { status: 400 });

    const updated = dealroomStore.updateFact(key, value, reason || "API admin edit", "admin");
    return NextResponse.json({ success: true, fact: updated });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
