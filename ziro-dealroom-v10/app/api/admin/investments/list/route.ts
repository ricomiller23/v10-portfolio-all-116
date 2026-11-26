import { NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function GET() {
  const investments = dealroomStore.getInvestments();
  return NextResponse.json({ investments });
}
