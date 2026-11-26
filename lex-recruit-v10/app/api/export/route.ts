import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const dataFilePath = path.join(process.cwd(), 'data', 'lawyer-candidates.json');
    if (!fs.existsSync(dataFilePath)) {
      return NextResponse.json({ error: "Candidate database not found" }, { status: 404 });
    }
    const candidates = JSON.parse(fs.readFileSync(dataFilePath, 'utf8'));

    const headers = [
      "Candidate ID",
      "Attorney Name",
      "Title / Role",
      "Current Law Firm",
      "Firm Classification",
      "Primary Office",
      "Time Zone",
      "Direct Email",
      "Direct Phone",
      "Estimated Portable Book",
      "Book Tier",
      "Primary Public Client",
      "Primary Market / Exchange",
      "Primary Client Stock Price",
      "All Represented Markets",
      "Monitored Clients Count",
      "Detailed Client Public Roster (Ticker : Market : Stock Price)",
      "Strategic Portability & Lateral Angle",
      "Current Pipeline Stage",
      "Drip Stage Reached",
      "Last Contacted Date"
    ];

    const escapeCsv = (str: any) => {
      if (str === null || str === undefined) return '""';
      const s = String(str).replace(/"/g, '""');
      return `"${s}"`;
    };

    const rows = candidates.map((c: any) => {
      const primaryClient = c.primaryClient || c.representedClients?.[0];
      const detailedClients = (c.representedClients || []).map((cl: any) => 
        `${cl.ticker} (${cl.market || 'OTC'}: ${cl.stockPriceDisplay || (cl.stockPrice ? '$' + cl.stockPrice : 'N/A')})`
      ).join("; ");

      return [
        escapeCsv(c.id),
        escapeCsv(c.name),
        escapeCsv(c.title),
        escapeCsv(c.firm),
        escapeCsv(c.firmTier),
        escapeCsv(c.city),
        escapeCsv(c.timeZoneLabel || c.timeZone || "ET"),
        escapeCsv(c.email),
        escapeCsv(c.phone),
        escapeCsv(c.bookSize || c.estimatedBook),
        escapeCsv(c.bookTier),
        escapeCsv(primaryClient?.name || "N/A"),
        escapeCsv(c.primaryMarket || primaryClient?.market || "OTC"),
        escapeCsv(c.primaryStockPriceDisplay || primaryClient?.stockPriceDisplay || "N/A"),
        escapeCsv((c.allMarkets || []).join(", ")),
        escapeCsv(c.representedClients ? c.representedClients.length : 0),
        escapeCsv(detailedClients),
        escapeCsv(c.lateralVulnerability || c.primaryPractice),
        escapeCsv(c.pipelineStage),
        escapeCsv(`Stage ${c.dripStage || 1}`),
        escapeCsv(c.lastContactedAt || "Not Contacted")
      ].join(",");
    });

    const csvContent = [headers.join(","), ...rows].join("\r\n");

    return new NextResponse(csvContent, {
      headers: {
        'Content-Type': 'text/csv; charset=utf-8',
        'Content-Disposition': `attachment; filename="LEX_RECRUIT_LATERAL_PARTNER_ROSTER_${new Date().toISOString().split('T')[0]}.csv"`
      }
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
