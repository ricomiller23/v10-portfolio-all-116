import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { isGenericEmail } from "@/lib/email-validator";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const q = searchParams.get("q");
    const view = searchParams.get("view") || "all-contacts";
    const page = parseInt(searchParams.get("page") || "1");
    const pageSize = parseInt(searchParams.get("page_size") || "1000");

    // Filtering logic
    let whereClauses = [];
    let params: unknown[] = [];

    if (view === "todays-queue") {
      // Show contacts with high scores, or those with past-due actions
      whereClauses.push(`(outreach_score >= 70 OR next_action_date <= NOW())`);
    } else if (view === "high-priority") {
      whereClauses.push(`outreach_score >= 80`);
    } else if (view === "all-contacts") {
      // No filter
    }

    if (q) {
      whereClauses.push(`(contact_name ILIKE $1 OR issuer_name ILIKE $1 OR ticker ILIKE $1)`);
      params.push(`%${q}%`);
    }

    const whereStr = whereClauses.length > 0 ? `WHERE ${whereClauses.join(' AND ')}` : '';
    const offset = (page - 1) * pageSize;

    // Fetch Data
    const data = await db.$queryRawUnsafe(`
      SELECT *, 
        COALESCE(
          (SELECT latest_filing_url FROM public.issuers WHERE id = issuer_id),
          (
            SELECT COALESCE(f."rawHtmlUrl", f."primaryDocUrl", f."rawXmlUrl")
            FROM public."Filing" f 
            JOIN public."Issuer" i_cap ON f."issuerId" = i_cap.id 
            WHERE i_cap.cik = public.contact_queue_view.cik 
            ORDER BY f."filedAt" DESC 
            LIMIT 1
          )
        ) as latest_filing_url 
      FROM public.contact_queue_view
      ${whereStr}
      ORDER BY outreach_score DESC
      LIMIT ${pageSize} OFFSET ${offset}
    `, ...params) as unknown[];

    // Fetch Count
    const countRes = await db.$queryRawUnsafe(`
      SELECT count(*)::int as count FROM public.contact_queue_view
      ${whereStr}
    `, ...params) as unknown[];
    const count = countRes[0]?.count || 0;

    // Fetch Metrics
    const metricsRes = await db.$queryRawUnsafe(`
      SELECT * FROM public.contacts_metrics_view LIMIT 1
    `) as unknown[];
    
    const metricsData = metricsRes[0] || {
      contacts_in_queue: 0,
      high_priority_contacts: 0,
      follow_ups_due_today: 0,
      positive_replies_this_week: 0,
      possible_inventory_count: 0,
      avg_days_since_last_touch: 0
    };

    return new NextResponse(JSON.stringify({
      data: data || [],
      pagination: {
        page,
        page_size: pageSize,
        total: count,
        total_pages: Math.ceil(count / pageSize)
      },
      metrics: metricsData
    }, (_, v) => typeof v === 'bigint' ? v.toString() : v), {
      headers: { "Content-Type": "application/json" }
    });
  } catch (error: unknown) {
    console.error("[CONTACTS_GET_FINAL_ERROR]", error);
    return NextResponse.json({ 
      error: "Failed to fetch contacts",
      details: error.message || String(error)
    }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    if (body.email && isGenericEmail(body.email)) {
      return NextResponse.json(
        { error: "Emails to generic/role-based addresses (like ir@, info@, contact@) are not allowed." },
        { status: 400 }
      );
    }
    
    const data = await db.contacts.create({
      data: body
    });

    return NextResponse.json({ data });
  } catch (error) {
    console.error("[CONTACTS_POST]", error);
    return NextResponse.json({ error: "Failed to create contact" }, { status: 500 });
  }
}
