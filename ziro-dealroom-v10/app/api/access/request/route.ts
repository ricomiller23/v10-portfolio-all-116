import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const token = formData.get("token") as string;
    const email = formData.get("email") as string;

    const raw = dealroomStore.getRawState();
    raw.tasks.unshift({
      id: "t-" + Date.now(),
      contactId: null,
      assigneeId: "admin",
      title: `Access Request: ${email} requested refreshed materials for token ${token?.slice(0, 8)}...`,
      dueAt: new Date(Date.now() + 86400000).toISOString(),
      status: "open",
      priority: "high",
      createdBy: "System / Request Access Form"
    });

    return NextResponse.redirect(new URL("/p/thank-you", req.url), 303);
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 400 });
  }
}
