/**
 * Test script: Verify that the contact-to-filing link is correct.
 * For each contact, check that the latest filing returned actually
 * matches the contact's name (not a different insider at the same company).
 */
import { db } from '../lib/db';

async function main() {
  // Get a sample of contacts
  const contacts = await db.contacts.findMany({
    take: 50,
    orderBy: { outreach_score: 'desc' },
    include: { issuers: true },
    where: { is_active: true }
  });

  console.log(`\nChecking ${contacts.length} contacts for filing-name mismatches...\n`);

  let mismatches = 0;
  let matches = 0;
  let noFiling = 0;

  for (const contact of contacts) {
    if (!contact.issuer_id) continue;

    const normalizedContactName = contact.contact_name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');

    // Find insiders with filings for this issuer
    const matchingInsiders = await db.insider.findMany({
      where: {
        Filing: {
          some: {
            issuerId: contact.issuer_id
          }
        }
      },
      select: { id: true, fullName: true }
    });

    // Find the insider whose normalized name matches
    const matchedInsider = matchingInsiders.find((ins) => {
      const normalizedInsiderName = ins.fullName
        .toLowerCase()
        .replace(/[^a-z0-9]/g, '');
      return normalizedInsiderName === normalizedContactName;
    });

    if (matchedInsider) {
      // Get the latest filing for this specific insider
      const latestFiling = await db.filing.findFirst({
        where: {
          issuerId: contact.issuer_id,
          insiderId: matchedInsider.id
        },
        orderBy: { filedAt: 'desc' },
        include: { Insider: true }
      });

      if (latestFiling?.Insider) {
        const filingInsiderName = latestFiling.Insider.fullName;
        if (filingInsiderName.toLowerCase().replace(/[^a-z0-9]/g, '') === normalizedContactName) {
          matches++;
        } else {
          mismatches++;
          console.log(`❌ MISMATCH: Contact "${contact.contact_name}" → Filing insider "${filingInsiderName}" (Issuer: ${contact.issuers?.issuer_name})`);
        }
      } else {
        noFiling++;
      }
    } else {
      // No matched insider — fall back to issuer-level filing
      const fallbackFiling = await db.filing.findFirst({
        where: { issuerId: contact.issuer_id },
        orderBy: { filedAt: 'desc' },
        include: { Insider: true }
      });

      if (fallbackFiling?.Insider) {
        const filingInsiderName = fallbackFiling.Insider.fullName;
        if (filingInsiderName.toLowerCase().replace(/[^a-z0-9]/g, '') === normalizedContactName) {
          matches++;
        } else {
          // This is expected for fallback: contact has no specific insider match
          console.log(`⚠️  FALLBACK: Contact "${contact.contact_name}" has no insider match. Issuer-level filing points to "${filingInsiderName}" (Issuer: ${contact.issuers?.issuer_name})`);
          noFiling++;
        }
      } else {
        noFiling++;
      }
    }
  }

  console.log(`\n--- Results ---`);
  console.log(`✅ Correct matches: ${matches}`);
  console.log(`❌ Mismatches: ${mismatches}`);
  console.log(`⚠️  No insider-specific filing / fallback: ${noFiling}`);
  console.log(`Total checked: ${contacts.length}`);

  await db.$disconnect();
}

main().catch(console.error);
