import { db } from "../lib/db";

async function backfillV4() {
  console.log("🚀 Starting V4 Backfill...");
  
  // 1. Get all Issuers (plural table)
  const legacyIssuers = await db.issuers.findMany();
  console.log(`Processing ${legacyIssuers.length} issuers...`);

  for (const li of legacyIssuers) {
    await db.entityV4.upsert({
      where: { cik: li.cik },
      update: { 
        name: li.issuer_name, 
        ticker: li.ticker || undefined,
        role: "ISSUER"
      },
      create: {
        cik: li.cik,
        name: li.issuer_name,
        ticker: li.ticker || "",
        role: "ISSUER",
        marketTier: "OTHER"
      }
    });
  }

  // 2. Get all Filings
  const filings = await db.filing.findMany({
    include: {
      Issuer: true,
      Insider: true
    }
  });
  console.log(`Processing ${filings.length} filings...`);

  for (const f of filings) {
    try {
      // Find Issuer V4
      const issuerV4 = await db.entityV4.findUnique({ where: { cik: f.Issuer.cik } });
      if (!issuerV4) continue;

      // Upsert Insider V4 if exists
      let insiderV4 = null;
      if (f.Insider) {
        insiderV4 = await db.entityV4.upsert({
          where: { cik: f.Insider.cik },
          update: { role: "BOTH" },
          create: {
            cik: f.Insider.cik,
            name: f.Insider.fullName,
            role: "INSIDER"
          }
        });
      }

      await db.filingV4.upsert({
        where: { accessionNumber: f.accessionNumber },
        update: {},
        create: {
          accessionNumber: f.accessionNumber,
          formType: f.formType as string,
          filedAt: f.filedAt,
          issuerId: issuerV4.id,
          insiderId: insiderV4?.id,
          score: f.score,
          rawUrl: f.rawXmlUrl,
          readableUrl: f.rawHtmlUrl,
          signals: {
            agedDebt: f.hasAgedDebt,
            restricted: f.hasRestricted
          }
        }
      });
      console.log(`✅ Migrated ${f.accessionNumber}`);
    } catch (e: any) {
      console.log(`❌ Failed ${f.accessionNumber}: ${e.message}`);
    }
  }

  console.log("✨ V4 Backfill Complete!");
}

backfillV4().catch(console.error).finally(() => process.exit());
