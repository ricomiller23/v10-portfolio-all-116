import { NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function GET() {
  const factsMap = dealroomStore.getFacts();
  return NextResponse.json({ facts: Object.values(factsMap) });
}
