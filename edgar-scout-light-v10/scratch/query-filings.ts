import { db } from "../lib/db";

async function main() {
  const filing = await db.filing.findFirst({
    where: {
      accessionNumber: "0001950047-26-004976"
    },
    include: {
      Issuer: true,
      Insider: true
    }
  });

  console.log("Filing:", filing);
}

main();
