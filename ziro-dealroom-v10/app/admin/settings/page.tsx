"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Settings, 
  ArrowLeft, 
  Download, 
  ShieldCheck, 
  Eye, 
  Save, 
  AlertTriangle 
} from "lucide-react";

export default function AdminSettingsPage() {
  const [showProgress, setShowProgress] = useState(true);
  const [appName, setAppName] = useState("ZIRO Deal Room");
  const [msg, setMsg] = useState("");

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setMsg("✓ Settings updated successfully.");
  };

  return (
    <div className="space-y-6 max-w-2xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-[#D2D2D7]/80 pb-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            CONFIGURATION
          </div>
          <h1 className="text-2xl font-black text-[#1D1D1F] tracking-tight">
            Deal Room Settings
          </h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Manage global visibility controls, telemetry settings, and CRM backups.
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
        <div className="p-3 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs rounded-xl font-medium">
          {msg}
        </div>
      )}

      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6 text-xs">
        <form onSubmit={handleSave} className="space-y-5">
          <div>
            <label className="block font-bold text-slate-800 mb-1">Application Title</label>
            <input 
              type="text" 
              value={appName} 
              onChange={e => setAppName(e.target.value)}
              className="w-full px-3 py-2 border rounded-lg"
            />
          </div>

          <div className="pt-2 border-t border-slate-100 space-y-3">
            <div className="font-bold text-slate-900 text-sm">Public Visibility Controls</div>
            <label className="flex items-start gap-2.5 cursor-pointer">
              <input 
                type="checkbox" 
                checked={showProgress} 
                onChange={e => setShowProgress(e.target.checked)} 
                className="mt-0.5 rounded text-[#0071E3]"
              />
              <div>
                <span className="font-bold text-slate-800">Display Raise Progress Bar on Public Routes</span>
                <p className="text-[11px] text-[#6E6E73] mt-0.5">
                  When enabled, viewers see total committed funds and progress percentage. When disabled, the header pill shows only target instrument.
                </p>
              </div>
            </label>
          </div>

          <div className="pt-4 border-t border-slate-100 flex justify-end">
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#0071E3] text-white font-bold hover:bg-blue-600 shadow-xs flex items-center gap-1.5"
            >
              <Save className="w-3.5 h-3.5" />
              Save Configuration
            </button>
          </div>
        </form>

        {/* Data Export Card */}
        <div className="pt-6 border-t border-slate-200 space-y-3">
          <div className="font-bold text-slate-900 text-sm">CRM Data Portability &amp; Backups</div>
          <p className="text-slate-600 text-[11px]">
            Export complete CRM records, activity chronologies, and investment ledger entries in CSV format.
          </p>
          <a
            href="/api/admin/contacts/export"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs"
          >
            <Download className="w-3.5 h-3.5" />
            Download Complete Contacts CSV
          </a>
        </div>
      </div>
    </div>
  );
}
