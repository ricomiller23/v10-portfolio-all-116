"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Layers, 
  ArrowLeft, 
  DollarSign, 
  User, 
  ChevronRight,
  Send,
  CheckCircle2,
  MoveRight
} from "lucide-react";

const FAKE_CONTACT_IDS = new Set(["c-001", "c-002", "c-003", "c-004", "c-005"]);
const FAKE_CONTACT_EMAILS = new Set([
  "a.pendleton@mayfaircapital.co.uk",
  "fgallagher@celticventures.ie",
  "marcus@vancefamilyoffice.com",
  "ereed@apexwellnesscorp.com",
  "declan@shannonhealth.ie"
]);
function isFakeContact(c: any): boolean {
  if (!c) return true;
  if (FAKE_CONTACT_IDS.has(c.id)) return true;
  if (c.email && FAKE_CONTACT_EMAILS.has(c.email.toLowerCase())) return true;
  return false;
}

export default function PipelineKanbanPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [investments, setInvestments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const stages = [
    { key: "lead", label: "Lead" },
    { key: "contacted", label: "Contacted" },
    { key: "package_sent", label: "Package sent" },
    { key: "opened", label: "Opened" },
    { key: "meeting", label: "Meeting" },
    { key: "diligence", label: "Diligence" },
    { key: "soft_circled", label: "Soft-circled" },
    { key: "committed", label: "Committed" },
    { key: "funded", label: "Funded" },
  ];

  const loadData = async () => {
    try {
      let serverContacts: any[] = [];
      const res = await fetch("/api/admin/contacts");
      if (res.ok) {
        const data = await res.json();
        serverContacts = data.contacts || [];
      }

      let localContacts: any[] = [];
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("ziro_custom_contacts");
          if (raw) localContacts = JSON.parse(raw).filter((c: any) => !isFakeContact(c));
        } catch {}
      }

      const map = new Map<string, any>();
      for (const c of serverContacts.filter((c: any) => !isFakeContact(c))) map.set(c.id, c);
      for (const c of localContacts) map.set(c.id, c);
      setContacts(Array.from(map.values()));

      const invRes = await fetch("/api/admin/investments/list");
      if (invRes.ok) {
        const invData = await invRes.json();
        setInvestments(invData.investments || []);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleMoveStage = async (contactId: string, nextStage: string) => {
    try {
      await fetch("/api/admin/contacts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: contactId, stage: nextStage })
      });

      // Update in localStorage
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("ziro_custom_contacts");
          if (raw) {
            const list = JSON.parse(raw);
            const updated = list.map((c: any) => c.id === contactId ? { ...c, stage: nextStage } : c);
            localStorage.setItem("ziro_custom_contacts", JSON.stringify(updated));
          }
        } catch {}
      }

      await loadData();
    } catch (e) {
      console.error(e);
    }
  };

  // Group contacts by stage
  const columns = stages.map(stage => {
    const stageContacts = contacts.filter(c => 
      (c.stage || "").toLowerCase() === stage.label.toLowerCase() ||
      (c.stage || "").toLowerCase() === stage.key.toLowerCase()
    );
    
    const totalDollars = stageContacts.reduce((sum, c) => {
      const invs = investments.filter(i => i.contactId === c.id && i.status !== "withdrawn");
      return sum + invs.reduce((s, i) => s + i.amount, 0);
    }, 0);

    return {
      stage,
      contacts: stageContacts,
      totalDollars
    };
  });

  return (
    <div className="space-y-6 max-w-full mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D2D2D7]/80 pb-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            CRM PIPELINE KANBAN
          </div>
          <h1 className="text-2xl font-black text-[#1D1D1F] tracking-tight flex items-center gap-2">
            <span>Deal Stages & Investor Funnel</span>
            <span className="text-sm px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0071E3] border border-blue-200">
              {contacts.length} Contacts
            </span>
          </h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Real-time pipeline progression and capital accumulation across all {stages.length} deal stages.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1 mr-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
          </Link>
          <Link
            href="/admin/contacts"
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
          >
            + Add Contact / Directory
          </Link>
        </div>
      </div>

      {/* Horizontal Scrollable Kanban Columns */}
      <div className="flex gap-4 overflow-x-auto pb-6 pt-2">
        {columns.map(({ stage, contacts: colContacts, totalDollars }, colIdx) => {
          const nextStage = colIdx < stages.length - 1 ? stages[colIdx + 1].label : null;
          return (
            <div 
              key={stage.key}
              className="w-72 shrink-0 bg-slate-100/90 rounded-2xl border border-slate-200/90 flex flex-col max-h-[75vh]"
            >
              {/* Column Header */}
              <div className="p-3.5 border-b border-slate-200/80 bg-white/60 rounded-t-2xl flex items-center justify-between">
                <div>
                  <div className="font-bold text-xs text-[#1D1D1F] flex items-center gap-1.5">
                    <span>{stage.label}</span>
                    <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-700 text-[10px] font-bold flex items-center justify-center">
                      {colContacts.length}
                    </span>
                  </div>
                  {totalDollars > 0 && (
                    <div className="text-[11px] font-bold text-emerald-700 mono-nums mt-0.5">
                      ${totalDollars.toLocaleString()} Committed
                    </div>
                  )}
                </div>
              </div>

              {/* Column Cards */}
              <div className="p-2.5 overflow-y-auto space-y-2.5 flex-1">
                {colContacts.map(c => (
                  <div 
                    key={c.id}
                    className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-xs hover:border-[#0071E3] transition-all space-y-2 text-xs"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <Link 
                          href={`/admin/contacts/${c.id}`}
                          className="font-bold text-[#1D1D1F] hover:text-[#0071E3] transition-colors"
                        >
                          {c.firstName} {c.lastName}
                        </Link>
                        <div className="text-[11px] text-[#6E6E73] truncate max-w-[170px]">
                          {c.orgName || "Private"} &bull; {c.title || "Principal"}
                        </div>
                      </div>
                      <span className="mono-nums text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">
                        {c.country || "US"}
                      </span>
                    </div>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-[10px]">
                      <Link
                        href={`/admin/packages?contactId=${c.id}`}
                        className="font-bold text-[#0071E3] hover:underline flex items-center gap-0.5"
                      >
                        <Send className="w-2.5 h-2.5" /> Send Pkg
                      </Link>

                      {nextStage && (
                        <button
                          onClick={() => handleMoveStage(c.id, nextStage)}
                          className="px-2 py-0.5 rounded bg-blue-50 text-[#0071E3] hover:bg-blue-100 font-bold flex items-center gap-1 cursor-pointer"
                          title={`Advance to ${nextStage}`}
                        >
                          <span>Advance</span>
                          <MoveRight className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}

                {colContacts.length === 0 && (
                  <div className="p-4 text-center text-slate-400 text-xs italic">
                    No contacts in this stage.
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
