import { db } from "../lib/db";

async function main() {
  const cik = "0001652935";
  const name = "ACTUATE THERAPEUTICS, INC.";
  const ticker = "ACTU";
  
  console.log("Upserting issuer...");
  const issuer = await db.issuers.upsert({
    where: { cik },
    update: { ticker, issuer_name: name },
    create: {
      cik,
      issuer_name: name,
      ticker,
      thesis_type: "unknown"
    }
  });
  
  console.log("Upserting contact...");
  const existingContact = await db.contacts.findFirst({
    where: { issuer_id: issuer.id }
  });
  
  if (existingContact) {
    await db.contacts.update({
      where: { id: existingContact.id },
      data: {
        contact_name: "Daniel M. Schmitt",
        role_title: "CFO / Signatory",
        legal_counsel: "Greenberg Traurig, LLP",
        accounting_firm: "Crowe LLP"
      }
    });
  } else {
    await db.contacts.create({
      data: {
        issuer_id: issuer.id,
        contact_name: "Daniel M. Schmitt",
        role_title: "CFO / Signatory",
        legal_counsel: "Greenberg Traurig, LLP",
        accounting_firm: "Crowe LLP",
        contact_type: "insider"
      }
    });
  }
  
  console.log("✅ Seeded ACTU successfully.");
}

main().catch(console.error).finally(() => db.$disconnect());
