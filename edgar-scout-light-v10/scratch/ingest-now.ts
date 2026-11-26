import { fetchLatestFilings, parseEntryDetails, fetchFilingContent } from "../lib/edgar/fetchFilings";
import { db } from "../lib/db";
import { computeCompositeScore } from "../lib/edgar/scoreFiling";
import { detectAgedDebt } from "../lib/edgar/detectAgedDebt";
import { detectRestricted } from "../lib/edgar/detectRestricted";
import { lookupTickerByCik } from "../lib/edgar/tickerLookup";

async function runEmergencyIngest() {
  console.log("Starting emergency ingest for May 5th...");
  
  const entries = await fetchLatestFilings();
  console.log(`Fetched ${entries.length} raw entries from SEC RSS.`);
  
  const parsedEntries = entries
    .map(parseEntryDetails)
    .filter((e) => e !== null);
  
  console.log(`Parsed ${parsedEntries.length} valid entries.`);
  
  const filteredEntries = parsedEntries.filter((e) => (
      e!.type === "3" || 
      e!.type === "4" || 
      e!.type === "S-1" || 
      e!.type === "S-1/A" || 
      e!.type.startsWith("SC 13D") || 
      e!.type.startsWith("SC 13G")
    ));

  console.log(`Filtered down to ${filteredEntries.length} relevant filings.`);

  for (const filing of filteredEntries as any[]) {
    try {
      // 1. Duplicate check
      const exists = await db.filing.findUnique({
        where: { accessionNumber: filing.accNo }
      });
      if (exists) {
        console.log(`Skipping existing filing: ${filing.accNo}`);
        continue;
      }

      console.log(`Ingesting ${filing.type} - ${filing.companyName}...`);

      // 2. Fetch content for scoring
      const content = await fetchFilingContent(filing.cik, filing.accNo);
      
      // 3. Flags & Score
      const hasAgedDebt = detectAgedDebt(content);
      const hasRestricted = detectRestricted(content);
      const score = computeCompositeScore(filing.type, content, { hasAgedDebt, hasRestricted });

      // 4. Ticker
      const ticker = await lookupTickerByCik(filing.cik);

      // 5. Ingest
      await db.$transaction(async (tx) => {
        // Upsert Issuer
        const issuer = await tx.issuer.upsert({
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
            marketTier: "OTCPK",
            createdAt: new Date(),
            updatedAt: new Date()
          },
        });

        // Upsert Insider (if applicable)
        let insiderId = undefined;
        if (["3", "4", "5"].includes(filing.type)) {
          const insider = await tx.insider.upsert({
            where: { cik: filing.cik },
            update: { fullName: filing.companyName },
            create: { 
              id: `cl${Math.random().toString(36).substring(2)}`,
              cik: filing.cik, 
              fullName: filing.companyName,
              createdAt: new Date(),
              updatedAt: new Date()
            },
          });
          insiderId = insider.id;
        }

        // Create Filing
        const newFiling = await tx.filing.create({
          data: {
            accessionNumber: filing.accNo,
            formType: filing.type as any,
            filedAt: filing.filedAt,
            issuerId: issuer.id,
            insiderId,
            rawXmlUrl: filing.rawXmlUrl,
            rawHtmlUrl: filing.landingPageUrl,
            primaryDocUrl: filing.link,
            score,
            hasAgedDebt,
            hasRestricted,
          },
        });

        // 6. CRM Sync (Simplified)
        await tx.issuers.upsert({
          where: { cik: filing.cik },
          update: { 
            issuer_name: filing.companyName, 
            ticker: ticker || undefined,
            last_activity_at: filing.filedAt
          },
          create: { 
            cik: filing.cik, 
            issuer_name: filing.companyName, 
            ticker: ticker || "" 
          },
        });
      });

      console.log(`Successfully ingested ${filing.accNo}`);
    } catch (err) {
      console.error(`Failed to ingest ${filing.accNo}:`, err);
    }
  }

  console.log("Emergency ingest complete.");
}

runEmergencyIngest().catch(console.error);
