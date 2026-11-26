import { NextResponse } from "next/server";
import { generateAiSummary, generateOutreachTemplates, getEnrichedContact } from "@/lib/ai/intel-service";

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const cik = searchParams.get("cik");
    
    if (!cik) return NextResponse.json({ error: "CIK required" }, { status: 400 });

    const { db } = await import("@/lib/db");
    
    // Find the latest filing for this entity to use for summary generation
    const latestFiling = await db.filing.findFirst({
      where: { 
        OR: [
          { Insider: { cik } },
          { Issuer: { cik } }
        ]
      },
      orderBy: { filedAt: "desc" },
      include: { Issuer: true, Insider: true }
    });

    if (!latestFiling) {
      return NextResponse.json({ error: "No filings found for this entity" }, { status: 404 });
    }

    const [summary, outreach, contact, relationships] = await Promise.all([
      generateAiSummary(latestFiling),
      generateOutreachTemplates(latestFiling),
      getEnrichedContact(cik),
      db.insiderIssuerLink.findMany({
        where: { 
          OR: [
            { Insider: { cik } },
            { Issuer: { cik } }
          ]
        },
        include: { Issuer: true, Insider: true }
      })
    ]);

    const serialized = JSON.parse(JSON.stringify({
      summary,
      outreach,
      contact,
      relationships: relationships.map((r: unknown) => ({
        name: r.Issuer?.name === contact?.fullName ? (r.Insider?.fullName || "Insider") : (r.Issuer?.name || "Company"),
        cik: r.Issuer?.cik === cik ? (r.Insider?.cik || "") : (r.Issuer?.cik || ""),
        ticker: r.Issuer?.ticker
      }))
    }, (key, value) => {
      if (typeof value === 'bigint') return value.toString();
      if (value && typeof value === 'object' && value.constructor?.name === 'Decimal') return value.toString();
      return value;
    }));

    return NextResponse.json(serialized);
  } catch (error) {
    console.error("[INTEL_GET]", error);
    return NextResponse.json({ error: "Failed to fetch intel" }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { filing } = await request.json();
    if (!filing) return NextResponse.json({ error: "No filing provided" }, { status: 400 });

    const { db } = await import("@/lib/db");
    
    const targetCik = filing.Insider?.cik || filing.Issuer?.cik || "";
    
    const [summary, outreach, contact, relationships] = await Promise.all([
      generateAiSummary(filing),
      generateOutreachTemplates(filing),
      getEnrichedContact(targetCik),
      db.insiderIssuerLink.findMany({
        where: { Insider: { cik: targetCik } },
        include: { Issuer: true }
      })
    ]);

    const serialized = JSON.parse(JSON.stringify({
      summary,
      outreach,
      contact,
      relationships: relationships.map((r: unknown) => ({
        name: r.Issuer?.name,
        cik: r.Issuer?.cik,
        ticker: r.Issuer?.ticker
      }))
    }, (key, value) => {
      if (typeof value === 'bigint') return value.toString();
      if (value && typeof value === 'object' && value.constructor?.name === 'Decimal') return value.toString();
      return value;
    }));

    return NextResponse.json(serialized);
  } catch (error) {
    console.error("[INTEL_API]", error);
    return NextResponse.json({ error: "Failed to fetch intel" }, { status: 500 });
  }
}
