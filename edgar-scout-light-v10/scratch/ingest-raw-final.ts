import { fetchLatestFilings, parseEntryDetails } from "../lib/edgar/fetchFilings";
import { db } from "../lib/db";

async function runRawFinalIngest() {
  console.log("Starting final raw SQL emergency ingest...");
  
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

  for (const filing of filtered) {
    try {
      const issuerId = `cl${Math.random().toString(36).substring(2)}`;
      const filingId = `cl${Math.random().toString(36).substring(2)}`;
      
      // 1. Upsert Issuer (Singular)
      await db.$executeRaw`
        INSERT INTO public."Issuer" (id, cik, name, ticker, "marketTier", "updatedAt")
        VALUES (${issuerId}, ${filing.cik}, ${filing.companyName}, '', 'OTHER'::"MarketTier", NOW())
        ON CONFLICT (cik) DO UPDATE SET "lastFilingAt" = ${filing.filedAt}
      `;

      // 2. Get the actual Issuer ID (in case it already existed)
      const issuer = await db.issuer.findUnique({ where: { cik: filing.cik } });
      if (!issuer) continue;

      // 3. Insert Filing
      await db.$executeRaw`
        INSERT INTO public."Filing" (id, "accessionNumber", "formType", "filedAt", "issuerId", "rawXmlUrl", "rawHtmlUrl", "primaryDocUrl", score, "hasAgedDebt", "hasRestricted")
        VALUES (${filingId}, ${filing.accNo}, ${filing.type}, ${filing.filedAt}, ${issuer.id}, ${filing.rawXmlUrl}, ${filing.landingPageUrl}, ${filing.link}, 0, false, false)
        ON CONFLICT ("accessionNumber") DO NOTHING
      `;

      // 4. Sync to CRM (Plural)
      await db.$executeRaw`
        INSERT INTO public.issuers (cik, issuer_name, ticker, market_tier, last_activity_at)
        VALUES (${filing.cik}, ${filing.companyName}, '', 'OTHER'::"MarketTier", ${filing.filedAt})
        ON CONFLICT (cik) DO UPDATE SET last_activity_at = ${filing.filedAt}
      `;

      console.log(`✅ Raw Ingested ${filing.accNo}`);
    } catch (e: any) {
      console.log(`❌ Raw Failed ${filing.accNo}: ${e.message}`);
    }
  }
}

runRawFinalIngest().catch(console.error);
