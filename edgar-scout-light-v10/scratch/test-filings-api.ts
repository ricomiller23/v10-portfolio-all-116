import { GET } from '../app/api/filings/route';

async function test(formName: string) {
  console.log(`Testing GET /api/filings?form=${formName}...`);
  const req = new Request(`http://localhost/api/filings?form=${formName}`);
  const res = await GET(req);
  const data = await res.json();
  console.log(`Status: ${res.status}`);
  console.log(`Filing count: ${data.data?.length}`);
  if (data.data?.length > 0) {
    console.log(`Sample: ${data.data[0].id} - ${data.data[0].formType} for ${data.data[0].Issuer?.name}`);
  }
}

async function main() {
  await test("FORM_4");
  await test("FORM_3");
  await test("13D");
  await test("S1");
}

main().catch(console.error);
