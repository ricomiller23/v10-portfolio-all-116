import { NextResponse } from "next/server";
import { getAxes } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const axes = await getAxes();
  return NextResponse.json({ count: axes.length, axes });
}
