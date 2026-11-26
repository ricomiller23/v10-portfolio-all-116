import { NextRequest, NextResponse } from "next/server";
import { runIngestionCycle } from "@/lib/ingestion";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  try {
    const res = await runIngestionCycle();
    return NextResponse.json({ success: true, ...res });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err.message }, { status: 500 });
  }
}
