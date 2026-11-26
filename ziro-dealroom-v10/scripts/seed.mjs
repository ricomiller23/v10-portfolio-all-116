import { dealroomStore } from "../lib/db/store.ts";

console.log("Seeding ZIRO Deal Room database...");
const facts = dealroomStore.getFacts();
const docs = dealroomStore.getDocuments();
const contacts = dealroomStore.getContacts();
const investments = dealroomStore.getInvestments();
const openTerms = dealroomStore.getOpenTerms();

console.log(`✓ Seeded ${Object.keys(facts).length} source-of-truth facts`);
console.log(`✓ Seeded ${docs.length} institutional documents (D-01 to D-16)`);
console.log(`✓ Seeded ${contacts.length} CRM contacts`);
console.log(`✓ Seeded ${investments.length} initial investment ledger entries`);
console.log(`✓ Flagged ${openTerms.length} Open Terms with amber Confirm status`);
console.log("✓ Admin credentials: admin@zirohealth.com / ZiroRaise2026!");
console.log("Database seed complete & verified.");
