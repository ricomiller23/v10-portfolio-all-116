import { XMLParser } from "fast-xml-parser";
import { db } from '../lib/db';
import { parseEntryDetails, fetchFilingContent } from '../lib/edgar/fetchFilings';
import { computeCompositeScore, computeContactScores } from '../lib/edgar/scoreFiling';
import { detectAgedDebt } from '../lib/edgar/detectAgedDebt';
import { detectRestricted } from '../lib/edgar/detectRestricted';
import { detect3a10 } from '../lib/edgar/detect3a10';
import { extractInsiderData } from '../lib/edgar/extractInsiderData';
import { isAllowedTier, getOtcData, mapToMarketTier } from '../lib/edgar/otc-universe';
import { isGenericEmail } from '../lib/email-validator';

async function fetchFeeds(typeFilter: string, start: number): Promise<any[]> {
  const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=${typeFilter}&company=&dateb=&owner=include&start=${start}&count=100&output=atom`;
  console.log(`Fetching: ${url}`);
  try {
    const res = await fetch(url, {
      headers: {
        "User-Agent": process.env.SEC_USER_AGENT || "Antigravity Research (eric@ricomiller.com) (Individual)",
        "Accept-Encoding": "gzip, deflate",
        "Host": "www.sec.gov"
      }
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const parser = new XMLParser({
      ignoreAttributes: false,
      attributeNamePrefix: "@_"
    });
    const parsed = parser.parse(xml);
    const entries = parsed.feed?.entry || [];
    return Array.isArray(entries) ? entries : [entries];
  } catch (e) {
    console.error(e);
    return [];
  }
}

async function main() {
  const feeds = ["3", "4", "SC 13D", "SC 13G", "S-1", "8-K"];
  const allEntries: any[] = [];

  for (const f of feeds) {
    console.log(`Scraping feed: ${f}...`);
    // Fetch start=0 and start=100 to get a good history
    const batch1 = await fetchFeeds(f, 0);
    const batch2 = await fetchFeeds(f, 100);
    allEntries.push(...batch1, ...batch2);
  }

  // Deduplicate
  const uniqueMap = new Map();
  allEntries.forEach(e => {
    const id = typeof e.id === "string" ? e.id : e.id?.["#text"] || "";
    if (id) uniqueMap.set(id, e);
  });

  const parsedEntries = Array.from(uniqueMap.values())
    .map(parseEntryDetails)
    .filter((e: any) => e !== null && isAllowedTier(e.cik, e.companyName));

  console.log(`Found ${parsedEntries.length} valid OTC filings to process...`);

  let count = 0;
  for (const filing of parsedEntries) {
    try {
      const existing = await db.filing.findFirst({
        where: { accessionNumber: filing.accNo }
      });
      if (existing) {
        continue;
      }

      console.log(`Ingesting ${filing.type} filing ${filing.accNo} for ${filing.companyName}...`);
      const otcData = getOtcData(filing.cik, filing.companyName);
      const marketTier = otcData ? mapToMarketTier(otcData.tier) : "PINK_CURRENT";

      // 1. Upsert Issuer
      const issuerId = crypto.randomUUID();
      const issuer = await db.issuer.upsert({
        where: { cik: filing.cik },
        update: { 
          name: filing.companyName,
          marketTier: marketTier,
          updatedAt: new Date()
        },
        create: {
          id: issuerId,
          cik: filing.cik,
          name: filing.companyName,
          ticker: otcData?.ticker || "",
          marketTier: marketTier,
          updatedAt: new Date(),
        },
      });

      // 2. Fetch Content & Detect
      const content = await fetchFilingContent(filing.cik, filing.accNo);
      const agedDebt = await detectAgedDebt(content);
      const restricted = await detectRestricted(content);
      const s3a10 = await detect3a10(content);

      // 3. Extract Insider Info
      const extracted = extractInsiderData(content);
      const insiderCik = extracted?.cik || filing.cik.padStart(10, '0');
      const insiderName = extracted?.name || filing.companyName;
      const phone = extracted?.phone || null;

      const score = computeCompositeScore({
        hasAgedDebt: agedDebt.detected,
        hasRestricted: restricted.detected,
        has3a10: s3a10.detected,
        adv30: 0,
        marketTier: issuer.marketTier,
        isOfficerOrDirector: true,
        isTenPctOwner: false,
        filedAt: filing.filedAt,
      });

      // 4. Upsert Insider
      const insider = await db.insider.upsert({
        where: { cik: insiderCik },
        update: { 
          fullName: insiderName,
          phone: phone || undefined,
          updatedAt: new Date()
        },
        create: {
          id: crypto.randomUUID(),
          cik: insiderCik,
          fullName: insiderName,
          phone: phone,
          updatedAt: new Date(),
        }
      });

      // 5. Create Filing
      await db.filing.create({
        data: {
          id: crypto.randomUUID(),
          accessionNumber: filing.accNo,
          formType: (
            filing.type === "3" ? "F3" : 
            filing.type === "4" ? "F4" : 
            filing.type === "S-1" ? "S1" : 
            filing.type === "S-1/A" ? "S1A" : 
            filing.type.startsWith("SC 13D") ? "SC13D" : 
            filing.type.startsWith("SC 13G") ? "SC13G" : 
            "F4"
          ) as any,
          filedAt: filing.filedAt,
          score: score,
          issuerId: issuer.id,
          insiderId: insider.id,
          rawXmlUrl: filing.link,
          rawHtmlUrl: filing.link,
          primaryDocUrl: filing.link,
          hasAgedDebt: agedDebt.detected,
          hasRestricted: restricted.detected,
          has3a10: s3a10.detected,
        },
      });
      count++;
    } catch (err) {
      console.error(`Error processing filing:`, err);
    }
  }

  console.log(`Backfill finished. Ingested ${count} new filings.`);
}

main().catch(console.error).finally(() => db.$disconnect());
