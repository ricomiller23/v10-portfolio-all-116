import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    const query = `
      SELECT DISTINCT ON (email)
        outreach_id,
        seed_id,
        contact_person,
        email,
        issuer_name,
        ticker,
        filing_date,
        form_type,
        sent_at
      FROM outreach_crm
      WHERE email IS NOT NULL 
        AND email != ''
        AND filing_date IS NOT NULL
        AND email NOT LIKE '%@example.com'
        AND email NOT LIKE '%@invalid'
      ORDER BY email, sent_at DESC
    `;

    const leads = await db.$queryRawUnsafe(query);
    return NextResponse.json({ success: true, data: leads });
  } catch (error: any) {
    console.error("[OUTREACH_LEADS_GET] Error fetching outreach leads:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
