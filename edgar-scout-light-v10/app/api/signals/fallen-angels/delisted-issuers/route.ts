/**
 * app/api/signals/fallen-angels/delisted-issuers/route.ts
 *
 * Returns issuers that have been FULLY DELISTED from their exchange.
 * 
 * Data source: SEC EDGAR EFTS searching for Form 25 (Notification of 
 * Removal from Listing and/or Registration) and Form 15 (Certification
 * and Notice of Termination of Registration).
 * 
 * SEC EFTS hard-caps each request at 100 items max.
 * We fetch multiple pages in parallel (up to 500 items per call)
 * to bypass SEC's per-request 100-item limit.
 */

import { NextResponse } from "next/server";

const SEC_USER_AGENT =
  process.env.SEC_USER_AGENT || "EDGAR Insider Scout (eric@ricomiller.com)";

interface DelistedIssuer {
  id: string;
  cik: string;
  companyName: string;
  ticker: string;
  delistDate: string;
  form: string;
  exchange: string;
  eventType: string;
  secLandingPage: string;
  secFullText: string;
  location: string;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dateRange = searchParams.get("dateRange") || "1y";
  const search = searchParams.get("search") || "";
  const exchange = searchParams.get("exchange") || "all";
  const fromOffset = parseInt(searchParams.get("from") || "0", 10);

  // Determine date bounds
  const endDateObj = new Date();
  const enddt = endDateObj.toISOString().split("T")[0];

  const rangeMap: Record<string, number> = {
    "30d": 30,
    "90d": 90,
    "1y": 365,
    "2y": 730,
  };
  const days = rangeMap[dateRange] ?? 365;
  const startDateObj = new Date(
    endDateObj.getTime() - days * 24 * 60 * 60 * 1000
  );
  const startdt = startDateObj.toISOString().split("T")[0];

  let queryTerms: string[] = [];

  if (exchange === "Nasdaq") {
    queryTerms.push("Nasdaq");
  } else if (exchange === "NYSE") {
    queryTerms.push("(NYSE OR \"New York Stock Exchange\")");
  } else if (exchange === "OTC") {
    queryTerms.push("(OTC OR Pink OR OTCQB OR OTCQX)");
  }

  if (search.trim()) {
    queryTerms.push(`"${search.trim()}"`);
  }

  const q = queryTerms.length > 0 ? queryTerms.join(" AND ") : "";
  const forms = "25,25-NSE,15,15-12B,15-12G,15-15D,15F-12B,15F-12G,15F-15D";

  // SEC EFTS caps size at 100 per request.
  // We fetch 5 pages in parallel starting at `fromOffset` (e.g. offsets 0, 100, 200, 300, 400)
  // to get 500 records per load.
  const pagesToFetch = [0, 100, 200, 300, 400].map(offset => fromOffset + offset);

  console.log(`[delisted-issuers-api] Fetching 5 pages from SEC EFTS starting at offset ${fromOffset}...`);

  try {
    const fetchPage = async (offset: number) => {
      const params = new URLSearchParams();
      if (q) params.set("q", q);
      params.set("forms", forms);
      params.set("dateRange", "custom");
      params.set("startdt", startdt);
      params.set("enddt", enddt);
      params.set("from", offset.toString());
      params.set("size", "100");

      const eftsUrl = `https://efts.sec.gov/LATEST/search-index?${params.toString()}`;
      const res = await fetch(eftsUrl, {
        headers: {
          "User-Agent": SEC_USER_AGENT,
          "Accept-Encoding": "gzip, deflate",
          Host: "efts.sec.gov",
        },
        cache: "no-store",
      });

      if (!res.ok) return { total: 0, hits: [] };
      const data = await res.json();
      return {
        total: data?.hits?.total?.value || 0,
        hits: data?.hits?.hits || [],
      };
    };

    const pageResults = await Promise.all(pagesToFetch.map(fetchPage));
    
    let grandTotal = pageResults[0]?.total || 0;
    const allHits = pageResults.flatMap((p) => p.hits);

    const seenIds = new Set<string>();
    const results: DelistedIssuer[] = [];

    for (const hit of allHits) {
      const id = hit._id;
      if (seenIds.has(id)) continue;
      seenIds.add(id);

      const src = hit._source;
      const [adsh, docName] = id.split(":");
      const cik = src.ciks?.[0] || "";
      const rawDisplayName = src.display_names?.[0] || "";

      let companyName = rawDisplayName;
      let ticker = "";

      const tickerMatch = rawDisplayName.match(/\(([^)]+)\)\s+\(CIK/);
      if (tickerMatch) {
        ticker = tickerMatch[1];
        companyName = rawDisplayName.split(" (")[0];
      } else {
        const cikMatch = rawDisplayName.match(/\s+\(CIK/);
        if (cikMatch) {
          companyName = rawDisplayName.split(" (")[0];
        }
      }

      let detectedExchange = "Unknown";
      const displayLower = rawDisplayName.toLowerCase();
      if (displayLower.includes("nasdaq")) detectedExchange = "Nasdaq";
      else if (displayLower.includes("nyse")) detectedExchange = "NYSE";
      else if (
        displayLower.includes("otc") ||
        displayLower.includes("pink")
      )
        detectedExchange = "OTC";

      const adshClean = adsh.replace(/-/g, "");
      const secLandingPage = `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${adsh}-index.html`;
      const secFullText = docName
        ? `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${docName}`
        : `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${adsh}.txt`;

      let eventType = "Delisting (Form 25)";
      const form = src.form_type || src.form || "";
      if (form.startsWith("15")) {
        eventType = "Voluntary De-Registration (Form 15)";
      } else if (form === "25-NSE") {
        eventType = "Delisting Notice (Form 25-NSE)";
      }

      results.push({
        id,
        cik,
        companyName: companyName.trim(),
        ticker: ticker.trim() || "N/A",
        delistDate: src.file_date || "",
        form,
        exchange: detectedExchange,
        eventType,
        secLandingPage,
        secFullText,
        location: src.biz_locations?.[0] || "N/A",
      });
    }

    return NextResponse.json({
      success: true,
      count: results.length,
      total: grandTotal,
      data: results,
    });
  } catch (error: any) {
    console.error("[delisted-issuers-api] Error:", error);
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
