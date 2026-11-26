"use client";

import { useState, useEffect, use } from "react";
import Link from "next/link";
import { 
  User, 
  Building, 
  Mail, 
  Phone, 
  MapPin, 
  Tag, 
  ShieldCheck, 
  Clock, 
  DollarSign, 
  Send, 
  FileText,
  ArrowLeft,
  Plus,
  MessageSquare,
  ChevronRight,
  ExternalLink,
  Edit
} from "lucide-react";

export default function ContactDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const [contact, setContact] = useState<any>(null);
  const [activities, setActivities] = useState<any[]>([]);
  const [sends, setSends] = useState<any[]>([]);
  const [investments, setInvestments] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Quick activity log state
  const [newNote, setNewNote] = useState("");
  const [noteType, setNoteType] = useState("call");
  const [logging, setLogging] = useState(false);
  const [msg, setMsg] = useState("");

  const loadData = async () => {
    try {
      const res = await fetch("/api/admin/contacts");
      if (res.ok) {
        const data = await res.json();
        const found = (data.contacts || []).find((c: any) => c.id === id);
        if (found) setContact(found);
      }

      const pRes = await fetch("/api/admin/packages/list");
      if (pRes.ok) {
        const pData = await pRes.json();
        setSends((pData.sends || []).filter((s: any) => s.contactId === id));
      }

      const invRes = await fetch("/api/admin/investments/list");
      if (invRes.ok) {
        const invData = await invRes.json();
        setInvestments((invData.investments || []).filter((i: any) => i.contactId === id));
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [id]);

  const handleStageChange = async (newStage: string) => {
    try {
      const res = await fetch("/api/admin/contacts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, stage: newStage })
      });
      if (res.ok) {
        setMsg(`✓ Stage updated to "${newStage}"`);
        setContact({ ...contact, stage: newStage });
        await loadData();
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleLogActivity = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    setLogging(true);
    try {
      const res = await fetch("/api/admin/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "add_activity",
          contactId: id,
          type: noteType,
          summary: `${noteType.toUpperCase()}: ${newNote}`,
          userId: "Kelly Kirchhoff"
        })
      });
      if (res.ok) {
        setNewNote("");
        setMsg("✓ Activity logged to relationship timeline.");
        await loadData();
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLogging(false);
    }
  };

  if (loading) {
    return <div className="p-8 text-center text-slate-400">Loading contact profile...</div>;
  }

  if (!contact) {
    return (
      <div className="p-8 text-center space-y-4">
        <h1 className="text-xl font-bold">Contact Not Found</h1>
        <Link href="/admin/contacts" className="text-blue-600 hover:underline">
          &larr; Back to Contacts Directory
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-300">
      <div className="flex items-center justify-between">
        <Link
          href="/admin/contacts"
          className="inline-flex items-center gap-1 text-xs font-semibold text-[#0071E3] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Contacts Directory
        </Link>
        <Link
          href={`/admin/packages?contactId=${contact.id}`}
          className="px-4 py-1.5 rounded-xl bg-[#0071E3] text-white font-bold text-xs hover:bg-blue-600 shadow-sm flex items-center gap-1.5"
        >
          <Send className="w-3.5 h-3.5" />
          Dispatch Diligence Package
        </Link>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs rounded-xl flex items-center justify-between">
          <span>{msg}</span>
          <button onClick={() => setMsg("")} className="text-emerald-400 hover:text-white font-bold ml-4">✕</button>
        </div>
      )}

      {/* Header Profile Card */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-slate-100 pb-5">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#0071E3] text-white flex items-center justify-center font-bold text-xl shadow-xs">
              {contact.firstName[0]}{(contact.lastName || " ")[0]}
            </div>
            <div>
              <h1 className="text-2xl font-black text-[#1D1D1F]">
                {contact.firstName} {contact.lastName}
              </h1>
              <div className="text-xs text-[#6E6E73] flex items-center gap-2 mt-0.5">
                <span className="font-semibold text-slate-800">{contact.title || "Principal"}</span>
                <span>&bull;</span>
                <span>{contact.orgName || "Private"}</span>
                <span>&bull;</span>
                <span className="font-mono">[{contact.country}]</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:items-end gap-1.5">
            <span className="text-[10px] uppercase font-bold text-[#6E6E73]">Current Deal Stage</span>
            <select
              value={contact.stage}
              onChange={(e) => handleStageChange(e.target.value)}
              className="px-3 py-1.5 rounded-xl text-xs font-bold uppercase bg-blue-50 text-[#0071E3] border border-blue-200 cursor-pointer"
            >
              <option value="Lead">Lead</option>
              <option value="Contacted">Contacted</option>
              <option value="Package sent">Package Sent</option>
              <option value="Opened">Opened</option>
              <option value="Meeting">Meeting</option>
              <option value="Diligence">Diligence</option>
              <option value="Soft-circled">Soft-circled</option>
              <option value="Committed">Committed</option>
              <option value="Funded">Funded</option>
            </select>
          </div>
        </div>

        {/* Contact Metadata Details */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="space-y-1">
            <div className="text-[#6E6E73] flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-slate-400" />
              <span>Email Address</span>
            </div>
            <div className="font-semibold text-[#1D1D1F]">
              <a href={`mailto:${contact.email}`} className="hover:text-blue-600">{contact.email}</a>
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-[#6E6E73] flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>Accreditation Status</span>
            </div>
            <div className="font-bold text-emerald-700 capitalize flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              {contact.accreditedStatus?.replace("_", " ")}
            </div>
          </div>

          <div className="space-y-1">
            <div className="text-[#6E6E73] flex items-center gap-1.5">
              <Tag className="w-3.5 h-3.5 text-slate-400" />
              <span>Tags</span>
            </div>
            <div className="flex gap-1 flex-wrap">
              {(contact.tags || ["Investor"]).map((t: string) => (
                <span key={t} className="px-2 py-0.5 rounded-md bg-slate-100 text-slate-700 text-[10px] font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>

        {contact.notes && (
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs text-slate-700">
            <strong>Notes / Focus:</strong> {contact.notes}
          </div>
        )}
      </div>

      {/* Quick Action: Log Meeting / Note */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
        <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
          <MessageSquare className="w-4 h-4 text-[#0071E3]" />
          Log Call, Meeting, or Diligence Note
        </h2>
        <form onSubmit={handleLogActivity} className="space-y-3 text-xs">
          <div className="flex gap-2">
            <select
              value={noteType}
              onChange={(e) => setNoteType(e.target.value)}
              className="px-3 py-2 border rounded-xl bg-slate-50 font-semibold"
            >
              <option value="call">Phone Call</option>
              <option value="meeting">Investor Meeting</option>
              <option value="email">Email Follow-Up</option>
              <option value="note">Internal Diligence Note</option>
            </select>
            <input
              type="text"
              required
              value={newNote}
              onChange={(e) => setNewNote(e.target.value)}
              placeholder="e.g. Conducted 30-min Zoom with GP; requested formulation whitepaper and capitalization cap sheet..."
              className="flex-1 px-3 py-2 border rounded-xl"
            />
            <button
              type="submit"
              disabled={logging}
              className="px-4 py-2 rounded-xl bg-[#1D1D1F] hover:bg-slate-800 text-white font-bold shrink-0"
            >
              {logging ? "Saving..." : "Add to Timeline"}
            </button>
          </div>
        </form>
      </section>

      {/* Diligence Packages & Access Sends */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
            <Send className="w-4 h-4 text-[#0071E3]" />
            Diligence Packages Dispatched ({sends.length})
          </h2>
          <Link
            href={`/admin/packages?contactId=${contact.id}`}
            className="text-xs font-bold text-[#0071E3] hover:underline flex items-center gap-1"
          >
            + Dispatch New Bundle &rarr;
          </Link>
        </div>

        {sends.length > 0 ? (
          <div className="divide-y divide-slate-100 text-xs">
            {sends.map(s => (
              <div key={s.id} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <div className="font-bold text-[#1D1D1F]">{s.packageName}</div>
                  <div className="text-[11px] text-[#6E6E73] mt-0.5">
                    Token: <code className="text-blue-600 font-mono">/p/{s.token.slice(0, 16)}...</code> &bull; Sent {new Date(s.sentAt).toLocaleDateString()}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">
                    {s.openCount} Opens
                  </span>
                  <Link
                    href={`/p/${s.token}`}
                    target="_blank"
                    className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1"
                  >
                    <span>View Portal</span>
                    <ExternalLink className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-xs text-slate-400 py-3 italic">
            No tracked diligence packages sent to this contact yet. Click <strong>Dispatch Diligence Package</strong> above.
          </div>
        )}
      </section>

      {/* Investments Ledger */}
      {investments.length > 0 && (
        <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
          <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2 border-b border-slate-100 pb-3">
            <DollarSign className="w-4 h-4 text-emerald-600" />
            Investment Commitments ({investments.length})
          </h2>
          <div className="divide-y divide-slate-100 text-xs">
            {investments.map(inv => (
              <div key={inv.id} className="py-2.5 flex items-center justify-between">
                <div>
                  <div className="font-bold text-slate-900">${inv.amount?.toLocaleString()} USD</div>
                  <div className="text-[11px] text-slate-500">{inv.instrument} &bull; {inv.status.toUpperCase()}</div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase bg-emerald-50 text-emerald-700 border border-emerald-200">
                  {inv.status}
                </span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
