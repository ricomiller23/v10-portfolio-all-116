import { db } from "../lib/db";

async function main() {
  const filingsCount = await db.filing.count();
  const issuersCount = await db.issuer.count();
  const pluralIssuersCount = await db.issuers.count();
  const insidersCount = await db.insider.count();
  const contactsCount = await db.contacts.count();
  const linksCount = await db.insiderIssuerLink.count();

  const form3Count = await db.filing.count({ where: { formType: "F3" } });
  const form4Count = await db.filing.count({ where: { formType: "F4" } });
  const formS1Count = await db.filing.count({ where: { formType: "S1" } });
  const formS1ACount = await db.filing.count({ where: { formType: "S1A" } });
  const form13DCount = await db.filing.count({ where: { formType: "SC13D" } });
  const form13GCount = await db.filing.count({ where: { formType: "SC13G" } });
  const form3a10Count = await db.filing.count({ where: { has3a10: true } });

  console.log("=== Edgar Insider Scout DB Counts ===");
  console.log("Filing count:", filingsCount);
  console.log("  Form 3 (F3):", form3Count);
  console.log("  Form 4 (F4):", form4Count);
  console.log("  Form S-1 (S1):", formS1Count);
  console.log("  Form S-1/A (S1A):", formS1ACount);
  console.log("  Form SC 13D (SC13D):", form13DCount);
  console.log("  Form SC 13G (SC13G):", form13GCount);
  console.log("  Has 3a10:", form3a10Count);
  console.log("Issuer count (legacy):", issuersCount);
  console.log("Issuers count (CRM):", pluralIssuersCount);
  console.log("Insider count (legacy):", insidersCount);
  console.log("Contacts count (CRM):", contactsCount);
  console.log("InsiderIssuerLink count:", linksCount);
}

main().catch(console.error);
