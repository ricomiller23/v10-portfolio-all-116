/**
 * scripts/scrape-otc-profile.ts
 * 
 * Uses Playwright (headless Chromium) to fetch OTCMarkets.com profile pages
 * and extract SERVICE PROVIDERS (legal counsel + accounting firm).
 * 
 * Run: npx tsx scripts/scrape-otc-profile.ts FLD ACTU DARE CYCU
 */

import { chromium } from "playwright";
import { db } from "../lib/db";

interface OTCProfile {
  ticker: string;
  companyName: string;
  legalCounsel: string | null;
  legalPersons: string[];
  accountingFirm: string | null;
  cik: string | null;
  rawHtml?: string;
}

async function scrapeOTCProfile(
  ticker: string,
  page: any
): Promise<OTCProfile> {
  const url = `https://www.otcmarkets.com/stock/${ticker.toUpperCase()}/profile`;
  console.log(`  Fetching: ${url}`);

  try {
    // Use domcontentloaded — networkidle hangs on OTCMarkets (infinite XHR)
    await page.goto(url, { waitUntil: "domcontentloaded", timeout: 15000 });

    // Add before-navigate script to remove webdriver flag  
    await page.addInitScript(() => {
      Object.defineProperty(navigator, "webdriver", { get: () => false });
    });

    // Wait for React to render enough content
    try {
      await page.waitForFunction(
        () => document.body.innerText.length > 2000,
        { timeout: 10000 }
      );
    } catch {
      console.warn(`  [WARN] Content may not be fully loaded for ${ticker}`);
    }

    // Extract company name
    const companyName = await page
      .locator("h1, [class*='company-name'], [class*='companyName']")
      .first()
      .textContent()
      .catch(() => ticker);

    // Get full page text for parsing
    const bodyText = await page.evaluate(() => document.body.innerText);

    // Parse SERVICE PROVIDERS section from text
    const legalCounsel = extractServiceProvider(bodyText, [
      "Securities Counsel",
      "Legal Counsel",
      "Counsel",
    ]);

    const accountingFirm = extractServiceProvider(bodyText, [
      "Accounting/Auditing Firm",
      "Auditing Firm",
      "Accountant",
    ]);

    // Extract named legal contacts from COMPANY OFFICERS & CONTACTS
    const legalPersons = extractLegalPersons(bodyText);

    // Extract CIK
    const cikMatch = bodyText.match(/CIK\s*[\n\r]+\s*(0*\d{7,10})/);
    const cik = cikMatch ? cikMatch[1].padStart(10, "0") : null;

    return {
      ticker: ticker.toUpperCase(),
      companyName: companyName?.trim() || ticker,
      legalCounsel: legalCounsel || null,
      legalPersons,
      accountingFirm: accountingFirm || null,
      cik,
    };
  } catch (err: any) {
    console.error(`  [ERROR] Failed to scrape ${ticker}: ${err.message}`);
    return {
      ticker: ticker.toUpperCase(),
      companyName: ticker,
      legalCounsel: null,
      legalPersons: [],
      accountingFirm: null,
      cik: null,
    };
  }
}

function extractServiceProvider(text: string, labels: string[]): string | null {
  for (const label of labels) {
    // Find the label in text, then grab the firm name that follows
    const regex = new RegExp(
      `${label}\\s*[\\n\\r]+([^\\n\\r]+(?:\\n[^\\n\\r]+){0,3})`,
      "i"
    );
    const match = text.match(regex);
    if (match) {
      // The first non-empty line after the label is the firm name
      const lines = match[1]
        .split(/\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      
      if (lines.length > 0) {
        const firmName = lines[0].trim();
        // Skip if it looks like an address or phone number
        if (
          firmName &&
          !firmName.match(/^\d/) &&
          !firmName.match(/^\+/) &&
          firmName.length > 3 &&
          firmName.length < 120
        ) {
          return firmName;
        }
      }
    }
  }
  return null;
}

function extractLegalPersons(text: string): string[] {
  const persons: string[] = [];
  
  // Look for "Legal Counsel" role under COMPANY OFFICERS section
  const officersMatch = text.match(
    /COMPANY OFFICERS[^]*?(?=BOARD OF DIRECTORS|SERVICE PROVIDERS|OTHER COMPANY)/i
  );
  
  if (officersMatch) {
    const officersText = officersMatch[0];
    const legalRoleRegex = /([A-Z][a-z]+ [A-Z]\.? ?[A-Z][a-z]+(?:\s+[A-Z][a-z]+)?)\s*\n\s*Legal Counsel/g;
    let m;
    while ((m = legalRoleRegex.exec(officersText)) !== null) {
      persons.push(m[1].trim());
    }
  }
  
  return persons;
}

async function saveToDatabase(profile: OTCProfile): Promise<void> {
  if (!profile.cik && !profile.ticker) return;

  try {
    // Find or create issuer
    const issuer = await db.issuers.findFirst({
      where: {
        OR: [
          ...(profile.cik ? [{ cik: profile.cik }] : []),
          { ticker: profile.ticker },
        ],
      },
    });

    if (!issuer) {
      console.log(`  [SKIP] No issuer record for ${profile.ticker} — skipping DB write`);
      return;
    }

    // Update contacts
    const contact = await db.contacts.findFirst({
      where: { issuer_id: issuer.id },
    });

    const updateData: any = {};
    if (profile.legalCounsel) updateData.legal_counsel = profile.legalCounsel;
    if (profile.accountingFirm) updateData.accounting_firm = profile.accountingFirm;

    if (Object.keys(updateData).length === 0) {
      console.log(`  [SKIP] No new data to write for ${profile.ticker}`);
      return;
    }

    if (contact) {
      await db.contacts.update({
        where: { id: contact.id },
        data: updateData,
      });
    } else {
      await db.contacts.create({
        data: {
          issuer_id: issuer.id,
          contact_name: profile.companyName,
          role_title: "Company",
          contact_type: "insider",
          ...updateData,
        },
      });
    }

    // Also update filings_3a10 if applicable
    if (profile.legalCounsel || profile.accountingFirm) {
      await db.filings_3a10.updateMany({
        where: {
          OR: [
            ...(profile.cik ? [{ cik: profile.cik }] : []),
            { ticker: profile.ticker },
          ],
        },
        data: {
          ...(profile.legalCounsel && { legal_counsel: profile.legalCounsel }),
          ...(profile.accountingFirm && { accounting_firm: profile.accountingFirm }),
        },
      });
    }

    console.log(`  💾 Saved to DB: legal="${profile.legalCounsel}", acctg="${profile.accountingFirm}"`);
  } catch (err: any) {
    console.error(`  [DB ERROR] ${profile.ticker}: ${err.message}`);
  }
}

async function main() {
  const tickers = process.argv.slice(2);
  
  if (tickers.length === 0) {
    console.error("Usage: npx tsx scripts/scrape-otc-profile.ts TICKER1 TICKER2 ...");
    process.exit(1);
  }

  console.log(`\n🔍 Scraping OTCMarkets profiles for: ${tickers.join(", ")}\n`);

  const browser = await chromium.launch({
    headless: false,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox",
      "--disable-blink-features=AutomationControlled",
    ],
  });
  const context = await browser.newContext({
    userAgent:
      "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Safari/537.36",
    viewport: { width: 1280, height: 900 },
  });
  const page = await context.newPage();

  const results: OTCProfile[] = [];

  for (const ticker of tickers) {
    console.log(`\n📄 ${ticker.toUpperCase()}`);
    const profile = await scrapeOTCProfile(ticker, page);
    results.push(profile);

    console.log(`  Company:     ${profile.companyName}`);
    console.log(`  CIK:         ${profile.cik ?? "not found"}`);
    console.log(`  Legal:       ${profile.legalCounsel ?? "not found"}`);
    console.log(`  Accounting:  ${profile.accountingFirm ?? "not found"}`);
    if (profile.legalPersons.length > 0) {
      console.log(`  Attorneys:   ${profile.legalPersons.join(", ")}`);
    }

    // Save to DB
    await saveToDatabase(profile);

    // Polite delay between requests
    await new Promise((r) => setTimeout(r, 1500));
  }

  await browser.close();

  console.log("\n\n📊 Summary:");
  console.log("─".repeat(80));
  for (const r of results) {
    console.log(
      `${r.ticker.padEnd(8)} | Legal: ${(r.legalCounsel ?? "not found").padEnd(40)} | Acctg: ${r.accountingFirm ?? "not found"}`
    );
  }
  console.log("─".repeat(80));
}

main().catch(console.error).finally(() => db.$disconnect());
