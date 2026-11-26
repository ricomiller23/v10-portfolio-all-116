import { NextResponse } from "next/server";
import { inngest } from "@/inngest/client";
import { runDailyPoll } from "@/lib/edgar/ingestion";

export async function GET(request: Request) {
  console.log(`[Cron] Triggering daily poll at ${new Date().toISOString()}`);
  
  // Try Inngest first
  try {
    await inngest.send({
      name: "edgar/daily.poll",
      data: { triggeredAt: new Date().toISOString() }
    });
    console.log(`[Cron] Event 'edgar/daily.poll' sent successfully to Inngest`);
    return NextResponse.json({ success: true, message: "Daily poll triggered via Inngest" });
  } catch (e) {
    console.warn(`[Cron] Inngest send failed, attempting direct poll fallback:`, e);
    
    // FALLBACK: Run direct poll if Inngest fails
    try {
      const result = await runDailyPoll();
      return NextResponse.json({ 
        success: true, 
        message: "Daily poll completed via direct fallback", 
        data: result 
      });
    } catch (fallbackError: unknown) {
      console.error(`[Cron] Direct poll fallback also failed:`, fallbackError);
      return NextResponse.json({ 
        success: false, 
        error: `Both Inngest and Direct Poll failed. Details: ${fallbackError.message || String(fallbackError)}` 
      }, { status: 500 });
    }
  }
}
