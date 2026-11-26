import { db } from "../lib/db";

async function checkCounts() {
  const issuerCount = await db.issuer.count();
  const issuersCount = await db.issuers.count();
  const insiderCount = await db.insider.count();
  const contactsCount = await db.contacts.count();
  
  console.log({
    issuerCount,
    issuersCount,
    insiderCount,
    contactsCount
  });
}

checkCounts().catch(console.error);
