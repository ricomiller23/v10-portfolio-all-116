"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  FolderArchive, 
  Upload, 
  CheckCircle2, 
  ArrowLeft, 
  FileText,
  ShieldCheck,
  History
} from "lucide-react";

export default function AdminDocumentsUploaderPage() {
  const [code, setCode] = useState("D-03");
  const [changeNote, setChangeNote] = useState("");
  const [uploader, setUploader] = useState("Kelly Kirchhoff");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    try {
      const res = await fetch("/api/admin/documents/upload", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          changeNote,
          user: uploader
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error);

      setMsg(`✓ Successfully incremented version for ${code}. Previous versions archived for admin view.`);
      setChangeNote("");
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const docCodes = [
    { code: "D-01", title: "Corporate Pitch Book" },
    { code: "D-02", title: "Consumer Product Pitch" },
    { code: "D-03", title: "Investor Pitch Deck (Final v5a)" },
    { code: "D-04", title: "Market Penetration & Industry Analysis" },
    { code: "D-05", title: "Shortcomings & Risk Mitigation Playbook" },
    { code: "D-06", title: "TWSI Corporate Restructuring Audit" },
    { code: "D-08", title: "Convertible Promissory Note Form (Final)" },
    { code: "D-09", title: "Pro Forma Financial Model 2026–2031" },
    { code: "D-11", title: "InstaMed Supply & Licensing Agreement" },
    { code: "D-12", title: "Telehealth Partner Framework Agreement" },
    { code: "D-13", title: "German Testing Lab Master Agreement" },
    { code: "D-14", title: "Brand & Marketing Starter Kit" },
    { code: "D-15", title: "Investor Subscription Agreement" },
    { code: "D-16", title: "TWSI to ZIRO Corporate Reset Plan" },
  ];

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D2D2D7]/80 pb-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            CERTIFIED ARTIFACT UPLOADER
          </div>
          <h1 className="text-2xl font-black text-[#1D1D1F] tracking-tight">
            Document Version Release
          </h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Auto-increments version, computes SHA-256 cryptographic hash, and logs change notes.
          </p>
        </div>

        <Link
          href="/admin"
          className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
        </Link>
      </div>

      {msg && (
        <div className="p-3 bg-slate-900 border border-slate-800 text-emerald-400 text-xs rounded-xl font-mono">
          {msg}
        </div>
      )}

      {/* Upload Form Card */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-5">
        <form onSubmit={handleUpload} className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-slate-800 mb-1">Select Document Code</label>
            <select
              value={code}
              onChange={e => setCode(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg bg-white font-mono font-bold text-sm"
            >
              {docCodes.map(d => (
                <option key={d.code} value={d.code}>
                  {d.code} — {d.title}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-800 mb-1">Authorized Uploader</label>
            <input
              type="text"
              value={uploader}
              onChange={e => setUploader(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block font-bold text-slate-800 mb-1">Change Note (Required)</label>
            <textarea
              value={changeNote}
              onChange={e => setChangeNote(e.target.value)}
              placeholder="Detail specific amendments, legal redlines, or term adjustments..."
              className="w-full px-3 py-2 border rounded-lg h-24"
              required
            />
          </div>

          <div className="p-4 bg-blue-50 border border-blue-200 rounded-xl text-blue-900 text-xs space-y-1">
            <div className="font-bold flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#0071E3]" />
              <span>Immutable Versioning Rule</span>
            </div>
            <p className="text-[11px] text-blue-800 leading-relaxed">
              &ldquo;Uploading a version is the only way a document changes. The new release immediately supersedes previous versions on all public routes while retaining historical versions for admin audit.&rdquo;
            </p>
          </div>

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl bg-[#0071E3] hover:bg-blue-600 text-white font-bold shadow-xs flex items-center gap-2"
            >
              <Upload className="w-4 h-4" />
              {loading ? "Releasing Version..." : "Publish Certified Version"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
