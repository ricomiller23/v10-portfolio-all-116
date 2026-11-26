import { db } from '../lib/db';

async function main() {
  try {
    const exists = await db.filing.findFirst({
      where: { accessionNumber: "test" }
    });
    console.log("Success:", exists);
  } catch (err: any) {
    console.error("Prisma Error Details:");
    console.error(err);
  }
}

main().catch(console.error);
