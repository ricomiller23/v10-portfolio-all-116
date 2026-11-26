// app/api/3a10-filings/[id]/add-to-crm/route.ts

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  try {
    const filing = await db.filings_3a10.findUnique({
      where: { id }
    });

    if (!filing) {
      return NextResponse.json({ error: "Filing not found" }, { status: 404 });
    }

    // Extract first identified contact or use fallbacks
    let contactsList: any[] = [];
    if (filing.identified_contacts && typeof filing.identified_contacts === "object") {
      contactsList = filing.identified_contacts as any[];
    }

    const firstContact = contactsList[0] || {};
    const contactName = firstContact.name || `Investor Relations (${filing.company_name})`;
    
    // Email is optional in the database and CRM now
    const email = firstContact.email || null;

    const title = firstContact.title || "Investor Relations";
    const phone = firstContact.phone || null;

    // Check if contact already exists in crm_contacts
    let existingContact = await db.crm_contacts.findUnique({
      where: { email }
    });

    let contactId = existingContact?.id;

    if (!existingContact) {
      // Create new contact in filings-outreach CRM
      const createdContact = await db.crm_contacts.create({
        data: {
          contact_name: contactName,
          title: title,
          company: filing.company_name || null,
          email: email,
          phone: phone,
          source: "edgar_scout",
          is_individual: true,
          is_decision_maker: false,
          influence_level: "influencer",
          security_type: "Section_3a10",
          position_size: filing.number_of_shares || 0,
          estimated_value: filing.value_of_securities || 0,
          security_description: filing.securities_being_exchanged || "3(a)(10) Exemption shares",
          status: "Hot",
          priority: "High",
          deal_value: filing.value_of_securities || 0,
          notes: `Identified from 3(a)(10) filing. SEC URL: ${filing.source_url || "N/A"}. Filing Date: ${filing.filing_date?.toLocaleDateString() || "N/A"}`,
          touchpoints: [
            {
              date: new Date().toISOString(),
              type: "note_added",
              notes: `Identified from 3(a)(10) filing (Filing ID: ${filing.filing_id || "N/A"})`,
              outcome: "positive"
            }
          ]
        }
      });
      contactId = createdContact.id;
    } else {
      // Update existing contact status to Hot and add a note
      let touchpoints: any[] = [];
      if (Array.isArray(existingContact.touchpoints)) {
        touchpoints = existingContact.touchpoints;
      }
      touchpoints.push({
        date: new Date().toISOString(),
        type: "note_added",
        notes: `Identified again from 3(a)(10) filing (Filing ID: ${filing.filing_id || "N/A"})`,
        outcome: "positive"
      });

      await db.crm_contacts.update({
        where: { id: existingContact.id },
        data: {
          status: "Hot",
          estimated_value: filing.value_of_securities || existingContact.estimated_value,
          position_size: filing.number_of_shares || existingContact.position_size,
          touchpoints
        }
      });
    }

    // Update filing record to link to this contact and update outreach status
    const updatedFiling = await db.filings_3a10.update({
      where: { id },
      data: {
        outreach_status: "contacted",
        outreach_contact_id: contactId
      }
    });

    return NextResponse.json({
      success: true,
      message: "Filing added to CRM successfully",
      contactId,
      filing: updatedFiling
    });
  } catch (error: any) {
    console.error("[3A10_ADD_TO_CRM]", error);
    return NextResponse.json({ error: "Failed to add filing to CRM", details: error.message || String(error) }, { status: 500 });
  }
}
