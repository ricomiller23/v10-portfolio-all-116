import { db } from "../lib/db";

async function main() {
  const contactsCount = await db.contacts.count();
  const contactsWithEmail = await db.contacts.count({
    where: {
      email: { not: null }
    }
  });
  
  console.log("Total contacts in public.contacts:", contactsCount);
  console.log("Contacts with email in public.contacts:", contactsWithEmail);
}

main().catch(console.error).finally(() => db.$disconnect());
