import { fetchLatestFilings, parseEntryDetails, fetchFilingContent } from "../lib/edgar/fetchFilings";
import { db } from "../lib/db";
import { computeCompositeScore } from "../lib/edgar/scoreFiling";
import { detectAgedDebt } from "../lib/edgar/detectAgedDebt";
import { detectRestricted } from "../lib/edgar/detectRestricted";
import { lookupTickerByCik } from "../lib/edgar/tickerLookup";

async function runCorrectedIngest() {
  console.log("Starting corrected emergency ingest...");
  
  const entries = await fetchLatestFilings();
  const filtered = entries
    .map(parseEntryDetails)
    .filter((e) => e !== null && (
      e.type === "3" || 
      e.type === "4" || 
      e.type === "S-1" || 
      e.type === "S-1/A" || 
      e.type.startsWith("SC 13D") || 
      e.type.startsWith("SC 13G")
    ));

  console.log(`Found ${filtered.length} relevant filings.`);

  for (const filing of filtered) {
    try {
      const exists = await db.filing.findUnique({ where: { accessionNumber: filing.accNo } });
      if (exists) continue;

      const content = await fetchFilingContent(filing.cik, filing.accNo);
      const hasAgedDebt = detectAgedDebt(content);
      const hasRestricted = detectRestricted(content);
      const score = computeCompositeScore(filing.type, content, { hasAgedDebt, hasRestricted });
      const ticker = await lookupTickerByCik(filing.cik);

      // 1. Sync Plural CRM Table
      await db.issuers.upsert({
        where: { cik: filing.cik },
        update: { 
          issuer_name: filing.companyName, 
          ticker: ticker || undefined,
          last_activity_at: filing.filedAt
        },
        create: { 
          cik: filing.cik, 
          issuer_name: filing.companyName, 
          ticker: ticker || "",
          market_tier: "OTHER"
        },
      });

      // 2. Sync Singular SEC Table
      const secIssuer = await db.issuer.upsert({
        where: { cik: filing.cik },
        update: { 
          name: filing.companyName, 
          ticker: ticker || undefined,
          lastFilingAt: filing.filedAt
        },
        create: { 
          id: `cl${Math.random().toString(36).substring(2)}`,
          cik: filing.cik, 
          name: filing.companyName, 
          ticker: ticker || "",
          marketTier: "OTHER",
          createdAt: new Date(),
          updatedAt: new Date()
        },
      });

      // 3. Create Filing
      await db.filing.create({
        data: {
          id: `cl${Math.random().toString(36).substring(2)}`,
          accessionNumber: filing.accNo,
          formType: filing.type as any,
          filedAt: filing.filedAt,
          issuerId: secIssuer.id,
          rawXmlUrl: filing.rawXmlUrl,
          rawHtmlUrl: filing.landingPageUrl,
          primaryDocUrl: filing.link,
          score,
          hasAgedDebt: !!hasAgedDebt,
          hasRestricted: !!hasRestricted,
        },
      });

      console.log(`✅ Correctly Ingested ${filing.accNo}`);
    } catch (e: any) {
      console.log(`❌ Correctly Failed ${filing.accNo}: ${e.message}`);
    }
  }
}

runCorrectedIngest().catch(console.error);
