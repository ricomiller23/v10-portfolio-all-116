import { fetchLatestFilings, parseEntryDetails } from "../lib/edgar/fetchFilings";
import { db } from "../lib/db";

async function runRawIngest() {
  console.log("Starting raw SQL emergency ingest...");
  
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
      const id = `cl${Math.random().toString(36).substring(2)}`;
      
      // Upsert Issuer (singular)
      await db.$executeRaw`
        INSERT INTO public."Issuer" (id, cik, name, ticker, "marketTier", "updatedAt")
        VALUES (${id}, ${filing.cik}, ${filing.companyName}, '', 'OTCPK', NOW())
        ON CONFLICT (cik) DO UPDATE SET "lastFilingAt" = ${filing.filedAt}
      `;

      // Get Issuer ID
      const issuer = await db.issuer.findUnique({ where: { cik: filing.cik } });
      if (!issuer) continue;

      // Create Filing
      await db.$executeRaw`
        INSERT INTO public."Filing" (id, "accessionNumber", "formType", "filedAt", "issuerId", "rawXmlUrl", "rawHtmlUrl", "primaryDocUrl", score, "hasAgedDebt", "hasRestricted")
        VALUES (${`cl${Math.random().toString(36).substring(2)}`}, ${filing.accNo}, ${filing.type}, ${filing.filedAt}, ${issuer.id}, ${filing.rawXmlUrl}, ${filing.landingPageUrl}, ${filing.link}, 0, false, false)
        ON CONFLICT ("accessionNumber") DO NOTHING
      `;

      console.log(`✅ Raw Ingested ${filing.accNo}`);
    } catch (e: any) {
      console.log(`❌ Raw Failed ${filing.accNo}: ${e.message}`);
    }
  }
}

runRawIngest().catch(console.error);
