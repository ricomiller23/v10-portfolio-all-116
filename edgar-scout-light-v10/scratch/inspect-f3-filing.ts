import { db } from '../lib/db';

async function main() {
  const f3 = await db.filing.findMany({
    where: { formType: 'F3' as any }, // Try F3 mapping
    include: { Issuer: true }
  });

  console.log(`Filings with formType FORM_3 (${f3.length}):`);
  for (const f of f3) {
    console.log(`- ID: ${f.id}, Form: ${f.formType}, Acc: ${f.accessionNumber}, Issuer: ${f.Issuer.name}`);
  }
}

main().catch(console.error).finally(() => db.$disconnect());
