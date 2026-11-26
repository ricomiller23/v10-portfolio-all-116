import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { code, changeNote, user } = body;
    if (!code || !changeNote) {
      return NextResponse.json({ error: "Missing document code or change note" }, { status: 400 });
    }

    const doc = dealroomStore.uploadDocumentVersion(code, changeNote, user || "Admin");
    return NextResponse.json({ success: true, document: doc });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
