import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";

export async function GET() {
  try {
    const contacts = dealroomStore.getContacts();
    return NextResponse.json({ contacts });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    if (body.action === "add_activity") {
      const act = dealroomStore.addActivity(
        body.contactId,
        body.type || "note",
        body.summary || "Note added",
        body.userId || "admin"
      );
      return NextResponse.json({ success: true, activity: act });
    }

    const contact = dealroomStore.createContact(body);
    return NextResponse.json({ success: true, contact });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;
    if (!id) return NextResponse.json({ error: "Missing contact ID" }, { status: 400 });

    const contact = dealroomStore.updateContact(id, updates);
    return NextResponse.json({ success: true, contact });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const url = new URL(req.url);
    const clearAll = url.searchParams.get("all") === "true";
    const contactId = url.searchParams.get("id");

    if (clearAll) {
      dealroomStore.clearAllContacts();
      return NextResponse.json({ success: true, message: "All contacts removed" });
    }

    let idToDelete = contactId;
    if (!idToDelete) {
      try {
        const body = await req.json();
        if (body.all) {
          dealroomStore.clearAllContacts();
          return NextResponse.json({ success: true, message: "All contacts removed" });
        }
        idToDelete = body.id;
      } catch {}
    }

    if (!idToDelete) {
      return NextResponse.json({ error: "Missing contact ID or all=true" }, { status: 400 });
    }

    const deleted = dealroomStore.deleteContact(idToDelete);
    if (!deleted) {
      return NextResponse.json({ error: "Contact not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, deleted: true, id: idToDelete });
  } catch (e: any) {
    return NextResponse.json({ error: e.message }, { status: 500 });
  }
}
