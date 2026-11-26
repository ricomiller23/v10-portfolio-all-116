/**
 * SEC Ticker Lookup Utility
 * Maps CIKs to Tickers using the SEC's company data API or a local map.
 */

export async function lookupTickerByCik(cik: string): Promise<string | null> {
  // Pad CIK to 10 digits
  const paddedCik = cik.padStart(10, '0');
  
  try {
    // Attempt to fetch from SEC's submissions API (this is public and rate-limited but usually works)
    const response = await fetch(`https://data.sec.gov/submissions/CIK${paddedCik}.json`, {
      headers: {
        "User-Agent": process.env.SEC_USER_AGENT || "EDGAR Insider Scout contact@yourdomain.com",
      },
    });

    if (response.ok) {
      const data = await response.json();
      // The submissions JSON contains tickers in a 'tickers' array or a single 'ticker' string
      const ticker = data.tickers?.[0] || data.ticker || null;
      return ticker;
    }
  } catch (error) {
    console.error(`[lookupTickerByCik] Error for CIK ${cik}:`, error);
  }

  return null;
}
