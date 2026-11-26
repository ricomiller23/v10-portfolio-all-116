import { db } from "../lib/db";

async function main() {
  const result = await db.$queryRawUnsafe(`SELECT * FROM public.contact_queue_view LIMIT 2`);
  console.log(JSON.stringify(result, null, 2));
}

main().catch(console.error);
