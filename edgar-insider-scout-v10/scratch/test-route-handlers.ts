import { db } from "../lib/db";
import { getReadableFilingUrl } from "../lib/edgar/urls";

async function testDetailEndpoint() {
  console.log("=== Testing Detail Endpoint Logic ===");
  const contact = await db.contacts.findFirst({
    where: { contact_name: { contains: "Corrales" } },
    include: { issuers: true }
  });

  if (!contact) {
    console.error("❌ Corrales contact not found in CRM!");
    return;
  }

  console.log(`Testing contact: "${contact.contact_name}"`);
  
  let insiderIntel: any = null;
  if (contact.issuers?.cik) {
    const filingIssuer = await db.issuer.findFirst({
      where: { cik: contact.issuers.cik }
    });

    if (filingIssuer) {
      let latestFiling = null;
      if (contact.contact_name) {
        const normalizedContactName = contact.contact_name
          .toLowerCase()
          .replace(/[^a-z0-9]/g, '');

        const matchingInsiders = await db.insider.findMany({
          where: {
            Filing: {
              some: {
                issuerId: filingIssuer.id
              }
            }
          },
          select: { id: true, fullName: true }
        });

        const matchedInsider = matchingInsiders.find((ins: any) => {
          const normalizedInsiderName = ins.fullName
            .toLowerCase()
            .replace(/[^a-z0-9]/g, '');
          return normalizedInsiderName === normalizedContactName;
        });

        if (matchedInsider) {
          latestFiling = await db.filing.findFirst({
            where: {
              issuerId: filingIssuer.id,
              insiderId: matchedInsider.id
            },
            orderBy: { filedAt: 'desc' },
            include: { Insider: true, Issuer: true }
          });
        }
      }

      if (latestFiling) {
        insiderIntel = {
          latestFiling: latestFiling
        };
      }
    }
  }

  if (insiderIntel?.latestFiling) {
    const matchedName = insiderIntel.latestFiling.Insider?.fullName;
    console.log(`✅ Success: Found specific filing for insider "${matchedName}"`);
    console.log(`   Filing URL: ${getReadableFilingUrl(insiderIntel.latestFiling)}`);
    if (matchedName !== contact.contact_name) {
      console.error(`❌ FAILURE: Filing belongs to "${matchedName}", not "${contact.contact_name}"!`);
    } else {
      console.log(`✅ MATCH CORRECT!`);
    }
  } else {
    console.log(`ℹ️ No filing found (expected if no filing exists for this specific insider)`);
  }
}

async function testListEndpoint() {
  console.log("\n=== Testing List Endpoint Logic ===");
  
  const data = await db.$queryRawUnsafe(`
    SELECT *, 
      -- Filing where the insider name matches this contact's name
      (
        SELECT COALESCE(f."rawHtmlUrl", f."primaryDocUrl", f."rawXmlUrl")
        FROM public."Filing" f 
        JOIN public."Insider" ins ON f."insiderId" = ins.id
        JOIN public."Issuer" i_cap ON f."issuerId" = i_cap.id 
        WHERE i_cap.cik = public.contact_queue_view.cik 
          AND lower(regexp_replace(ins."fullName", '[^a-zA-Z0-9]+', '', 'g'))
            = lower(regexp_replace(public.contact_queue_view.contact_name, '[^a-zA-Z0-9]+', '', 'g'))
        ORDER BY f."filedAt" DESC 
        LIMIT 1
      ) as latest_filing_url 
    FROM public.contact_queue_view
    WHERE contact_name LIKE '%Corrales%'
  `) as any[];

  if (data.length === 0) {
    console.error("❌ Corrales contact not returned in list view!");
    return;
  }

  const record = data[0];
  console.log(`List view record name: "${record.contact_name}"`);
  console.log(`List view filing URL: ${record.latest_filing_url}`);
  
  if (record.latest_filing_url) {
    // Look up the filing in the database
    const url = record.latest_filing_url;
    const filing = await db.filing.findFirst({
      where: {
        OR: [
          { rawHtmlUrl: url },
          { primaryDocUrl: url },
          { rawXmlUrl: url }
        ]
      },
      include: { Insider: true }
    });
    
    const matchedName = filing?.Insider?.fullName;
    console.log(`   Filing belongs to insider: "${matchedName}"`);
    if (matchedName !== record.contact_name) {
      console.error(`❌ FAILURE: Table filing URL belongs to "${matchedName}", not "${record.contact_name}"!`);
    } else {
      console.log(`✅ MATCH CORRECT!`);
    }
  } else {
    console.log(`ℹ️ No filing URL returned (expected if no filing exists for this specific insider)`);
  }
}

async function run() {
  await testDetailEndpoint();
  await testListEndpoint();
  await db.$disconnect();
}

run().catch(console.error);
