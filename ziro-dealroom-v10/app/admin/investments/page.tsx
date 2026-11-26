"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  ArrowLeft, 
  Plus, 
  ShieldCheck,
  FileCheck,
  UserCheck
} from "lucide-react";

export default function AdminInvestmentsPage() {
  const [investments, setInvestments] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedContactId, setSelectedContactId] = useState("");
  const [contactName, setContactName] = useState("");
  const [amount, setAmount] = useState(50000);
  const [status, setStatus] = useState("committed");
  const [wireRef, setWireRef] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const loadData = async () => {
    try {
      const res = await fetch("/api/admin/investments/list");
      if (res.ok) {
        const data = await res.json();
        setInvestments(data.investments || []);
      }

      const cRes = await fetch("/api/admin/contacts");
      if (cRes.ok) {
        const cData = await cRes.json();
        setContacts(cData.contacts || []);
        if (cData.contacts && cData.contacts.length > 0 && !selectedContactId) {
          setSelectedContactId(cData.contacts[0].id);
          setContactName(`${cData.contacts[0].firstName} ${cData.contacts[0].lastName}`);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleContactSelect = (id: string) => {
    setSelectedContactId(id);
    const found = contacts.find(c => c.id === id);
    if (found) {
      setContactName(`${found.firstName} ${found.lastName} (${found.orgName || "Private"})`);
    }
  };

  const handleRecord = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/investments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contactId: selectedContactId || ("c-custom-" + Date.now().toString(36)),
          contactName: contactName || "Investor Entity",
          amount: Number(amount),
          status,
          instrument: "1-Year Convertible Note",
          wireRef,
          notes
        })
      });

      if (res.ok) {
        setMsg(`✓ Recorded investment commitment of $${Number(amount).toLocaleString()} successfully.`);
        setShowModal(false);
        await loadData();
      } else {
        const data = await res.json();
        throw new Error(data.error || "Failed to record investment");
      }
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const fmtCurrency = (n: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D2D2D7]/80 pb-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            CAPITAL LEDGER
          </div>
          <h1 className="text-2xl font-black text-[#1D1D1F] tracking-tight flex items-center gap-2">
            <span>Investments & Commitment Ledger</span>
            <span className="text-sm px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0071E3] border border-blue-200">
              {investments.length} Records
            </span>
          </h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Every dollar committed or funded feeds directly into live public raise progress bars and dilution calculations.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1 mr-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
          </Link>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0071E3] text-white hover:bg-blue-600 transition-all flex items-center gap-1.5 shadow-sm"
          >
            <Plus className="w-4 h-4" />
            Record Investment
          </button>
        </div>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs rounded-xl flex items-center justify-between">
          <span>{msg}</span>
          <button onClick={() => setMsg("")} className="text-emerald-400 hover:text-white font-bold ml-4">✕</button>
        </div>
      )}

      {/* Ledger Table */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[#6E6E73] uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Investor</th>
                <th className="py-3 px-4">Amount</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Instrument & Terms</th>
                <th className="py-3 px-4">Wire Reference</th>
                <th className="py-3 px-4">Committed Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {investments.map((inv) => (
                <tr key={inv.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-4 font-bold text-[#1D1D1F]">
                    {inv.contactName}
                  </td>
                  <td className="py-3 px-4 font-black text-base text-[#0071E3] mono-nums">
                    {fmtCurrency(inv.amount)}
                  </td>
                  <td className="py-3 px-4">
                    <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase inline-block ${
                      inv.status === "funded" ? "bg-emerald-100 text-emerald-800" :
                      inv.status === "committed" ? "bg-blue-100 text-blue-800" :
                      inv.status === "indicated" ? "bg-purple-100 text-purple-800" :
                      "bg-slate-100 text-slate-500"
                    }`}>
                      {inv.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-700">
                    <div className="font-semibold">{inv.instrument}</div>
                    <div className="text-[10px] text-slate-400">
                      Standard Terms &bull; 20% Discount &bull; 8% Interest
                    </div>
                  </td>
                  <td className="py-3 px-4 mono-nums text-slate-600">
                    {inv.wireRef || "—"}
                  </td>
                  <td className="py-3 px-4 text-[#6E6E73]">
                    {new Date(inv.committedAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal Dialog */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h2 className="text-lg font-black text-[#1D1D1F]">Record Investment Check</h2>
                <p className="text-xs text-[#6E6E73]">Updates live raise progress and investor CRM stage.</p>
              </div>
              <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600 font-bold">
                ✕
              </button>
            </div>

            <form onSubmit={handleRecord} className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Investor Contact</label>
                <select
                  value={selectedContactId}
                  onChange={e => handleContactSelect(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-white mb-2"
                >
                  {contacts.map(c => (
                    <option key={c.id} value={c.id}>
                      {c.firstName} {c.lastName} ({c.orgName || "Private"}) &bull; [{c.stage}]
                    </option>
                  ))}
                  <option value="custom">-- Custom Entity Name --</option>
                </select>

                <input 
                  type="text" 
                  value={contactName} 
                  onChange={e => setContactName(e.target.value)}
                  placeholder="Investor / Entity Name"
                  className="w-full px-3 py-2 border rounded-xl"
                  required 
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Investment Amount ($ USD) *</label>
                <input 
                  type="number" 
                  min={1000}
                  step={5000}
                  value={amount} 
                  onChange={e => setAmount(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl font-mono font-bold text-sm"
                  required 
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Investment Status</label>
                <select 
                  value={status} 
                  onChange={e => setStatus(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-white"
                >
                  <option value="indicated">Indicated (Soft Interest)</option>
                  <option value="committed">Committed (Docs Out / Soft-Circled)</option>
                  <option value="signed">Signed Note Agreement</option>
                  <option value="funded">Funded (Cleared Escrow Wire)</option>
                </select>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Wire Reference Number</label>
                <input 
                  type="text" 
                  value={wireRef} 
                  onChange={e => setWireRef(e.target.value)}
                  placeholder="e.g. WIRE-FED-99381"
                  className="w-full px-3 py-2 border rounded-xl font-mono" 
                />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Internal Notes</label>
                <textarea 
                  value={notes} 
                  onChange={e => setNotes(e.target.value)}
                  placeholder="Accreditation status, special covenants, or tranche notes"
                  className="w-full px-3 py-2 border rounded-xl h-14" 
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-[#0071E3] hover:bg-blue-600 text-white font-bold shadow-xs"
                >
                  {loading ? "Recording..." : "Save Investment Commitment"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
