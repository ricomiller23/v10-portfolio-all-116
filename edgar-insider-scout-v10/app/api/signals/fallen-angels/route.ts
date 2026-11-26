import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const type = searchParams.get("type") || "delist"; // "delist" | "spac"
  const dateRange = searchParams.get("dateRange") || "30d"; // "30d" | "90d" | "1y" | "2y"
  const searchQuery = searchParams.get("search") || "";
  const exchange = searchParams.get("exchange") || "all"; // "all" | "Nasdaq" | "NYSE" | "OTC"
  const from = searchParams.get("from") || "0";

  // 1. Determine date bounds
  const endDateObj = new Date();
  const enddt = endDateObj.toISOString().split("T")[0];
  
  let startDateObj = new Date();
  if (dateRange === "30d") {
    startDateObj.setDate(endDateObj.getDate() - 30);
  } else if (dateRange === "90d") {
    startDateObj.setDate(endDateObj.getDate() - 90);
  } else if (dateRange === "1y") {
    startDateObj.setFullYear(endDateObj.getFullYear() - 1);
  } else if (dateRange === "2y") {
    startDateObj.setFullYear(endDateObj.getFullYear() - 2);
  } else {
    startDateObj.setDate(endDateObj.getDate() - 30); // fallback
  }
  const startdt = startDateObj.toISOString().split("T")[0];

  // 2. Build EFTS query string
  let queryTerms: string[] = [];

  if (type === "delist") {
    queryTerms.push('"Item 3.01"');
    if (exchange === "Nasdaq") {
      queryTerms.push("Nasdaq");
    } else if (exchange === "NYSE") {
      queryTerms.push("NYSE");
    } else if (exchange === "OTC") {
      queryTerms.push("(OTC OR Pink OR OTCQB OR OTCQX)");
    }
  } else if (type === "spac") {
    queryTerms.push('(sic:6770 OR "Blank Check" OR SPAC OR "de-SPAC" OR "business combination")');
    if (exchange === "Nasdaq") {
      queryTerms.push("Nasdaq");
    } else if (exchange === "NYSE") {
      queryTerms.push("NYSE");
    } else if (exchange === "OTC") {
      queryTerms.push("(OTC OR Pink OR OTCQB OR OTCQX)");
    }
  }

  if (searchQuery.trim()) {
    // Escape or wrap user query in quotes to be safe
    queryTerms.push(`"${searchQuery.trim()}"`);
  }

  const q = queryTerms.join(" AND ");
  const forms = type === "delist" ? "8-K,25" : "8-K,Form of Intent,15-F";

  // 3. Query EFTS
  const eftsUrl = `https://efts.sec.gov/LATEST/search-index?q=${encodeURIComponent(q)}&forms=${encodeURIComponent(forms)}&dateRange=custom&startdt=${startdt}&enddt=${enddt}&size=100&from=${from}&sort=desc`;

  console.log(`[fallen-angels-api] Querying EFTS URL: ${eftsUrl}`);

  const headers = {
    "User-Agent": process.env.SEC_USER_AGENT || "EDGAR Insider Scout (eric@ricomiller.com) (Individual)",
    "Accept-Encoding": "gzip, deflate",
    "Host": "efts.sec.gov"
  };

  try {
    const response = await fetch(eftsUrl, { headers, cache: "no-store" });
    if (!response.ok) {
      throw new Error(`SEC search-index response failed: ${response.statusText}`);
    }

    const data = await response.json();
    const hits = data?.hits?.hits || [];

    const results = hits.map((hit: any) => {
      const src = hit._source;
      const id = hit._id; // Format: "accession_number:document_name"
      
      const [adsh, docName] = id.split(":");
      const cik = src.ciks?.[0] || "";
      const rawDisplayName = src.display_names?.[0] || "";
      
      // Parse Company Name and Ticker from display_names (e.g. "Cycurion, Inc. (CYCU, CYCUW) (CIK 0001868419)")
      let companyName = rawDisplayName;
      let ticker = "";
      
      const tickerMatch = rawDisplayName.match(/\(([^)]+)\)\s+\(CIK/);
      if (tickerMatch) {
        ticker = tickerMatch[1];
        // Strip ticker and CIK suffix to get clean company name
        companyName = rawDisplayName.split(" (")[0];
      } else {
        const cikMatch = rawDisplayName.match(/\s+\(CIK/);
        if (cikMatch) {
          companyName = rawDisplayName.split(" (")[0];
        }
      }

      // Format clean SEC links
      const adshClean = adsh.replace(/-/g, "");
      const secLandingPage = `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${adsh}-index.html`;
      const secFullText = docName 
        ? `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${docName}`
        : `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${adsh}.txt`;

      // Formulate event labels
      let eventType = "Warning / Non-compliance (8-K)";
      if (src.form === "25") {
        eventType = "Delisting / De-registration (Form 25)";
      } else if (type === "spac") {
        if (src.items?.includes("1.03") || src.file_description?.toLowerCase().includes("liquidat")) {
          eventType = "SPAC Liquidation / Bankruptcy";
        } else {
          eventType = "SPAC / De-SPAC Activity";
        }
      }

      return {
        id: hit._id,
        cik,
        companyName: companyName.trim(),
        ticker: ticker.trim() || "N/A",
        fileDate: src.file_date,
        form: src.form,
        sic: src.sics?.[0] || "N/A",
        items: src.items || [],
        eventType,
        secLandingPage,
        secFullText,
        location: src.biz_locations?.[0] || "N/A"
      };
    });

    return NextResponse.json({
      success: true,
      count: results.length,
      data: results
    });

  } catch (error: any) {
    console.error("[FALLEN_ANGELS_GET] Error:", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
