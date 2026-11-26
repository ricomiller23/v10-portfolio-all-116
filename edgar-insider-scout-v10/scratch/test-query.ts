import { db } from '../lib/db';

async function testQuery() {
  console.log("Querying for FORM_3 / F3...");
  const f3 = await db.filing.findMany({
    where: { formType: { in: ["FORM_3", "F3"] } },
    take: 3
  });
  console.log("F3 results:", f3.length, f3.map(f => ({ id: f.id, formType: f.formType, accessionNumber: f.accessionNumber })));

  console.log("Querying for FORM_4 / F4...");
  const f4 = await db.filing.findMany({
    where: { formType: { in: ["FORM_4", "F4"] } },
    take: 3
  });
  console.log("F4 results:", f4.length, f4.map(f => ({ id: f.id, formType: f.formType, accessionNumber: f.accessionNumber })));

  console.log("Querying for S1 / S1A...");
  const s1 = await db.filing.findMany({
    where: { formType: { in: ["S1", "S1A"] } },
    take: 3
  });
  console.log("S1 results:", s1.length, s1.map(f => ({ id: f.id, formType: f.formType, accessionNumber: f.accessionNumber })));

  console.log("Querying for SC13D / SC13G...");
  const d13 = await db.filing.findMany({
    where: { formType: { in: ["SC13D", "SC13G"] } },
    take: 3
  });
  console.log("13D results:", d13.length, d13.map(f => ({ id: f.id, formType: f.formType, accessionNumber: f.accessionNumber })));
}

testQuery().catch(console.error).finally(() => db.$disconnect());
