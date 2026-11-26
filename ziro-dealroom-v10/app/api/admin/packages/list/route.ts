import { NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function GET() {
  const sends = dealroomStore.getPackageSends();
  const contacts = dealroomStore.getContacts();
  return NextResponse.json({ sends, contacts });
}
