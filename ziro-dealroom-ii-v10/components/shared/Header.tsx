"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, FolderLock, Flame } from "lucide-react";
import RaisePill from "./RaisePill";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full h-14 bg-[#070a10] border-b border-[rgba(245,211,120,0.25)] shadow-[0_8px_24px_-8px_rgba(0,0,0,0.85)] flex items-center justify-between px-3 sm:px-6">
      {/* Left: Mobile Toggle & Brand */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0">
        <button
          id="mobile-nav-toggle-btn"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 rounded-xl text-stone-200 hover:text-[#f5d378] hover:bg-stone-900 border border-[rgba(245,211,120,0.2)] min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
          aria-label="Toggle Navigation"
        >
          {mobileOpen ? <X className="w-5 h-5 text-[#f5d378]" /> : <Menu className="w-5 h-5 text-[#f5d378]" />}
        </button>

        <Link href="/" className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#f5d378]/25 via-[#c99636]/15 to-transparent border border-[rgba(245,211,120,0.5)] flex items-center justify-center font-black text-[#f5d378] text-xs lg:hidden shadow-[0_2px_8px_rgba(212,164,65,0.3)] shrink-0">
            <Flame className="w-4 h-4 fill-current drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
          </div>
          <span className="font-extrabold text-sm tracking-tight text-white font-mono truncate">
            ZIRO <span className="text-[#f5d378]">Dealroom II</span>
          </span>
          <span className="hidden md:inline-flex">
            <span className="crest-badge text-[8.5px] py-0.5 px-2">
              ROYAL 3D SALON
            </span>
          </span>
        </Link>
      </div>

      {/* Center / Right: Raise Pill and Action links */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <RaisePill />

        <Link
          id="nav-admin-hub-btn"
          href="/admin"
          className="btn-gold-3d px-3.5 py-1.5 text-xs min-h-[38px] shadow-xs"
        >
          <FolderLock className="w-3.5 h-3.5 text-[#070a10] mr-1.5" />
          <span>Admin Hub</span>
        </Link>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div 
          id="mobile-drawer-menu"
          className="lg:hidden fixed inset-x-0 top-14 bottom-0 bg-[#070a10] z-50 p-5 overflow-y-auto space-y-4 shadow-2xl border-t border-[rgba(245,211,120,0.2)]"
        >
          <div className="flex items-center justify-between text-xs uppercase font-mono font-bold text-stone-400 tracking-wider mb-2 px-1">
            <span>ZIRO DEALROOM II NAVIGATION</span>
            <span className="crest-badge text-[8px] py-0.5 px-1.5">ROYAL 3D</span>
          </div>
          <nav className="space-y-1.5 text-sm font-semibold text-stone-200">
            <Link 
              href="/" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              Overview Dashboard
            </Link>
            <Link 
              href="/executive-summary" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              Executive Summary
            </Link>
            <Link 
              href="/peptides" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl text-[#f5d378] bg-[rgba(245,211,120,0.12)] border border-[rgba(245,211,120,0.3)] font-bold min-h-[44px] flex items-center"
            >
              Peptide Economics &amp; Science
            </Link>
            <Link 
              href="/stress-test" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl text-[#f5d378] bg-[rgba(245,211,120,0.12)] border border-[rgba(245,211,120,0.3)] font-bold min-h-[44px] flex items-center"
            >
              Stress-Test &amp; Dilution Engine
            </Link>
            <Link 
              href="/raise" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              The Raise &amp; Convertible Note
            </Link>
            <Link 
              href="/documents" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              Certified Documents Hub (24 Docs)
            </Link>
            <Link 
              href="/product" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              Product &amp; Technology
            </Link>
            <Link 
              href="/company" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              Company &amp; Leadership
            </Link>
            <Link 
              href="/market" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              Market Proof &amp; Flywheel
            </Link>
            <Link 
              href="/diagrams/mechanism" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              Interactive Mechanism Diagram
            </Link>
            <Link 
              href="/reference" 
              onClick={() => setMobileOpen(false)} 
              className="block px-3.5 py-2.5 rounded-xl hover:bg-stone-900 border border-transparent hover:border-[rgba(245,211,120,0.3)] transition-all min-h-[44px] flex items-center"
            >
              Glossary &amp; Ratified Facts
            </Link>
            <div className="pt-3 border-t border-[rgba(245,211,120,0.2)]">
              <Link 
                href="/admin" 
                onClick={() => setMobileOpen(false)} 
                className="btn-gold-3d w-full py-3 text-xs font-bold text-center flex items-center justify-center min-h-[44px]"
              >
                Admin CRM &amp; Deal Cockpit
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
