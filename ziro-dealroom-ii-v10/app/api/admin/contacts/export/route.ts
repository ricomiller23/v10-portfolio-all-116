import { NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function GET() {
  const contacts = dealroomStore.getContacts();
  let csv = "ID,FirstName,LastName,Email,Phone,OrgName,Title,Country,Type,Stage,Accredited,Consent\n";
  for (const c of contacts) {
    csv += `"${c.id}","${c.firstName}","${c.lastName}","${c.email}","${c.phone || ""}","${c.orgName || ""}","${c.title || ""}","${c.country}","${c.type}","${c.stage}","${c.accreditedStatus}","${c.consentStatus}"\n`;
  }

  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="ziro_dealroom_contacts_${new Date().toISOString().slice(0, 10)}.csv"`
    }
  });
}
