// app/api/3a10-filings/export/route.ts

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json().catch(() => ({}));
    const { ids } = body;

    let filings;
    if (ids && Array.isArray(ids) && ids.length > 0) {
      filings = await db.filings_3a10.findMany({
        where: { id: { in: ids } },
        orderBy: { filing_date: "desc" }
      });
    } else {
      filings = await db.filings_3a10.findMany({
        orderBy: { filing_date: "desc" }
      });
    }

    // CSV Headers
    const headers = [
      "Company",
      "Ticker",
      "Filing Date",
      "Transaction Type",
      "Value",
      "Shares",
      "Court Approval",
      "Source URL"
    ];

    const csvRows = [headers.join(",")];

    for (const filing of filings) {
      const row = [
        `"${(filing.company_name || "").replace(/"/g, '""')}"`,
        `"${(filing.ticker || "").replace(/"/g, '""')}"`,
        filing.filing_date ? filing.filing_date.toISOString().split("T")[0] : "",
        `"${(filing.transaction_type || "").replace(/"/g, '""')}"`,
        filing.value_of_securities || 0,
        filing.number_of_shares || 0,
        filing.court_approval ? "Yes" : "No",
        `"${(filing.source_url || "").replace(/"/g, '""')}"`
      ];
      csvRows.push(row.join(","));
    }

    const csvContent = csvRows.join("\n");

    return new NextResponse(csvContent, {
      headers: {
        "Content-Type": "text/csv",
        "Content-Disposition": "attachment; filename=3a10-filings.csv"
      }
    });
  } catch (error: any) {
    console.error("[3A10_EXPORT]", error);
    return NextResponse.json({ error: "Failed to export CSV", details: error.message || String(error) }, { status: 500 });
  }
}
