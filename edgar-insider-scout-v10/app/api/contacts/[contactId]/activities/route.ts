import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ contactId: string }> }
) {
  try {
    const { contactId } = await params;
    const body = await request.json();

    // Get the contact to find the issuer_id
    const contact = await db.contacts.findUnique({
      where: { id: contactId },
      select: { issuer_id: true }
    });

    if (!contact) {
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    }

    const data = await db.contact_activities.create({
      data: {
        ...body,
        contact_id: contactId,
        issuer_id: contact.issuer_id,
        activity_at: body.activity_at || new Date()
      }
    });

    return NextResponse.json({ data });
  } catch (error) {
    console.error("[ACTIVITY_POST]", error);
    return NextResponse.json({ error: "Failed to log activity" }, { status: 500 });
  }
}
