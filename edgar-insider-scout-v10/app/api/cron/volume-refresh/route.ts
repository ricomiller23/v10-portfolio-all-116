import { NextResponse } from "next/server";
import { inngest } from "@/inngest/client";

export async function GET(request: Request) {
  await inngest.send({
    name: "issuer/volume.refresh",
    data: { triggeredAt: new Date().toISOString() }
  });

  return NextResponse.json({ success: true, message: "Volume refresh triggered" });
}
