import { db } from '../lib/db';
import { fetchFilingContent } from '../lib/edgar/fetchFilings';
import { extractInsiderData } from '../lib/edgar/extractInsiderData';

async function main() {
  console.log("🚀 Starting Comprehensive Insider Data Refresh...");

  const filings = await db.filing.findMany({
    where: { NOT: { insiderId: null } },
    include: { Issuer: true, Insider: true },
    orderBy: { filedAt: 'desc' }
  });

  console.log(`Found ${filings.length} filings to re-process.`);

  let updatedCount = 0;
  const processedInsiders = new Set<string>();

  for (const filing of filings) {
    if (!filing.Insider || !filing.Issuer) continue;
    
    const insiderId = filing.Insider.id;
    const targetCik = filing.Issuer.cik.padStart(10, '0');

    try {
      const content = await fetchFilingContent(targetCik, filing.accessionNumber);
      const extracted = extractInsiderData(content);

      if (extracted) {
        console.log(` ✅ Extracted: "${extracted.name}" for CIK ${extracted.cik}`);

        if (!processedInsiders.has(insiderId)) {
          await db.insider.update({
            where: { id: insiderId },
            data: {
              fullName: extracted.name,
              address1: extracted.address1 || null,
              address2: extracted.address2 || null,
              city: extracted.city || null,
              state: extracted.state || null,
              zip: extracted.zip || null,
              country: extracted.country || null,
              phone: extracted.phone || null,
            }
          });
          processedInsiders.add(insiderId);
        }

        // Update Relationship Link
        try {
          await db.insiderIssuerLink.upsert({
            where: {
              insiderId_issuerId: {
                insiderId: insiderId,
                issuerId: filing.issuerId
              }
            },
            update: {
              isDirector: extracted.isDirector,
              isOfficer: extracted.isOfficer,
              isTenPctOwn: extracted.isTenPercentOwner,
              isOther: extracted.isOther,
              officerTitle: extracted.officerTitle || extracted.otherText
            },
            create: {
              id: crypto.randomUUID(),
              insiderId: insiderId,
              issuerId: filing.issuerId,
              isDirector: extracted.isDirector || false,
              isOfficer: extracted.isOfficer || false,
              isTenPctOwn: extracted.isTenPercentOwner || false,
              isOther: extracted.isOther || false,
              officerTitle: extracted.officerTitle || extracted.otherText,
              firstSeen: filing.filedAt,
              lastSeen: filing.filedAt
            }
          });
        } catch (linkErr) {
          // ignore link errors if unique constraint fails or other minor issues
        }

        try {
          const crmIssuers = await db.issuers.findMany({ where: { cik: filing.Issuer.cik } });
          for (const crmIssuer of crmIssuers) {
            const nameFilters = [
              { contact_name: extracted.name },
              { contact_name: "Corporate Filing" },
              { contact_name: "Unknown Insider" },
              { contact_name: "Unknown Entity" }
            ];
            if (filing.Insider.fullName) {
              nameFilters.push({ contact_name: filing.Insider.fullName });
            }

            await db.contacts.updateMany({
              where: {
                issuer_id: crmIssuer.id,
                OR: nameFilters
              },
              data: {
                contact_name: extracted.name,
                role_title: extracted.officerTitle || (extracted.isDirector ? "Director" : extracted.isOfficer ? "Officer" : extracted.isTenPercentOwner ? "10% Owner" : null),
                address1: extracted.address1 || null,
                address2: extracted.address2 || null,
                city: extracted.city || null,
                state: extracted.state || null,
                zip: extracted.zip || null,
                country: extracted.country || null,
                phone: extracted.phone || null,
                updated_at: new Date()
              }
            });
          }
        } catch (crmErr) {
          console.error(` ⚠️ CRM Update Error for ${extracted.name}:`, crmErr);
        }
        updatedCount++;
      }
    } catch (e) {
      console.error(` ❌ Error in filing ${filing.accessionNumber}:`, e);
    }

    await new Promise(r => setTimeout(r, 150));
  }

  console.log(`✨ Refresh complete. Updated ${updatedCount} filings.`);
}

main().catch(console.error).finally(() => process.exit());
