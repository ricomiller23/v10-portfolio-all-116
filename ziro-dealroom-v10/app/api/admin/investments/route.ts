import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { contactId, contactName, amount, status, instrument, notes } = body;

    if (!contactId || !amount) {
      return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
    }

    const inv = dealroomStore.recordInvestment({
      contactId,
      contactName: contactName || "Investor",
      amount: Number(amount),
      status: status || "committed",
      instrument: instrument || "1-Year Convertible Note",
      notes
    });

    return NextResponse.json({ success: true, investment: inv });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
