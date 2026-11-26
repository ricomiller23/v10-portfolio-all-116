"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Users, 
  Search, 
  Download, 
  Plus, 
  ArrowLeft,
  Mail,
  Building,
  CheckCircle2,
  AlertCircle,
  Send,
  ExternalLink,
  ShieldCheck,
  ShieldAlert,
  Phone,
  Filter,
  DollarSign,
  Trash2,
  RotateCcw,
  Sparkles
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

export default function AdminContactsPage() {
  const [contacts, setContacts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [showAddModal, setShowAddModal] = useState(false);
  const [msg, setMsg] = useState("");

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    orgName: "",
    title: "",
    country: "US",
    type: "investor",
    stage: "Lead",
    accreditedStatus: "verified",
    score: 80,
    notes: ""
  });
  const [saving, setSaving] = useState(false);

  const fetchContacts = async () => {
    try {
      let serverContacts: any[] = [];
      const res = await fetch("/api/admin/contacts");
      if (res.ok) {
        const data = await res.json();
        serverContacts = (data.contacts || []).filter((c: any) => !isFakeContact(c));
      }

      // Merge with custom contacts saved in browser storage (purge any fake ones)
      let localContacts: any[] = [];
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("ziro_custom_contacts");
          if (raw) {
            const parsed = JSON.parse(raw);
            localContacts = parsed.filter((c: any) => !isFakeContact(c));
            if (localContacts.length !== parsed.length) {
              localStorage.setItem("ziro_custom_contacts", JSON.stringify(localContacts));
            }
          }
        } catch {}
      }

      const map = new Map<string, any>();
      for (const c of serverContacts) map.set(c.id, c);
      for (const c of localContacts) map.set(c.id, c);

      setContacts(Array.from(map.values()));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchContacts();
  }, []);

  const handleCreateContact = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/contacts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to create contact");

      const created = data.contact;

      // Persist to local browser storage so it survives container restarts
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("ziro_custom_contacts");
          const existing = raw ? JSON.parse(raw) : [];
          const updated = [created, ...existing.filter((x: any) => x.id !== created.id)];
          localStorage.setItem("ziro_custom_contacts", JSON.stringify(updated));
        } catch {}
      }

      setMsg(`✓ Contact ${created.firstName} ${created.lastName} registered successfully.`);
      setShowAddModal(false);
      // Reset form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        orgName: "",
        title: "",
        country: "US",
        type: "investor",
        stage: "Lead",
        accreditedStatus: "verified",
        score: 80,
        notes: ""
      });
      await fetchContacts();
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteContact = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to remove "${name}" from your contacts?`)) return;
    try {
      const res = await fetch(`/api/admin/contacts?id=${encodeURIComponent(id)}`, {
        method: "DELETE"
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to delete contact");
      }

      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("ziro_custom_contacts");
          if (raw) {
            const parsed = JSON.parse(raw);
            const updated = parsed.filter((c: any) => c.id !== id);
            localStorage.setItem("ziro_custom_contacts", JSON.stringify(updated));
          }
        } catch {}
      }

      setContacts(prev => prev.filter(c => c.id !== id));
      setMsg(`✓ Contact "${name}" removed successfully.`);
    } catch (err: any) {
      setMsg(`Error deleting contact: ${err.message}`);
    }
  };

  const handleClearAll = async () => {
    if (!window.confirm("Are you sure you want to remove all contacts and start fresh? This will clear the CRM contacts directory.")) return;
    try {
      const res = await fetch("/api/admin/contacts?all=true", {
        method: "DELETE"
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to clear contacts");
      }

      if (typeof window !== "undefined") {
        localStorage.removeItem("ziro_custom_contacts");
      }

      setContacts([]);
      setMsg("✓ All contacts removed. Directory is clean and ready for new investor leads.");
    } catch (err: any) {
      setMsg(`Error clearing contacts: ${err.message}`);
    }
  };

  const filtered = contacts.filter(c => {
    const q = search.toLowerCase();
    const matchSearch = 
      (c.firstName || "").toLowerCase().includes(q) ||
      (c.lastName || "").toLowerCase().includes(q) ||
      (c.email || "").toLowerCase().includes(q) ||
      (c.orgName || "").toLowerCase().includes(q) ||
      (c.title || "").toLowerCase().includes(q);

    const matchStage = stageFilter === "all" || c.stage === stageFilter;
    return matchSearch && matchStage;
  });

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D2D2D7]/80 pb-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            CRM DIRECTORY & PIPELINE
          </div>
          <h1 className="text-2xl font-black text-[#1D1D1F] tracking-tight flex items-center gap-2">
            <span>Investors & Contacts</span>
            <span className="text-sm px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0071E3] border border-blue-200">
              {contacts.length} Total
            </span>
          </h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Add new investor leads, verify accredited status, dispatch tracked diligence packages, and monitor pipeline stage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/admin"
            className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1 mr-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
          </Link>
          <Link
            href="/admin/pipeline"
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
          >
            Kanban Pipeline
          </Link>
          <a
            href="/api/admin/contacts/export"
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
          >
            <Download className="w-3.5 h-3.5 text-slate-600" />
            Export CSV
          </a>
          {contacts.length > 0 && (
            <button
              onClick={handleClearAll}
              className="px-3 py-1.5 rounded-lg border border-red-200 bg-red-50 text-red-600 text-xs font-semibold hover:bg-red-100 flex items-center gap-1.5 shadow-xs cursor-pointer"
              title="Clear all contacts to start fresh"
            >
              <Trash2 className="w-3.5 h-3.5" />
              Start Fresh
            </button>
          )}
          <button
            onClick={() => setShowAddModal(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0071E3] text-white hover:bg-blue-600 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            + Add Contact
          </button>
        </div>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs rounded-xl flex items-center justify-between">
          <span>{msg}</span>
          <button onClick={() => setMsg("")} className="text-emerald-400 hover:text-white font-bold ml-4 cursor-pointer">✕</button>
        </div>
      )}

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3 rounded-2xl border border-slate-200 shadow-xs">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name, email, firm, title..."
            className="w-full pl-9 pr-3 py-1.5 border border-slate-200 rounded-xl text-xs bg-slate-50/50 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-[#0071E3]/20"
          />
        </div>

        <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto pb-1 sm:pb-0 text-xs">
          {["all", "Lead", "Contacted", "Package sent", "Opened", "Meeting", "Diligence", "Soft-circled", "Committed", "Funded"].map((st) => (
            <button
              key={st}
              onClick={() => setStageFilter(st)}
              className={`px-2.5 py-1 rounded-lg font-semibold transition-colors shrink-0 cursor-pointer ${
                stageFilter === st 
                  ? "bg-[#1D1D1F] text-white" 
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st === "all" ? "All Stages" : st}
            </button>
          ))}
        </div>
      </div>

      {/* Clean Slate Empty State */}
      {!loading && contacts.length === 0 ? (
        <div className="p-10 md:p-14 text-center bg-white rounded-3xl border border-slate-200/80 shadow-xs space-y-6">
          <div className="w-16 h-16 rounded-2xl bg-blue-50 border border-blue-100 flex items-center justify-center mx-auto text-[#0071E3] shadow-inner">
            <Users className="w-8 h-8" />
          </div>
          
          <div className="max-w-md mx-auto space-y-2">
            <h2 className="text-xl font-black text-[#1D1D1F] tracking-tight">Ready for New Investor Contacts</h2>
            <p className="text-xs text-[#6E6E73] leading-relaxed">
              The CRM directory is clean with zero active records. Add your real investor leads below to dispatch tracked diligence packages, configure dynamic watermarks, and track reading engagement.
            </p>
          </div>

          <div>
            <button
              onClick={() => setShowAddModal(true)}
              className="px-6 py-3 rounded-xl text-xs font-bold bg-[#0071E3] text-white hover:bg-blue-600 transition-all inline-flex items-center gap-2 shadow-md cursor-pointer hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4" />
              + Add First Investor Contact
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 max-w-3xl mx-auto pt-6 text-left border-t border-slate-100">
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-1">
              <div className="text-[10px] uppercase font-bold tracking-wider text-[#0071E3]">Step 1</div>
              <div className="font-bold text-xs text-[#1D1D1F]">Register Investor</div>
              <div className="text-[11px] text-[#6E6E73] leading-relaxed">Input contact details, fund name, target check size, and SEC Reg D accreditation status.</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-1">
              <div className="text-[10px] uppercase font-bold tracking-wider text-[#0071E3]">Step 2</div>
              <div className="font-bold text-xs text-[#1D1D1F]">Assemble Diligence</div>
              <div className="text-[11px] text-[#6E6E73] leading-relaxed">Choose package presets (Consumer Pitch Deck v6, Investor Deck, Pro Forma Model).</div>
            </div>
            <div className="p-4 rounded-2xl bg-slate-50/70 border border-slate-200/60 space-y-1">
              <div className="text-[10px] uppercase font-bold tracking-wider text-[#0071E3]">Step 3</div>
              <div className="font-bold text-xs text-[#1D1D1F]">Dispatch & Track</div>
              <div className="text-[11px] text-[#6E6E73] leading-relaxed">Dispatch watermarked link directly via ricomiller@gmail.com and monitor opens in real-time.</div>
            </div>
          </div>
        </div>
      ) : (
        /* Contacts List Table */
        <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200 text-[#6E6E73] uppercase font-bold text-[10px]">
                  <th className="py-3 px-4">Contact & Communication</th>
                  <th className="py-3 px-4">Organization / Role</th>
                  <th className="py-3 px-4">Stage</th>
                  <th className="py-3 px-4">Accreditation</th>
                  <th className="py-3 px-4 text-right">Diligence Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">Loading CRM directory...</td>
                  </tr>
                ) : filtered.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-8 text-center text-slate-400">
                      No contacts matching filter. Click <strong>+ Add Contact</strong> above to add a new investor.
                    </td>
                  </tr>
                ) : (
                  filtered.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#1D1D1F] text-sm flex items-center gap-2">
                          <span>{c.firstName} {c.lastName}</span>
                          <span className="text-[10px] text-slate-400 font-mono">[{c.country || "US"}]</span>
                        </div>
                        <div className="text-[11px] text-[#6E6E73] flex items-center gap-1.5 mt-0.5">
                          <Mail className="w-3 h-3 text-slate-400 shrink-0" />
                          <a href={`mailto:${c.email}`} className="hover:text-[#0071E3]">{c.email}</a>
                          {c.phone && (
                            <>
                              <span className="text-slate-300">&bull;</span>
                              <Phone className="w-3 h-3 text-slate-400 shrink-0" />
                              <span>{c.phone}</span>
                            </>
                          )}
                        </div>
                      </td>

                      <td className="py-3 px-4 text-slate-700">
                        <div className="font-semibold text-[#1D1D1F]">{c.orgName || "Private Investor"}</div>
                        <div className="text-[11px] text-[#6E6E73]">{c.title || c.type || "Investor"}</div>
                      </td>

                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase inline-block ${
                          c.stage === "Funded" ? "bg-emerald-100 text-emerald-800" :
                          c.stage === "Committed" ? "bg-blue-100 text-blue-800" :
                          c.stage === "Soft-circled" ? "bg-cyan-100 text-cyan-800" :
                          c.stage === "Opened" || c.stage === "Package sent" ? "bg-purple-100 text-purple-800" :
                          c.stage === "Meeting" || c.stage === "Diligence" ? "bg-amber-100 text-amber-800" :
                          "bg-slate-100 text-slate-700"
                        }`}>
                          {c.stage}
                        </span>
                      </td>

                      <td className="py-3 px-4">
                        <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold uppercase flex items-center gap-1 w-fit ${
                          c.accreditedStatus === "verified" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                          c.accreditedStatus === "self_certified" ? "bg-blue-50 text-blue-700 border border-blue-200" :
                          "bg-amber-50 text-amber-700 border border-amber-200"
                        }`}>
                          {c.accreditedStatus === "verified" && <ShieldCheck className="w-3 h-3 text-emerald-600" />}
                          {c.accreditedStatus === "unknown" && <ShieldAlert className="w-3 h-3 text-amber-600" />}
                          {(c.accreditedStatus || "unknown").replace("_", " ")}
                        </span>
                      </td>

                      <td className="py-3 px-4 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/packages?contactId=${c.id}`}
                            className="px-2.5 py-1 rounded-lg bg-[#0071E3] text-white font-bold text-xs hover:bg-blue-600 shadow-xs flex items-center gap-1"
                          >
                            <Send className="w-3 h-3" />
                            Send Package
                          </Link>
                          <Link
                            href={`/admin/contacts/${c.id}`}
                            className="px-2.5 py-1 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold text-xs border border-slate-200"
                          >
                            Profile &rarr;
                          </Link>
                          <button
                            onClick={() => handleDeleteContact(c.id, `${c.firstName} ${c.lastName}`)}
                            title="Remove contact"
                            className="p-1.5 rounded-lg bg-slate-100 text-slate-400 hover:text-red-600 hover:bg-red-50 border border-slate-200 transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Add Contact Modal Dialog */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h2 className="text-lg font-black text-[#1D1D1F]">Add Investor / Diligence Contact</h2>
                <p className="text-xs text-[#6E6E73]">Register lead in CRM and enable tracked diligence dispatch.</p>
              </div>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateContact} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    placeholder="e.g. Garrett"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Last Name</label>
                  <input
                    type="text"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    placeholder="e.g. Sterling"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="investor@firm.com"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Phone Number</label>
                  <input
                    type="text"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+1 (555) 000-0000"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Fund / Organization Name</label>
                  <input
                    type="text"
                    value={formData.orgName}
                    onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                    placeholder="e.g. Apex Health Ventures"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Title / Role</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    placeholder="e.g. Managing Partner"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl bg-white"
                  >
                    <option value="investor">Institutional Investor</option>
                    <option value="family_office">Family Office</option>
                    <option value="angel">High Net Worth Angel</option>
                    <option value="strategic">Strategic Partner</option>
                    <option value="broker_dealer">Broker-Dealer</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Stage</label>
                  <select
                    value={formData.stage}
                    onChange={(e) => setFormData({ ...formData, stage: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl bg-white"
                  >
                    <option value="Lead">Lead</option>
                    <option value="Contacted">Contacted</option>
                    <option value="Meeting">Meeting</option>
                    <option value="Diligence">Diligence</option>
                    <option value="Soft-circled">Soft-circled</option>
                    <option value="Committed">Committed</option>
                    <option value="Funded">Funded</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Country</label>
                  <input
                    type="text"
                    value={formData.country}
                    onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                    placeholder="US / UK / IE"
                    className="w-full px-3 py-2 border rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Accredited Investor Status *</label>
                <select
                  value={formData.accreditedStatus}
                  onChange={(e) => setFormData({ ...formData, accreditedStatus: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl bg-white"
                >
                  <option value="verified">Verified (Accredited / Institutional Investor)</option>
                  <option value="self_certified">Self-Certified (Qualified Purchaser)</option>
                  <option value="unknown">Unknown (Requires verification before offering docs)</option>
                  <option value="not_accredited">Non-Accredited</option>
                </select>
                <p className="text-[10px] text-[#6E6E73] mt-1">
                  Compliance Rule: Offering term sheets require verified accreditation under SEC Reg D.
                </p>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Diligence Notes / Interest Focus</label>
                <textarea
                  rows={2}
                  value={formData.notes}
                  onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  placeholder="e.g. Target check size $50,000 - $100,000. Interested in UK territory rights and InstaMed absorption data."
                  className="w-full px-3 py-2 border rounded-xl"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 rounded-xl bg-[#0071E3] hover:bg-blue-600 text-white font-bold shadow-xs cursor-pointer"
                >
                  {saving ? "Saving Contact..." : "Save & Register Contact"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
