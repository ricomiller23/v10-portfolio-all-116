/**
 * scripts/backfill-otc-all.ts
 *
 * Backfills OTCMarkets SERVICE PROVIDERS data for EVERY issuer in the database.
 *
 * Steps:
 * 1. Query all unique tickers from: issuers + filings_3a10 + contacts joined issuers
 * 2. Scrape each https://www.otcmarkets.com/stock/{TICKER}/profile
 * 3. Extract Securities Counsel + Accounting/Auditing Firm
 * 4. Save back to contacts.legal_counsel, contacts.accounting_firm
 *    AND filings_3a10.legal_counsel, filings_3a10.accounting_firm
 *
 * Run: npx tsx --env-file=.env.local scripts/backfill-otc-all.ts
 * Options:
 *   --dry-run     Print what would be done without writing to DB
 *   --batch=N     Process N tickers then pause (default: all)
 *   --skip-found  Skip tickers that already have legal_counsel set
 */

import { chromium } from "playwright";
import { db } from "../lib/db";

const DRY_RUN = process.argv.includes("--dry-run");
const SKIP_FOUND = process.argv.includes("--skip-found");
const BATCH_ARG = process.argv.find((a) => a.startsWith("--batch="));
const BATCH_SIZE = BATCH_ARG ? parseInt(BATCH_ARG.split("=")[1]) : Infinity;
const DELAY_MS = 2000; // polite delay between requests

interface ScrapedAdvisors {
  ticker: string;
  legalCounsel: string | null;
  legalCounselAddress: string | null;
  accountingFirm: string | null;
  accountingFirmAddress: string | null;
  cikFromPage: string | null;
}

const EXCHANGE_BLACKLIST = [
  "nasdaq", "the nasdaq stock market", "new york stock exchange", "nyse",
  "securities and exchange commission", "sec", "finra", "dtc",
  "depository trust", "computershare", "federal reserve",
];

function isBlacklisted(name: string): boolean {
  const n = name.toLowerCase().trim();
  return EXCHANGE_BLACKLIST.some((b) => n.includes(b) || b.includes(n));
}

function isAddressLine(line: string): boolean {
  const clean = line.toLowerCase().trim();
  const exactAddressWords = new Set([
    "canada", "united states", "usa", "u.s.a.", "united kingdom", "uk", "great britain",
    "germany", "switzerland", "singapore", "hong kong", "cayman islands", "bermuda",
    "china", "taiwan", "vietnam", "malaysia", "australia", "new zealand", "japan",
    "france", "italy", "spain", "mexico", "brazil", "israel", "ireland", "sweden",
    "calgary", "toronto", "vancouver", "montreal", "london", "new york", "chicago",
    "houston", "phoenix", "philadelphia", "san antonio", "san diego", "dallas", "san jose",
    "profile data", "company officers & contacts", "board of directors", "other company insiders"
  ]);
  
  if (exactAddressWords.has(clean)) return true;
  
  const patterns = [
    /^\d+/, // starts with digit (street number)
    /^p\.?\s*o\.?\s*box/i, // PO box
    /^(suite|ste|floor|fl|bldg|building|apt|apartment|room|rm)\b/i,
    /,\s*[a-z]{2}\b/i, // e.g. ", NJ" or ", AB"
    /\b\d{5}(-\d{4})?\b/, // ZIP code
    /\b[a-z]\d[a-z]\s*\d[a-z]\d\b/i, // Canadian postal code
    /\b(street|road|avenue|drive|lane|boulevard|highway|way|plaza|court|loop|terrace|st|rd|ave|dr|ln|blvd|hwy)\.?$/i
  ];
  
  return patterns.some(p => p.test(line));
}

/** Returns { name, address } for a service provider extracted from page text. */
function extractProviderWithAddress(
  text: string,
  labels: string[]
): { name: string | null; address: string | null } {
  for (const label of labels) {
    const idx = text.indexOf(label);
    if (idx === -1) continue;
    const after = text.slice(idx + label.length, idx + label.length + 600);
    const lines = after.split(/[\n\r]+/).map((l) => l.trim()).filter(Boolean);

    let firmName: string | null = null;
    const addressLines: string[] = [];

    for (const line of lines) {
      // Stop if we hit a new section label
      if (
        line.match(/^(Securities Counsel|Legal Counsel|Accounting\/Auditing Firm|Auditing Firm|Transfer Agent|COMPANY OFFICERS|BOARD OF DIRECTORS|OTHER COMPANY|SERVICE PROVIDERS)$/i)
      ) break;

      // Stop on OTCMarkets navigation/tab text and tier indicators
      if (
        line.match(/^PROFILE DATA/i) ||
        line.match(/^Joined OTC/i) ||
        line.match(/^(OTCQX|OTCQB|OTC Pink|Pink Sheets)/i) ||
        line.match(/^(Disclosure|Filing Status|Tier\s)/i)
      ) break;

      // Skip phone numbers and website domains
      if (line.match(/^\+?1?[\s-]?\(?\d{3}\)?/) || line.match(/\.(com|org|net)$/i)) continue;
      // Skip very short or very long lines
      if (line.length < 3 || line.length > 120) continue;
      // Skip blacklisted names (exchanges, regulators)
      if (isBlacklisted(line)) continue;
      // Skip officer/role title lines
      if (line.match(/^(President|Vice President|CEO|CFO|COO|CTO|Secretary|Treasurer|Director|Manager|Officer|Partner|Principal|Counsel|Attorney|CPA|Controller)\b/i)) continue;

      if (!firmName) {
        // First valid line is the firm name — skip if it looks like an address
        if (!isAddressLine(line)) {
          firmName = line;
        }
      } else {
        // Only collect lines that actually look like real address components:
        //   - Identified by standard address patterns (isAddressLine)
        //   - OR contains a digit (suite #, zip code, street number)
        //   - OR state abbreviation + zip combo
        const looksLikeAddress =
          isAddressLine(line) ||
          /\d/.test(line) ||
          /\b[A-Z]{2}\s*\d{5}/.test(line) ||
          /\b[A-Z]{2},\s/.test(line);

        if (looksLikeAddress && addressLines.length < 3) {
          addressLines.push(line);
        } else if (!looksLikeAddress && addressLines.length === 0) {
          // Haven't found any address yet — skip non-address noise lines
          continue;
        } else {
          break; // Past the address block
        }
      }
    }

    if (firmName) {
      return {
        name: firmName,
        address: addressLines.length > 0 ? addressLines.join(", ") : null,
      };
    }
  }
  return { name: null, address: null };
}

/** Backwards-compatible helper that just returns the name. */
function extractProvider(text: string, labels: string[]): string | null {
  return extractProviderWithAddress(text, labels).name;
}

async function scrapeOne(ticker: string, page: any): Promise<ScrapedAdvisors> {
  const url = `https://www.otcmarkets.com/stock/${ticker.toUpperCase()}/profile`;
  try {
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });
    try {
      await page.waitForFunction(
        () => (document.body.innerText || "").length > 2000,
        { timeout: 10000 }
      );
    } catch {
      // page may be short for some tickers — still try to extract
    }

    const text: string = await page.evaluate(() => document.body.innerText || "");

    // Skip if page is just the nav / not a real profile
    if (!text.includes("SERVICE PROVIDERS") && !text.includes("Accounting") && text.length < 3000) {
      return { ticker, legalCounsel: null, legalCounselAddress: null, accountingFirm: null, accountingFirmAddress: null, cikFromPage: null };
    }

    const legal = extractProviderWithAddress(text, [
      "Securities Counsel",
      "Legal Counsel",
      "Counsel",
    ]);

    const accounting = extractProviderWithAddress(text, [
      "Accounting/Auditing Firm",
      "Auditing Firm",
      "Accounting Firm",
    ]);

    // Extract CIK from page
    const cikMatch = text.match(/CIK\s*[\n\r]+\s*(0*\d{7,10})/);
    const cikFromPage = cikMatch ? cikMatch[1].padStart(10, "0") : null;

    return {
      ticker,
      legalCounsel: legal.name,
      legalCounselAddress: legal.address,
      accountingFirm: accounting.name,
      accountingFirmAddress: accounting.address,
      cikFromPage,
    };
  } catch (err: any) {
    process.stderr.write(`  [ERR] ${ticker}: ${err.message?.slice(0, 80)}\n`);
    return { ticker, legalCounsel: null, legalCounselAddress: null, accountingFirm: null, accountingFirmAddress: null, cikFromPage: null };
  }
}

async function saveAdvisors(
  result: ScrapedAdvisors,
  cikFromDb: string | null
): Promise<boolean> {
  if (!result.legalCounsel && !result.accountingFirm) return false;
  if (DRY_RUN) return true;

  const cik = result.cikFromPage || cikFromDb;

  try {
    // Update contacts table
    const issuer = await db.issuers.findFirst({
      where: {
        OR: [
          ...(cik ? [{ cik }] : []),
          { ticker: result.ticker },
        ],
      },
    });

    if (issuer) {
      const contact = await db.contacts.findFirst({
        where: { issuer_id: issuer.id },
      });

      const data: any = {};
      if (result.legalCounsel) data.legal_counsel = result.legalCounsel;
      if (result.accountingFirm) data.accounting_firm = result.accountingFirm;

      // Build metadata patch with addresses scraped from OTCMarkets
      const metaPatch: Record<string, string> = {};
      if (result.legalCounselAddress) metaPatch.legal_counsel_address = result.legalCounselAddress;
      if (result.accountingFirmAddress) metaPatch.accounting_firm_address = result.accountingFirmAddress;

      if (contact) {
        const existingMeta = (contact as any).metadata || {};
        await db.contacts.update({
          where: { id: contact.id },
          data: {
            ...data,
            ...(Object.keys(metaPatch).length > 0 && {
              metadata: { ...existingMeta, ...metaPatch },
            }),
          },
        });
      } else {
        await db.contacts.create({
          data: {
            issuer_id: issuer.id,
            contact_name: issuer.issuer_name || result.ticker,
            role_title: "Company",
            contact_type: "insider",
            ...data,
            ...(Object.keys(metaPatch).length > 0 && { metadata: metaPatch }),
          },
        });
      }
    }

    // Update filings_3a10 table
    await db.filings_3a10.updateMany({
      where: {
        OR: [
          ...(cik ? [{ cik }] : []),
          { ticker: result.ticker },
          { ticker: { contains: result.ticker } },
        ],
      },
      data: {
        ...(result.legalCounsel && { legal_counsel: result.legalCounsel }),
        ...(result.accountingFirm && { accounting_firm: result.accountingFirm }),
      },
    });

    return true;
  } catch (err: any) {
    process.stderr.write(`  [DB ERR] ${result.ticker}: ${err.message?.slice(0, 80)}\n`);
    return false;
  }
}

async function getAllTickers(): Promise<Array<{ ticker: string; cik: string | null; hasAdvisors: boolean }>> {
  const seen = new Map<string, { cik: string | null; hasAdvisors: boolean }>();

  // 1. From issuers table
  const issuers = await db.issuers.findMany({
    select: { ticker: true, cik: true },
    where: { ticker: { not: null } },
  });
  for (const i of issuers) {
    if (!i.ticker) continue;
    // Split comma-separated tickers (e.g. "FLD, FLDDW")
    const tickers = i.ticker.split(/[,\s]+/).map((t) => t.trim()).filter(Boolean);
    for (const t of tickers) {
      if (!seen.has(t)) seen.set(t, { cik: i.cik, hasAdvisors: false });
    }
  }

  // 2. From filings_3a10 table
  const filings = await db.filings_3a10.findMany({
    select: { ticker: true, cik: true, legal_counsel: true, accounting_firm: true },
    where: { ticker: { not: null } },
  });
  for (const f of filings) {
    if (!f.ticker) continue;
    const tickers = f.ticker.split(/[,\s]+/).map((t) => t.trim()).filter(Boolean);
    for (const t of tickers) {
      if (!seen.has(t)) {
        seen.set(t, {
          cik: f.cik,
          hasAdvisors: !!(f.legal_counsel || f.accounting_firm),
        });
      }
    }
  }

  // 3. From contacts joined to issuers
  const contacts = await db.contacts.findMany({
    select: {
      legal_counsel: true,
      accounting_firm: true,
      issuers: { select: { ticker: true, cik: true } },
    },
  });
  for (const c of contacts) {
    const t = c.issuers?.ticker;
    if (!t) continue;
    const tickers = t.split(/[,\s]+/).map((x) => x.trim()).filter(Boolean);
    for (const tk of tickers) {
      if (!seen.has(tk)) {
        seen.set(tk, {
          cik: c.issuers?.cik || null,
          hasAdvisors: !!(c.legal_counsel || c.accounting_firm),
        });
      } else {
        // Update hasAdvisors flag if we now know it
        if (c.legal_counsel || c.accounting_firm) {
          seen.get(tk)!.hasAdvisors = true;
        }
      }
    }
  }

  return Array.from(seen.entries()).map(([ticker, meta]) => ({
    ticker,
    ...meta,
  }));
}

async function main() {
  console.log(`\n🌍 OTCMarkets Backfill — All Issuers`);
  if (DRY_RUN) console.log("   [DRY RUN mode — no DB writes]\n");
  if (SKIP_FOUND) console.log("   [--skip-found — skipping tickers with existing advisors]\n");

  // Get all tickers from DB
  console.log("📋 Querying all tickers from database...");
  let allTickers = await getAllTickers();
  console.log(`   Found ${allTickers.length} unique tickers\n`);

  // Optionally skip those already having advisors
  if (SKIP_FOUND) {
    const before = allTickers.length;
    allTickers = allTickers.filter((t) => !t.hasAdvisors);
    console.log(`   Skipping ${before - allTickers.length} tickers that already have advisors`);
    console.log(`   Processing ${allTickers.length} remaining\n`);
  }

  // Apply batch limit
  const batch = allTickers.slice(0, BATCH_SIZE === Infinity ? allTickers.length : BATCH_SIZE);

  console.log(`🚀 Scraping ${batch.length} tickers from OTCMarkets...\n`);

  // Launch browser
  const browser = await chromium.launch({
    headless: false,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-blink-features=AutomationControlled",
      "--disable-dev-shm-usage",
    ],
  });
  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "webdriver", { get: () => false });
  });

  const results: Array<ScrapedAdvisors & { saved: boolean }> = [];
  let found = 0;
  let saved = 0;
  let notFound = 0;
  let errors = 0;

  for (let i = 0; i < batch.length; i++) {
    const { ticker, cik } = batch[i];
    process.stdout.write(
      `[${String(i + 1).padStart(3)}/${batch.length}] ${ticker.padEnd(10)}`
    );

    const result = await scrapeOne(ticker, page);

    if (result.legalCounsel || result.accountingFirm) {
      found++;
      const didSave = await saveAdvisors(result, cik);
      if (didSave) saved++;
      process.stdout.write(
        ` ✅ Legal: ${(result.legalCounsel || "—").slice(0, 30).padEnd(30)} [${(result.legalCounselAddress || "no addr").slice(0, 25)}] | Acctg: ${(result.accountingFirm || "—").slice(0, 20)} [${(result.accountingFirmAddress || "no addr").slice(0, 20)}]\n`
      );
    } else if (result.legalCounsel === null && result.accountingFirm === null) {
      notFound++;
      process.stdout.write(` ⬜ No profile / not listed\n`);
    } else {
      errors++;
      process.stdout.write(` ❌ Error\n`);
    }

    results.push({ ...result, saved: found > 0 });

    // Polite delay
    if (i < batch.length - 1) {
      await new Promise((r) => setTimeout(r, DELAY_MS));
    }
  }

  await browser.close();

  console.log(`\n${"─".repeat(80)}`);
  console.log(`📊 BACKFILL COMPLETE`);
  console.log(`   Total processed:  ${batch.length}`);
  console.log(`   Advisors found:   ${found}`);
  console.log(`   Saved to DB:      ${saved}`);
  console.log(`   No profile:       ${notFound}`);
  console.log(`   Errors:           ${errors}`);
  console.log(`${"─".repeat(80)}\n`);

  // Print full results table
  console.log("TICKER     | LEGAL COUNSEL                              | ACCOUNTING FIRM");
  console.log("─".repeat(80));
  for (const r of results.filter((r) => r.legalCounsel || r.accountingFirm)) {
    console.log(
      `${r.ticker.padEnd(10)} | ${(r.legalCounsel || "—").slice(0, 42).padEnd(42)} | ${r.accountingFirm || "—"}`
    );
  }
}

main().catch(console.error).finally(() => db.$disconnect());
