/**
 * Debug: Check how CRM issuers link to Filing Issuers
 */
import { db } from '../lib/db';

async function main() {
  // Get the contact for "Corrales Anna-Lisa"
  const contact = await db.contacts.findFirst({
    where: { contact_name: { contains: 'Corrales' } },
    include: { issuers: true }
  });

  if (!contact) {
    console.log('Contact not found');
    return;
  }

  console.log('Contact:', contact.contact_name);
  console.log('Contact issuer_id (CRM issuers table):', contact.issuer_id);
  console.log('CRM Issuer name:', contact.issuers?.issuer_name);
  console.log('CRM Issuer CIK:', contact.issuers?.cik);
  console.log('CRM Issuer ticker:', contact.issuers?.ticker);

  // Now check if there's a Filing Issuer (capital-I Issuer) with same CIK
  const crmCik = contact.issuers?.cik;
  if (crmCik) {
    const filingIssuer = await db.issuer.findFirst({
      where: { cik: crmCik }
    });

    console.log('\nFiling Issuer (by CIK match):', filingIssuer?.name, '| ID:', filingIssuer?.id);

    if (filingIssuer) {
      // Check how many filings exist for this issuer
      const filingCount = await db.filing.count({
        where: { issuerId: filingIssuer.id }
      });
      console.log('Filing count:', filingCount);

      // Get the latest filings with insider info
      const latestFilings = await db.filing.findMany({
        where: { issuerId: filingIssuer.id },
        orderBy: { filedAt: 'desc' },
        take: 5,
        include: { Insider: true }
      });

      for (const f of latestFilings) {
        console.log(`  Filing: ${f.formType} ${f.filedAt.toISOString().slice(0,10)} | Insider: ${f.Insider?.fullName || 'N/A'}`);
      }
    }
  }

  // Also check: is the contact's issuer_id the same as the filing Issuer's id?
  const filingIssuerById = await db.issuer.findFirst({
    where: { id: contact.issuer_id }
  });
  console.log('\nDirect issuer_id lookup in Filing Issuer table:', filingIssuerById?.name || 'NOT FOUND');

  await db.$disconnect();
}

main().catch(console.error);
