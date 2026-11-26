import { db } from "@/lib/db";
import { NextResponse } from "next/server";

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ cik: string }> }
) {
  const { cik } = await params;
  const body = await request.json();

  // Define allowed fields to prevent accidental overwrites of sensitive fields
  const allowedFields = ["phone", "email", "address1", "address2", "city", "state", "zip", "country", "notes"];
  const updateData: unknown = {};

  for (const field of allowedFields) {
    if (field in body) {
      updateData[field] = body[field];
    }
  }

  if (Object.keys(updateData).length === 0) {
    return NextResponse.json({ error: "No valid fields provided for update" }, { status: 400 });
  }

  try {
    const updatedInsider = await db.insider.update({
      where: { cik },
      data: updateData,
    });
    return NextResponse.json({ success: true, data: updatedInsider });
  } catch (error) {
    console.error("Failed to update insider:", error);
    return NextResponse.json({ error: "Failed to update contact information" }, { status: 500 });
  }
}
