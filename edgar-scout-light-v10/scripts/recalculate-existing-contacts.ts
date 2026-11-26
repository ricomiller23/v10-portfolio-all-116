import { Client } from "pg";
import dotenv from "dotenv";
import { computeContactScores } from "../lib/edgar/scoreFiling";

dotenv.config({ path: ".env.local" });

async function main() {
  console.log("Starting backfill for contact scores using pg...");

  const client = new Client({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false },
  });

  try {
    await client.connect();
    console.log("Connected to database successfully.");

    // Fetch all active contacts
    const contactsRes = await client.query(`
      SELECT c.id, c.contact_name, c.phone, c.email, c.address1, c.city,
             i.id as issuer_id, i.cik, i.market_tier, i.avg_daily_volume
      FROM public.contacts c
      JOIN public.issuers i ON c.issuer_id = i.id
      WHERE c.is_active = true
    `);
    
    const contacts = contactsRes.rows;
    console.log(`Found ${contacts.length} active contacts to recalculate.`);

    let updatedCount = 0;
    let skippedCount = 0;

    for (const contact of contacts) {
      // Find SEC Issuer (singular) via CIK
      const issuerSingularRes = await client.query(
        'SELECT id, "marketTier", "avgDailyVolume" FROM public."Issuer" WHERE cik = $1',
        [contact.cik]
      );
      const issuerSingular = issuerSingularRes.rows[0];

      if (!issuerSingular) {
        // Fallback: use plural issuers data if SEC Issuer is missing
        const computedScores = computeContactScores({
          hasAgedDebt: false,
          hasRestricted: false,
          has3a10: false,
          adv30: Number(contact.avg_daily_volume || 0),
          marketTier: contact.market_tier || "PINK_CURRENT",
          isOfficerOrDirector: true,
          isTenPctOwner: false,
          filedAt: new Date(),
          hasPhone: !!contact.phone,
          hasEmail: !!contact.email,
          hasAddress: !!(contact.address1 || contact.city),
        });

        await client.query(`
          UPDATE public.contacts
          SET thesis_strength_score = $1,
              timing_freshness_score = $2,
              tradability_market_fit_score = $3,
              outreach_readiness_score = $4,
              role_relevance_score = $5,
              inventory_proximity_score = $6,
              record_quality_score = $7,
              contactability_score = $8,
              thesis_type = $9,
              updated_at = NOW()
          WHERE id = $10
        `, [
          computedScores.thesis_strength_score,
          computedScores.timing_freshness_score,
          computedScores.tradability_market_fit_score,
          computedScores.outreach_readiness_score,
          computedScores.role_relevance_score,
          computedScores.inventory_proximity_score,
          computedScores.record_quality_score,
          computedScores.contactability_score,
          computedScores.thesis_type,
          contact.id
        ]);
        updatedCount++;
        continue;
      }

      // Find the latest filing for this issuer
      const latestFilingRes = await client.query(
        'SELECT id, "filedAt", "hasAgedDebt", "hasRestricted", "has3a10" FROM public."Filing" WHERE "issuerId" = $1 ORDER BY "filedAt" DESC LIMIT 1',
        [issuerSingular.id]
      );
      const latestFiling = latestFilingRes.rows[0];

      if (!latestFiling) {
        // Fallback: No filings found, use basic issuer properties
        const computedScores = computeContactScores({
          hasAgedDebt: false,
          hasRestricted: false,
          has3a10: false,
          adv30: Number(issuerSingular.avgDailyVolume || 0),
          marketTier: issuerSingular.marketTier || "PINK_CURRENT",
          isOfficerOrDirector: true,
          isTenPctOwner: false,
          filedAt: new Date(),
          hasPhone: !!contact.phone,
          hasEmail: !!contact.email,
          hasAddress: !!(contact.address1 || contact.city),
        });

        await client.query(`
          UPDATE public.contacts
          SET thesis_strength_score = $1,
              timing_freshness_score = $2,
              tradability_market_fit_score = $3,
              outreach_readiness_score = $4,
              role_relevance_score = $5,
              inventory_proximity_score = $6,
              record_quality_score = $7,
              contactability_score = $8,
              thesis_type = $9,
              updated_at = NOW()
          WHERE id = $10
        `, [
          computedScores.thesis_strength_score,
          computedScores.timing_freshness_score,
          computedScores.tradability_market_fit_score,
          computedScores.outreach_readiness_score,
          computedScores.role_relevance_score,
          computedScores.inventory_proximity_score,
          computedScores.record_quality_score,
          computedScores.contactability_score,
          computedScores.thesis_type,
          contact.id
        ]);
        updatedCount++;
        continue;
      }

      // Find Insider info to determine precise roles if possible
      const insiderRes = await client.query(
        'SELECT id FROM public."Insider" WHERE "fullName" = $1 LIMIT 1',
        [contact.contact_name]
      );
      const insider = insiderRes.rows[0];

      let isOfficerOrDirector = true;
      let isTenPctOwner = false;

      if (insider) {
        const linkRes = await client.query(
          'SELECT "isDirector", "isOfficer", "isTenPctOwn" FROM public."InsiderIssuerLink" WHERE "insiderId" = $1 AND "issuerId" = $2 LIMIT 1',
          [insider.id, issuerSingular.id]
        );
        const link = linkRes.rows[0];
        if (link) {
          isOfficerOrDirector = link.isDirector || link.isOfficer || true;
          isTenPctOwner = link.isTenPctOwn || false;
        }
      }

      // Compute contact scores
      const scores = computeContactScores({
        hasAgedDebt: latestFiling.hasAgedDebt,
        hasRestricted: latestFiling.hasRestricted,
        has3a10: latestFiling.has3a10,
        adv30: Number(issuerSingular.avgDailyVolume || 0),
        marketTier: issuerSingular.marketTier,
        isOfficerOrDirector,
        isTenPctOwner,
        filedAt: new Date(latestFiling.filedAt),
        hasPhone: !!contact.phone,
        hasEmail: !!contact.email,
        hasAddress: !!(contact.address1 || contact.city),
      });

      // Update contact in DB
      await client.query(`
        UPDATE public.contacts
        SET thesis_strength_score = $1,
            timing_freshness_score = $2,
            tradability_market_fit_score = $3,
            outreach_readiness_score = $4,
            role_relevance_score = $5,
            inventory_proximity_score = $6,
            record_quality_score = $7,
            contactability_score = $8,
            thesis_type = $9,
            updated_at = NOW()
        WHERE id = $10
      `, [
        scores.thesis_strength_score,
        scores.timing_freshness_score,
        scores.tradability_market_fit_score,
        scores.outreach_readiness_score,
        scores.role_relevance_score,
        scores.inventory_proximity_score,
        scores.record_quality_score,
        scores.contactability_score,
        scores.thesis_type,
        contact.id
      ]);

      updatedCount++;
      if (updatedCount % 50 === 0) {
        console.log(`Recalculated ${updatedCount} contacts...`);
      }
    }

    console.log(`\nBackfill complete!`);
    console.log(`Successfully recalculated & updated: ${updatedCount} contacts.`);
    console.log(`Skipped: ${skippedCount} contacts.`);

  } catch (err: any) {
    console.error("Backfill failed:", err.message || err);
  } finally {
    await client.end();
  }
}

main().catch(console.error);
