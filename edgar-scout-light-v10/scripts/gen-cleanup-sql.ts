import fs from 'fs';
import path from 'path';

const universePath = path.join(process.cwd(), 'lib/edgar/otc-universe.json');
const universe = JSON.parse(fs.readFileSync(universePath, 'utf8'));
const ciks = Object.keys(universe.cikToData);

// Also include any CIKs that match the name-based mapping (harder to do here)
// But 2000 CIKs is a good start.

const sql = `
-- 0. Delete dependent data
DELETE FROM public."AgedDebt"
WHERE "issuerId" IN (
  SELECT id FROM public."Issuer"
  WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')})
);

DELETE FROM public."RestrictedShareLot"
WHERE "issuerId" IN (
  SELECT id FROM public."Issuer"
  WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')})
);

DELETE FROM public."VolumeSnapshot"
WHERE "issuerId" IN (
  SELECT id FROM public."Issuer"
  WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')})
);

DELETE FROM public."InsiderIssuerLink"
WHERE "issuerId" IN (
  SELECT id FROM public."Issuer"
  WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')})
);

DELETE FROM public."contacts"
WHERE issuer_id IN (
  SELECT id FROM public."issuers"
  WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')})
);

-- 1. Delete filings for non-OTC companies
DELETE FROM public."Filing" 
WHERE "issuerId" IN (
  SELECT id FROM public."Issuer" 
  WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')})
);

-- 2. Delete plural issuers
DELETE FROM public."issuers"
WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')});

-- 4. Delete issuers
DELETE FROM public."Issuer"
WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')});

-- 5. Delete V4 data
DELETE FROM public."FilingV4"
WHERE "issuerId" IN (
  SELECT id FROM public."EntityV4"
  WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')})
);

DELETE FROM public."EntityV4"
WHERE cik NOT IN (${ciks.map(c => `'${c}'`).join(',')});
`;

fs.writeFileSync('cleanup.sql', sql);
console.log("✅ Generated cleanup.sql");
