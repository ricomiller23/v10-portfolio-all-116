import { NextResponse } from "next/server";
import { inngest } from "@/inngest/client";

export async function GET(request: Request) {
  await inngest.send({
    name: "otc/universe.sync",
    data: { triggeredAt: new Date().toISOString() }
  });

  return NextResponse.json({ success: true, message: "OTC universe sync triggered" });
}
