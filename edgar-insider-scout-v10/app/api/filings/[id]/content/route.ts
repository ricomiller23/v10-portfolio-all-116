import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { fetchFilingContent } from "@/lib/edgar/fetchFilings";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const filing = await db.filing.findUnique({
      where: { id },
      include: { Issuer: true, Insider: true }
    });

    if (!filing) {
      return NextResponse.json({ error: "Filing not found" }, { status: 404 });
    }

    // Accession number and CIK are needed to construct the URL
    const cik = filing.Issuer?.cik || filing.Insider?.cik;
    if (!cik || !filing.accessionNumber) {
      return NextResponse.json({ error: "Missing metadata for content retrieval" }, { status: 400 });
    }

    const content = await fetchFilingContent(cik, filing.accessionNumber);
    
    return new NextResponse(content, {
      headers: {
        "Content-Type": "text/plain",
      },
    });
  } catch (error) {
    console.error("[FILING_CONTENT_GET]", error);
    return NextResponse.json({ error: "Failed to fetch filing content" }, { status: 500 });
  }
}
