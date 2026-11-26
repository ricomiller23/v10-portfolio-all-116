"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShieldAlert, Sparkles, FolderLock, ExternalLink } from "lucide-react";
import RaisePill from "./RaisePill";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full h-14 bg-white/85 backdrop-blur-md border-b border-[#D2D2D7]/80 flex items-center justify-between px-4 sm:px-6">
      {/* Left: Mobile Toggle & Brand */}
      <div className="flex items-center gap-3">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-1.5 rounded-md hover:bg-slate-100 text-[#1D1D1F]"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        <Link href="/" className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-md bg-[#0071E3] flex items-center justify-center font-black text-white text-xs lg:hidden shadow-xs">
            Z
          </div>
          <span className="font-bold text-sm tracking-tight text-[#1D1D1F]">
            ZIRO <span className="font-normal text-[#6E6E73]">Deal Room</span>
          </span>
        </Link>
      </div>

      {/* Center / Right: Raise Pill and Action links */}
      <div className="flex items-center gap-3">
        <RaisePill />

        <Link
          href="/admin"
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-[#1D1D1F] text-white hover:bg-[#2C2C2E] transition-all shadow-xs"
        >
          <FolderLock className="w-3.5 h-3.5 text-amber-400" />
          <span>Admin Hub</span>
        </Link>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-14 bg-[#0B1220] border-b border-slate-800 text-white p-5 space-y-3 z-50 shadow-2xl">
          <div className="text-[10px] uppercase font-bold tracking-wider text-slate-400">Navigation</div>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <Link onClick={() => setMobileOpen(false)} href="/" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">Overview</Link>
            <Link onClick={() => setMobileOpen(false)} href="/executive-summary" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">Executive Summary</Link>
            <Link onClick={() => setMobileOpen(false)} href="/company" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">The Company</Link>
            <Link onClick={() => setMobileOpen(false)} href="/product" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">Product & Science</Link>
            <Link onClick={() => setMobileOpen(false)} href="/raise" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">The Raise</Link>
            <Link onClick={() => setMobileOpen(false)} href="/documents" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">Documents Hub</Link>
            <Link onClick={() => setMobileOpen(false)} href="/reference" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">Open Terms</Link>
            <Link onClick={() => setMobileOpen(false)} href="/market" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">Market & Proof</Link>
            <Link onClick={() => setMobileOpen(false)} href="/diagrams/mechanism" className="p-2 rounded bg-slate-800/60 hover:bg-slate-800">Diagrams</Link>
            <Link onClick={() => setMobileOpen(false)} href="/admin" className="p-2 rounded bg-amber-500 text-slate-950 font-bold">Admin Portal</Link>
          </div>
        </div>
      )}
    </header>
  );
}
