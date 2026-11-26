import fs from 'fs';
import path from 'path';

const OTC_CSV_URL = "https://www.otcmarkets.com/research/stock-screener/api/downloadCSV?marketTierGroup=OTCQX,OTCQB,OTC%20Pink";
const SEC_TICKER_JSON_URL = "https://www.sec.gov/files/company_tickers_exchange.json";
const OUTPUT_PATH = path.join(process.cwd(), 'lib/edgar/otc-universe.json');

async function sync() {
  console.log("🚀 Syncing OTC Universe...");

  try {
    // 1. Fetch OTC Tickers and Tiers
    console.log("Fetching OTC Markets list...");
    const otcRes = await fetch(OTC_CSV_URL, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
      }
    });
    if (!otcRes.ok) throw new Error("Failed to fetch OTC list");
    const otcCsv = await otcRes.text();
    const otcLines = otcCsv.split('\n').slice(1); // skip header
    
    const tickerToTier: Record<string, string> = {};
    const nameToTier: Record<string, string> = {};
    const normalize = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, '');

    for (const line of otcLines) {
      const parts = line.split(',');
      if (parts.length < 3) continue;
      const ticker = parts[0].trim().toUpperCase();
      const name = parts[1].trim();
      const tier = parts[2].trim();
      
      tickerToTier[ticker] = tier;
      nameToTier[normalize(name)] = tier;
    }
    console.log(`Found ${Object.keys(tickerToTier).length} OTC tickers and ${Object.keys(nameToTier).length} names.`);

    // 2. Fetch SEC Ticker Mapping (New JSON format)
    console.log("Fetching SEC ticker exchange mapping...");
    const secRes = await fetch(SEC_TICKER_JSON_URL, {
      headers: {
        "User-Agent": "EDGAR Insider Scout contact@yourdomain.com"
      }
    });
    if (!secRes.ok) throw new Error("Failed to fetch SEC ticker JSON");
    const secData = await secRes.json();
    
    const fields = secData.fields;
    const data = secData.data;
    const cikIndex = fields.indexOf("cik");
    const tickerIndex = fields.indexOf("ticker");

    const cikToData: Record<string, { ticker: string, tier: string }> = {};
    for (const row of data) {
      const ticker = row[tickerIndex]?.toString().trim().toUpperCase();
      const cik = row[cikIndex]?.toString().trim().padStart(10, '0');

      if (ticker && cik && tickerToTier[ticker]) {
        cikToData[cik] = {
          ticker: ticker,
          tier: tickerToTier[ticker]
        };
      }
    }

    console.log(`Mapped ${Object.keys(cikToData).length} CIKs via ticker.`);

    // 3. Save to File
    const finalData = {
      cikToData,
      nameToTier
    };

    fs.writeFileSync(OUTPUT_PATH, JSON.stringify(finalData, null, 2));
    console.log(`✅ Saved OTC universe to ${OUTPUT_PATH}`);

  } catch (error) {
    console.error("❌ Sync failed:", error);
    process.exit(1);
  }
}

sync();
