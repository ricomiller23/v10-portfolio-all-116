import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function POST(req: NextRequest) {
  const url = new URL(req.url);
  const sendId = url.searchParams.get("sendId");
  if (!sendId) return NextResponse.json({ error: "Missing sendId" }, { status: 400 });

  const ok = dealroomStore.revokeSend(sendId);
  return NextResponse.json({ success: ok });
}
