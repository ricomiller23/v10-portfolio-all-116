import { inngest } from './inngest/client';

async function main() {
  console.log("Triggering manual polling...");
  await inngest.send({
    name: "edgar/daily.poll",
    data: { triggeredAt: new Date().toISOString(), manual: true }
  });
  console.log("Event sent.");
}

main().catch(console.error);
