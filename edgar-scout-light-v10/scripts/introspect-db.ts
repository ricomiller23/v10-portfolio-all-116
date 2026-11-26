import { db } from '../lib/db';

async function main() {
  console.log('Keys in db object:');
  const keys = Object.keys(db).filter(k => !k.startsWith('_'));
  console.log(keys);
  
  try {
    const filingCount = await (db as any).Filing.count();
    console.log('Filing count (Pascal):', filingCount);
  } catch (e: any) {
    console.log('db.Filing failed:', e.message);
  }

  try {
    const filingCount = await (db as any).filing.count();
    console.log('filing count (lower):', filingCount);
  } catch (e: any) {
    console.log('db.filing failed:', e.message);
  }

  try {
    const issuerCount = await (db as any).Issuer.count();
    console.log('Issuer count (Pascal):', issuerCount);
  } catch (e: any) {
    console.log('db.Issuer failed:', e.message);
  }

  try {
    const issuerCount = await (db as any).issuer.count();
    console.log('issuer count (lower):', issuerCount);
  } catch (e: any) {
    console.log('db.issuer failed:', e.message);
  }
}

main().catch(console.error);
