import { db } from "../lib/db";

async function main() {
  const contacts = await db.contacts.findMany({
    where: { contact_name: { contains: "Corrales" } },
    include: { issuers: true }
  });

  console.log("Full contact records:", JSON.stringify(contacts, null, 2));
}

main().catch(console.error).finally(() => db.$disconnect());
