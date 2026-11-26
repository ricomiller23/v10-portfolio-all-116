import { db } from "../lib/db";

async function main() {
  console.log("Checking DB counts...");

  const totalContacts = await db.contacts.count();
  const contactsWithPhone = await db.contacts.count({
    where: {
      phone: { not: null }
    }
  });

  const contactsWithEmail = await db.contacts.count({
    where: {
      email: { not: null }
    }
  });

  const contactsWithBoth = await db.contacts.count({
    where: {
      phone: { not: null },
      email: { not: null }
    }
  });

  console.log(`Total contacts in database: ${totalContacts}`);
  console.log(`Contacts with phone number: ${contactsWithPhone}`);
  console.log(`Contacts with email: ${contactsWithEmail}`);
  console.log(`Contacts with both: ${contactsWithBoth}`);

  // Let's get a breakdown of contact types
  const typesBreakdown = await db.contacts.groupBy({
    by: ['contact_type'],
    _count: {
      id: true
    }
  });
  console.log("Contact Types breakdown:", typesBreakdown);

  // Let's get the 5 latest contacts with phone numbers
  const latestContacts = await db.contacts.findMany({
    where: {
      phone: { not: null }
    },
    orderBy: {
      created_at: 'desc'
    },
    take: 5,
    include: {
      issuers: true
    }
  });

  console.log("\nLatest 5 contacts with phone number:");
  latestContacts.forEach((c) => {
    console.log(` - Name: ${c.contact_name} | Phone: ${c.phone} | Issuer: ${c.issuers?.issuer_name} | Created At: ${c.created_at.toISOString()}`);
  });
}

main()
  .catch(console.error)
  .finally(() => db.$disconnect());
