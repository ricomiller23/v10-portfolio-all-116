import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ cik: string }> }
) {
  const { cik } = await params;
  const { notes } = await request.json();

  try {
    await db.insider.update({
      where: { cik },
      data: { notes },
    });
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: "Failed to update notes" }, { status: 500 });
  }
}
