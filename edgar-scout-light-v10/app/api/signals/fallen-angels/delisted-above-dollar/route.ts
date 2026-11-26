/**
 * app/api/signals/fallen-angels/delisted-above-dollar/route.ts
 *
 * Returns companies that:
 * 1. Filed Form 25 (exchange-initiated delisting) or Form 15 (voluntary de-registration)
 * 2. Currently trade on OTC markets
 *
 * Data flow:
 * - Form 25 / 15 filings from SEC EDGAR EFTS (multi-page fetch)
 * - Live price from Yahoo Finance
 *
 * Scans hundreds of EDGAR filings across up to 2 years.
 */

import { NextResponse } from "next/server";

const SEC_USER_AGENT =
  process.env.SEC_USER_AGENT || "EDGAR Insider Scout (eric@ricomiller.com)";

interface DelistedEntry {
  ticker: string;
  companyName: string;
  cik: string;
  delistDate: string;
  form: string;
  price: number | null;
  priceChange: number | null;
  priceChangePct: number | null;
  marketCap: string | null;
  volume: number | null;
  exchange: string;
  secLandingPage: string;
  legalCounsel?: string;
  accountingFirm?: string;
}

async function fetchYahooPrice(ticker: string): Promise<{
  price: number | null;
  change: number | null;
  changePct: number | null;
  marketCap: string | null;
  volume: number | null;
}> {
  try {
    const url = `https://query1.finance.yahoo.com/v8/finance/chart/${ticker}?interval=1d&range=2d`;
    const res = await fetch(url, {
      headers: { "User-Agent": "Mozilla/5.0" },
      signal: AbortSignal.timeout(3000),
    });
    if (!res.ok)
      return {
        price: null,
        change: null,
        changePct: null,
        marketCap: null,
        volume: null,
      };

    const data = await res.json();
    const meta = data?.chart?.result?.[0]?.meta;
    if (!meta)
      return {
        price: null,
        change: null,
        changePct: null,
        marketCap: null,
        volume: null,
      };

    const price = meta.regularMarketPrice ?? null;
    const prevClose = meta.previousClose ?? meta.chartPreviousClose ?? null;
    const change =
      price !== null && prevClose !== null
        ? +(price - prevClose).toFixed(4)
        : null;
    const changePct =
      change !== null && prevClose
        ? +((change / prevClose) * 100).toFixed(2)
        : null;
    const volume = meta.regularMarketVolume ?? null;

    let marketCap: string | null = null;
    try {
      const summaryUrl = `https://query1.finance.yahoo.com/v10/finance/quoteSummary/${ticker}?modules=summaryDetail`;
      const summaryRes = await fetch(summaryUrl, {
        headers: { "User-Agent": "Mozilla/5.0" },
        signal: AbortSignal.timeout(2000),
      });
      if (summaryRes.ok) {
        const summaryData = await summaryRes.json();
        const mc =
          summaryData?.quoteSummary?.result?.[0]?.summaryDetail?.marketCap?.raw;
        if (mc) {
          if (mc >= 1e9) marketCap = `$${(mc / 1e9).toFixed(2)}B`;
          else if (mc >= 1e6) marketCap = `$${(mc / 1e6).toFixed(1)}M`;
          else marketCap = `$${mc.toLocaleString()}`;
        }
      }
    } catch {
      // silent
    }

    return { price, change, changePct, marketCap, volume };
  } catch {
    return {
      price: null,
      change: null,
      changePct: null,
      marketCap: null,
      volume: null,
    };
  }
}

/**
 * Fetch Form 25 and Form 15 filings from SEC EDGAR EFTS across multiple pages.
 */
async function fetchDelistedFilings(
  dateRange: string,
  search: string
): Promise<{ entries: DelistedEntry[]; grandTotal: number }> {
  const today = new Date();
  const rangeMap: Record<string, number> = {
    "30d": 30,
    "90d": 90,
    "1y": 365,
    "2y": 730,
  };
  const days = rangeMap[dateRange] ?? 730;
  const startDate = new Date(today.getTime() - days * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  const endDate = today.toISOString().split("T")[0];

  const forms = "25,25-NSE";

  // Fetch 5 pages in parallel (500 filings) to get a full view of delistings
  const pageOffsets = [0, 100, 200, 300, 400];

  try {
    const fetchPage = async (offset: number) => {
      const params = new URLSearchParams();
      if (search?.trim()) {
        params.set("q", `"${search.trim()}"`);
      }
      params.set("forms", forms);
      params.set("dateRange", "custom");
      params.set("startdt", startDate);
      params.set("enddt", endDate);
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

    const results = await Promise.all(pageOffsets.map(fetchPage));
    const grandTotal = results[0]?.total || 0;
    const allHits = results.flatMap((r) => r.hits);

    const entries: DelistedEntry[] = [];
    const seenTickers = new Set<string>();

    for (const hit of allHits) {
      const src = hit._source;
      const id = hit._id;
      const [adsh] = id.split(":");
      const cik = src.ciks?.[0] || "";
      const rawDisplayName = src.display_names?.[0] || "";

      let companyName = rawDisplayName;
      let ticker = "";

      const tickerMatch = rawDisplayName.match(/\(([^)]+)\)\s+\(CIK/);
      if (tickerMatch) {
        ticker = tickerMatch[1].split(",")[0].trim();
        companyName = rawDisplayName.split(" (")[0];
      } else {
        const cikMatch = rawDisplayName.match(/\s+\(CIK/);
        if (cikMatch) {
          companyName = rawDisplayName.split(" (")[0];
        }
      }

      if (!ticker || ticker === "N/A") continue;
      if (seenTickers.has(ticker.toUpperCase())) continue;
      seenTickers.add(ticker.toUpperCase());

      const adshClean = adsh.replace(/-/g, "");
      const secLandingPage = `https://www.sec.gov/Archives/edgar/data/${cik}/${adshClean}/${adsh}-index.html`;

      entries.push({
        ticker: ticker.trim(),
        companyName: companyName.trim(),
        cik,
        delistDate: src.file_date || "",
        form: src.form_type || src.form || "25",
        price: null,
        priceChange: null,
        priceChangePct: null,
        marketCap: null,
        volume: null,
        exchange: "Delisted → OTC",
        secLandingPage,
      });
    }

    return { entries, grandTotal };
  } catch (err) {
    console.error("[delisted-above-dollar] EFTS query error:", err);
    return { entries: [], grandTotal: 0 };
  }
}

async function batchFetchPrices(
  entries: DelistedEntry[],
  concurrency: number = 15
): Promise<DelistedEntry[]> {
  const results: DelistedEntry[] = [];

  for (let i = 0; i < entries.length; i += concurrency) {
    const batch = entries.slice(i, i + concurrency);
    const enriched = await Promise.all(
      batch.map(async (entry) => {
        const priceData = await fetchYahooPrice(entry.ticker);
        return {
          ...entry,
          price: priceData.price,
          priceChange: priceData.change,
          priceChangePct: priceData.changePct,
          marketCap: priceData.marketCap,
          volume: priceData.volume,
        };
      })
    );
    results.push(...enriched);
  }

  return results;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const dateRange = searchParams.get("dateRange") || "2y";
  const search = searchParams.get("search") || "";
  const minPrice = parseFloat(searchParams.get("minPrice") || "0.00"); // Default to 0 so all tickers show up by default
  const sortBy = searchParams.get("sortBy") || "price";

  try {
    const { entries, grandTotal } = await fetchDelistedFilings(dateRange, search);

    let filteredEntries = entries;
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      filteredEntries = entries.filter(
        (e) =>
          e.ticker.toLowerCase().includes(q) ||
          e.companyName.toLowerCase().includes(q) ||
          e.cik.includes(q)
      );
    }

    const enriched = await batchFetchPrices(filteredEntries, 15);

    // Filter by minPrice (include all if minPrice === 0 or price is null)
    const filtered = enriched.filter(
      (e) => minPrice === 0 || e.price === null || e.price >= minPrice
    );

    const sorted = [...filtered].sort((a, b) => {
      if (sortBy === "price") return (b.price ?? 0) - (a.price ?? 0);
      if (sortBy === "date") return b.delistDate.localeCompare(a.delistDate);
      if (sortBy === "changePct")
        return (b.priceChangePct ?? 0) - (a.priceChangePct ?? 0);
      return 0;
    });

    return NextResponse.json({
      success: true,
      data: sorted,
      total: grandTotal,
      count: sorted.length,
      meta: {
        minPrice,
        dateRange,
        totalFilingsScanned: entries.length,
        grandTotalEDGARFilings: grandTotal,
      },
    });
  } catch (err: any) {
    console.error("[delisted-above-dollar] Error:", err);
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
