"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { 
  Database, 
  Search, 
  CheckCircle2, 
  ShieldAlert, 
  History, 
  Save, 
  ArrowLeft,
  RefreshCw,
  Plus
} from "lucide-react";

export default function AdminFactsPage() {
  const [facts, setFacts] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [editingKey, setEditingKey] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [editReason, setEditReason] = useState("");
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const loadFacts = async () => {
    try {
      const res = await fetch("/api/admin/facts/list");
      if (res.ok) {
        const data = await res.json();
        setFacts(data.facts);
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadFacts();
  }, []);

  const handleSave = async (key: string) => {
    setSaving(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/facts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key,
          value: editValue,
          reason: editReason || "Manual admin update"
        })
      });
      if (res.ok) {
        setMsg(`✓ Updated fact "${key}" successfully.`);
        setEditingKey(null);
        await loadFacts();
      }
    } catch (e: any) {
      setMsg(`Error: ${e.message}`);
    } finally {
      setSaving(false);
    }
  };

  const handleResolveOpen = async (key: string, currentVal: any) => {
    setSaving(true);
    try {
      const res = await fetch("/api/admin/facts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key,
          value: currentVal,
          reason: "Ratified by Board / Resolved Open Term"
        })
      });
      if (res.ok) {
        setMsg(`✓ Resolved open term "${key}". Badge removed.`);
        await loadFacts();
      }
    } catch (e: any) {
      setMsg(`Error: ${e.message}`);
    } finally {
      setSaving(false);
    }
  };

  const filteredFacts = facts.filter(f => {
    const matchSearch = f.key.toLowerCase().includes(search.toLowerCase()) || f.label.toLowerCase().includes(search.toLowerCase());
    if (filter === "all") return matchSearch;
    return matchSearch && f.status === filter;
  });

  return (
    <div className="space-y-6 max-w-5xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#D2D2D7]/80 pb-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            SOURCE OF TRUTH SYSTEM
          </div>
          <h1 className="text-2xl font-black text-[#1D1D1F] tracking-tight">
            Facts Explorer & Editor
          </h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Every literal number and term is governed by this table. Updates take effect across all public pages instantly.
          </p>
        </div>

        <Link
          href="/admin"
          className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dashboard
        </Link>
      </div>

      {msg && (
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-medium">
          {msg}
        </div>
      )}

      {/* Filter and Search Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-slate-200 text-xs">
        <div className="flex items-center gap-2 w-full sm:w-72">
          <Search className="w-4 h-4 text-slate-400" />
          <input
            type="text"
            placeholder="Search key or label..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-transparent focus:outline-none text-[#1D1D1F]"
          />
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <span className="text-[#6E6E73] text-[11px] font-bold">Status:</span>
          {["all", "confirmed", "open"].map((st) => (
            <button
              key={st}
              onClick={() => setFilter(st)}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold uppercase transition-all ${
                filter === st
                  ? "bg-[#0071E3] text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Facts Table */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[#6E6E73] uppercase font-bold text-[10px]">
                <th className="py-2.5 px-4">Key</th>
                <th className="py-2.5 px-4">Label</th>
                <th className="py-2.5 px-4">Value</th>
                <th className="py-2.5 px-4">Status</th>
                <th className="py-2.5 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredFacts.map((f) => {
                let displayVal = f.valueJson;
                try { displayVal = JSON.parse(f.valueJson); } catch {}
                const isEditing = editingKey === f.key;

                return (
                  <tr key={f.key} className="hover:bg-slate-50/60 transition-colors">
                    <td className="py-3 px-4 mono-nums text-[#0071E3] font-bold text-[11px]">
                      {f.key}
                    </td>
                    <td className="py-3 px-4 font-semibold text-[#1D1D1F]">
                      {f.label}
                    </td>
                    <td className="py-3 px-4 text-slate-700">
                      {isEditing ? (
                        <div className="space-y-1.5 w-64">
                          <input
                            type="text"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-full px-2 py-1 border border-blue-400 rounded text-xs font-mono"
                          />
                          <input
                            type="text"
                            placeholder="Reason for change..."
                            value={editReason}
                            onChange={(e) => setEditReason(e.target.value)}
                            className="w-full px-2 py-1 border border-slate-300 rounded text-[11px]"
                          />
                        </div>
                      ) : (
                        <span className="mono-nums font-medium">
                          {typeof displayVal === "number" ? displayVal.toLocaleString() : String(displayVal)}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        f.status === "confirmed" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                        f.status === "open" ? "bg-amber-100 text-amber-800 border border-amber-300" :
                        "bg-slate-100 text-slate-500"
                      }`}>
                        {f.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right space-x-1.5">
                      {isEditing ? (
                        <>
                          <button
                            onClick={() => handleSave(f.key)}
                            disabled={saving}
                            className="px-2.5 py-1 rounded bg-[#0071E3] text-white font-bold text-xs hover:bg-blue-600 shadow-xs"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setEditingKey(null)}
                            className="px-2.5 py-1 rounded bg-slate-200 text-slate-700 text-xs font-medium hover:bg-slate-300"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          {f.status === "open" && (
                            <button
                              onClick={() => handleResolveOpen(f.key, displayVal)}
                              className="px-2 py-1 rounded bg-emerald-50 text-emerald-700 hover:bg-emerald-100 font-bold text-[11px] border border-emerald-200"
                              title="Ratify and remove Confirm badge"
                            >
                              Resolve
                            </button>
                          )}
                          <button
                            onClick={() => {
                              setEditingKey(f.key);
                              setEditValue(typeof displayVal === "object" ? JSON.stringify(displayVal) : String(displayVal));
                              setEditReason("");
                            }}
                            className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold text-xs"
                          >
                            Edit
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
