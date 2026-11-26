import { db } from "../lib/db";

async function syncLegacyToCrm() {
  console.log("Starting backfill from SEC tables to CRM tables...");

  // 1. Sync Issuers
  const issuers = await db.issuer.findMany();
  console.log(`Found ${issuers.length} SEC issuers to sync.`);

  for (const issuer of issuers) {
    await db.issuers.upsert({
      where: { cik: issuer.cik },
      update: {
        issuer_name: issuer.name,
        ticker: issuer.ticker || undefined,
        market_tier: issuer.marketTier,
        avg_daily_volume: issuer.avgDailyVolume,
        market_cap_usd: issuer.marketCapUsd,
        sic_code: issuer.sicCode,
        state_of_incorp: issuer.stateOfIncorp,
        fiscal_year_end: issuer.fiscalYearEnd,
        hq_address: issuer.hqAddress,
        hq_city: issuer.hqCity,
        hq_state: issuer.hqState,
        hq_zip: issuer.hqZip,
        hq_country: issuer.hqCountry,
        phone: issuer.phone,
        ir_email: issuer.irEmail,
        ir_contact_name: issuer.irContactName,
        transfer_agent: issuer.transferAgent,
        website: issuer.website,
      },
      create: {
        cik: issuer.cik,
        issuer_name: issuer.name,
        ticker: issuer.ticker || "",
        market_tier: issuer.marketTier,
        avg_daily_volume: issuer.avgDailyVolume,
        market_cap_usd: issuer.marketCapUsd,
        sic_code: issuer.sicCode,
        state_of_incorp: issuer.stateOfIncorp,
        fiscal_year_end: issuer.fiscalYearEnd,
        hq_address: issuer.hqAddress,
        hq_city: issuer.hqCity,
        hq_state: issuer.hqState,
        hq_zip: issuer.hqZip,
        hq_country: issuer.hqCountry,
        phone: issuer.phone,
        ir_email: issuer.irEmail,
        ir_contact_name: issuer.irContactName,
        transfer_agent: issuer.transferAgent,
        website: issuer.website,
      }
    });
  }

  // 2. Sync Insiders to Contacts
  const insiders = await db.insider.findMany();
  console.log(`Found ${insiders.length} SEC insiders to sync.`);

  for (const insider of insiders) {
    // Find an issuer link to get a valid issuer_id for the contact
    const link = await db.insiderIssuerLink.findFirst({
      where: { insiderId: insider.id },
      include: { Issuer: true }
    });

    if (link) {
      // Find the UUID in 'issuers' table using CIK
      const targetIssuer = await db.issuers.findUnique({ where: { cik: link.Issuer.cik } });
      
      if (targetIssuer) {
        await db.contacts.create({
          data: {
            issuer_id: targetIssuer.id,
            contact_name: insider.fullName,
            phone: insider.phone,
            email: insider.email,
            contact_type: "insider"
          }
        }).catch(() => {}); // Ignore duplicates
      }
    }
  }

  console.log("Backfill complete.");
}

syncLegacyToCrm().catch(console.error);
