/**
 * lib/edgar/scrape-otc-profile.ts
 *
 * Server-side utility to scrape OTCMarkets.com profile pages using Playwright.
 * Extracts SERVICE PROVIDERS (Securities Counsel + Accounting/Auditing Firm)
 * directly from the rendered HTML — no paid API required.
 *
 * Called by the contact-info API route as a fallback when DB data is missing.
 */

import { chromium, Browser } from "playwright";

export interface OTCAdvisors {
  legalCounsel: string;
  accountingFirm: string;
  legalPersons: string[];
  source: "otcmarkets";
}

// Singleton browser instance to avoid spawning per-request
let _browser: Browser | null = null;

async function getBrowser(): Promise<Browser> {
  if (!_browser || !_browser.isConnected()) {
    _browser = await chromium.launch({
      headless: false, // headless:true is blocked by OTCMarkets bot detection
      args: [
        "--no-sandbox",
        "--disable-setuid-sandbox",
        "--disable-blink-features=AutomationControlled",
        "--disable-dev-shm-usage",
        "--window-size=1280,900",
      ],
    });
  }
  return _browser;
}

const EXCHANGE_BLACKLIST = [
  "nasdaq",
  "the nasdaq stock market",
  "new york stock exchange",
  "nyse",
  "securities and exchange commission",
  "sec",
  "finra",
  "dtc",
  "depository trust",
  "computershare",
  "federal reserve",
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

function extractServiceProvider(text: string, labels: string[]): string | null {
  for (const label of labels) {
    const idx = text.indexOf(label);
    if (idx === -1) continue;

    const after = text.slice(idx + label.length, idx + label.length + 300);
    const lines = after
      .split(/[\n\r]+/)
      .map((l) => l.trim())
      .filter(Boolean);

    for (const line of lines) {
      if (line.match(/^\+?1?[\s-]?\(?\d{3}\)?/) || line.match(/\.(com|org|net)$/i) || line.length < 4 || line.length > 120) {
        continue;
      }
      if (isAddressLine(line)) {
        continue;
      }
      if (!isBlacklisted(line)) {
        return line;
      }
    }
  }
  return null;
}

function extractLegalPersons(text: string): string[] {
  const persons: string[] = [];
  // OTCMarkets lists: "Name\nLegal Counsel" under COMPANY OFFICERS & CONTACTS
  const legalRoleRegex = /([A-Z][a-z]+(?: [A-Z]\.?)?(?: [A-Z][a-z]+)+)\s*\n\s*Legal Counsel/g;
  let m;
  while ((m = legalRoleRegex.exec(text)) !== null) {
    persons.push(m[1].trim());
  }
  return persons;
}

export async function scrapeOTCProfileAdvisors(
  ticker: string
): Promise<OTCAdvisors | null> {
  const url = `https://www.otcmarkets.com/stock/${ticker.toUpperCase()}/profile`;

  try {
    const browser = await getBrowser();
    const context = await browser.newContext({
      userAgent:
        "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
      viewport: { width: 1280, height: 900 },
    });
    const page = await context.newPage();

    try {
      // Use domcontentloaded — networkidle hangs on OTCMarkets (infinite XHR streams)
      await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });

      // Remove webdriver flag to bypass bot detection
      await page.addInitScript(() => {
        Object.defineProperty(navigator, "webdriver", { get: () => false });
      });

      // Wait until React has rendered enough content (>2000 chars)
      try {
        await page.waitForFunction(
          () => document.body.innerText.length > 2000,
          { timeout: 10000 }
        );
      } catch {
        console.warn(`[otc-scraper] Content did not fully render for ${ticker}`);
      }

      const bodyText: string = await page.evaluate(
        () => document.body.innerText
      );

      // If page is blank or just the "enable JS" message, bail
      if (
        bodyText.length < 200 ||
        bodyText.includes("enable JavaScript")
      ) {
        return null;
      }

      const legalCounsel = extractServiceProvider(bodyText, [
        "Securities Counsel",
        "Legal Counsel",
        "Counsel",
      ]);

      const accountingFirm = extractServiceProvider(bodyText, [
        "Accounting/Auditing Firm",
        "Auditing Firm",
        "Accounting Firm",
      ]);

      const legalPersons = extractLegalPersons(bodyText);

      if (!legalCounsel && !accountingFirm) {
        return null;
      }

      return {
        legalCounsel: legalCounsel || "Not Disclosed",
        accountingFirm: accountingFirm || "Not Disclosed",
        legalPersons,
        source: "otcmarkets",
      };
    } finally {
      await page.close();
      await context.close();
    }
  } catch (err: any) {
    console.error(`[otc-scraper] Error scraping ${ticker}:`, err.message);
    return null;
  }
}
