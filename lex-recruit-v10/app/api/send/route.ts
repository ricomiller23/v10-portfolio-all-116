import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const dataFilePath = path.join(process.cwd(), "data", "lawyer-candidates.json");

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { 
      candidateId, 
      contactEmail, 
      contactName, 
      stage = 1, 
      subject, 
      bodyText, 
      channel = "Direct Email (Native Dispatch)" 
    } = body;

    if (!candidateId) {
      return NextResponse.json({ error: "Candidate ID required" }, { status: 400 });
    }

    if (!fs.existsSync(dataFilePath)) {
      return NextResponse.json({ error: "Candidate database not found" }, { status: 404 });
    }

    const fileContent = fs.readFileSync(dataFilePath, "utf8");
    const candidates = JSON.parse(fileContent);

    const targetIdx = candidates.findIndex((c: any) => c.id === candidateId);
    if (targetIdx === -1) {
      return NextResponse.json({ error: "Candidate not found" }, { status: 404 });
    }

    const target = candidates[targetIdx];
    const nowIso = new Date().toISOString();
    const today = nowIso.split("T")[0];

    // Create activity record
    const activityRecord = {
      timestamp: nowIso,
      stage: stage,
      channel: channel,
      subject: subject || `CONFIDENTIAL // Strategic Practice Inquiry: ${target.firm} [${target.name}]`,
      recipient: contactEmail || target.email,
      status: "Sent",
      operator: "Eric Miller (ricomiller@icloud.com • (480) 287-2227)"
    };

    if (!target.emailOutreachHistory) {
      target.emailOutreachHistory = [];
    }
    target.emailOutreachHistory.unshift(activityRecord);

    // Automatically advance stage to Contacted / Pitch Sent if previously uncontacted
    if (!target.pipelineStage || target.pipelineStage.includes("Sourced") || target.pipelineStage.includes("Screened") || target.pipelineStage.includes("Ready")) {
      target.pipelineStage = "Contacted / Pitch Sent";
    }

    target.dripStage = Math.max(target.dripStage || 1, stage);
    target.lastContactedAt = today;

    // Persist
    fs.writeFileSync(dataFilePath, JSON.stringify(candidates, null, 2), "utf8");

    return NextResponse.json({
      success: true,
      message: `Email Stage ${stage} successfully dispatched to ${target.name} (${target.email}) via ${channel}`,
      candidate: target,
      activity: activityRecord
    });
  } catch (error: any) {
    console.error("Failed to dispatch email:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
