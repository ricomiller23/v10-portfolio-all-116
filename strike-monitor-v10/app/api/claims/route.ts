import { NextResponse } from "next/server";
import { getClaims } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const claims = await getClaims();
  return NextResponse.json({ count: claims.length, claims });
}
