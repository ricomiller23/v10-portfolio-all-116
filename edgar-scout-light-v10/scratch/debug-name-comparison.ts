/**
 * Debug script: Compare contact_name formats vs Insider.fullName formats
 * to understand why the name matching isn't working.
 */
import { db } from '../lib/db';

async function main() {
  // Get contacts with their issuers
  const contacts = await db.contacts.findMany({
    take: 20,
    orderBy: { outreach_score: 'desc' },
    include: { issuers: true },
    where: { is_active: true }
  });

  for (const contact of contacts) {
    if (!contact.issuer_id) continue;

    const normalizedContactName = contact.contact_name
      .toLowerCase()
      .replace(/[^a-z0-9]/g, '');

    // Find ALL insiders with filings for this issuer
    const insiders = await db.insider.findMany({
      where: {
        Filing: {
          some: {
            issuerId: contact.issuer_id
          }
        }
      },
      select: { id: true, fullName: true }
    });

    console.log(`\n--- Contact: "${contact.contact_name}" (normalized: "${normalizedContactName}") | Issuer: ${contact.issuers?.issuer_name} ---`);
    
    if (insiders.length === 0) {
      console.log(`  No insiders found with filings for this issuer.`);
    } else {
      for (const ins of insiders.slice(0, 5)) {
        const normalizedInsider = ins.fullName.toLowerCase().replace(/[^a-z0-9]/g, '');
        const isMatch = normalizedInsider === normalizedContactName;
        console.log(`  Insider: "${ins.fullName}" (normalized: "${normalizedInsider}") ${isMatch ? '✅ MATCH' : ''}`);
      }
      if (insiders.length > 5) {
        console.log(`  ... and ${insiders.length - 5} more insiders`);
      }
    }
  }

  await db.$disconnect();
}

main().catch(console.error);
