import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { generateAiSummary, generateOutreachTemplates } from "@/lib/ai/intel-service";
import { isGenericEmail } from "@/lib/email-validator";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ contactId: string }> }
) {
  try {
    const { contactId } = await params;

    // Fetch contact detail with issuer info
    const contact = await db.contacts.findUnique({
      where: { id: contactId },
      include: {
        issuers: true
      }
    });

    if (!contact) {
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    }

    // Fetch activities
    const activities = await db.contact_activities.findMany({
      where: { contact_id: contactId },
      orderBy: { activity_at: 'desc' }
    });

    // 3. Fetch global outreach templates
    const templates = await db.outreach_templates.findMany({
      where: {
        OR: [
          { is_system: true },
          { created_by: contact.created_by }
        ]
      }
    });

    // 4. Find the latest filing for this issuer to get forensic intel
    let insiderIntel: unknown = null;
    if (contact.issuer_id) {
      const latestFiling = await db.filing.findFirst({
        where: {
          issuerId: contact.issuer_id
        },
        orderBy: {
          filedAt: 'desc'
        }
      });

      if (latestFiling) {
        insiderIntel = {
          latestFiling: latestFiling
        };
      }
    }

    // Serialize for JSON (handles BigInt and Dates)
    const serializedData = JSON.parse(JSON.stringify({
      ...contact,
      issuer_name: contact.issuers?.issuer_name || "Unknown Issuer",
      ticker: contact.issuers?.ticker || "N/A",
      cik: contact.issuers?.cik || "",
      activities: activities || [],
      templates: templates || [],
      intel: insiderIntel
    }, (key, value) => {
      if (typeof value === 'bigint') return value.toString();
      if (value && typeof value === 'object' && value.constructor?.name === 'Decimal') return value.toString();
      return value;
    }));

    return NextResponse.json({ data: serializedData });
  } catch (error) {
    console.error("[CONTACT_DETAIL_GET]", error);
    return NextResponse.json({ error: "Failed to fetch contact details" }, { status: 500 });
  }
}

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ contactId: string }> }
) {
  try {
    const { contactId } = await params;
    const body = await request.json();

    // Clean body of any fields that shouldn't be updated or cause Prisma errors
    const { id, created_at, updated_at, issuers, ...updateData } = body;

    if (updateData.email && isGenericEmail(updateData.email)) {
      return NextResponse.json(
        { error: "Emails to generic/role-based addresses (like ir@, info@, contact@) are not allowed." },
        { status: 400 }
      );
    }

    const data = await db.contacts.update({
      where: { id: contactId },
      data: {
        ...updateData,
        updated_at: new Date()
      }
    });

    return NextResponse.json({ data });
  } catch (error) {
    console.error("[CONTACT_PATCH]", error);
    return NextResponse.json({ error: "Failed to update contact" }, { status: 500 });
  }
}
