"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  FileText, 
  Building2, 
  Sparkles, 
  DollarSign, 
  FolderArchive, 
  Scale, 
  TrendingUp, 
  Layers, 
  ShieldCheck,
  HelpCircle,
  FlaskConical,
  Calculator,
  Flame
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Overview", icon: LayoutDashboard },
    { href: "/executive-summary", label: "Executive Summary", icon: FileText },
    { href: "/peptides", label: "Peptide Economics & Science", icon: FlaskConical },
    { href: "/stress-test", label: "Stress-Test & Dilution Engine", icon: Calculator },
    { href: "/company", label: "The Company & Gareth Sheridan", icon: Building2 },
    { href: "/product", label: "Product & InstaRelease®", icon: Sparkles },
    { href: "/raise", label: "The Raise & Note Terms", icon: DollarSign },
    { href: "/documents", label: "Certified Documents Hub", icon: FolderArchive },
    { href: "/market", label: "Market & Proof", icon: TrendingUp },
    { href: "/diagrams/mechanism", label: "Interactive Mechanism", icon: Layers },
    { href: "/reference", label: "Glossary & Ratified Facts", icon: Scale },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-[rgba(5,8,14,0.98)] text-stone-200 border-r border-[rgba(245,211,120,0.22)] shrink-0 h-screen sticky top-0 z-30 select-none shadow-[4px_0_24px_rgba(0,0,0,0.85)]">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-5 border-b border-[rgba(245,211,120,0.18)] gap-3 bg-[rgba(7,10,16,0.92)]">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#f5d378]/25 via-[#c99636]/15 to-transparent border border-[rgba(245,211,120,0.5)] flex items-center justify-center font-black text-[#f5d378] text-sm tracking-tighter shadow-[0_4px_16px_rgba(212,164,65,0.3),inset_0_1px_1px_rgba(255,255,255,0.4)]">
          <Flame className="w-5 h-5 fill-current drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]" />
        </div>
        <div className="min-w-0">
          <div className="font-extrabold text-white text-sm tracking-tight flex items-center gap-1.5 font-mono drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
            ZIRO Dealroom II
          </div>
          <div className="text-[10px] text-[#f5d378] font-mono flex items-center gap-1.5 mt-0.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399] animate-pulse"></span>
            <span>OTC: TWSI • Restructuring</span>
          </div>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1 scrollbar-none">
        <div className="flex items-center justify-between px-3 py-1.5">
          <span className="text-[9.5px] font-mono font-bold uppercase tracking-wider text-stone-400">
            DEAL ROOM II COCKPIT
          </span>
          <span className="crest-badge text-[8px] py-0.5 px-1.5">
            ROYAL 3D
          </span>
        </div>
        {links.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs transition-all ${
                isActive
                  ? "bg-gradient-to-r from-[#f5d378] to-[#c99636] text-[#070a10] font-bold shadow-[0_4px_14px_rgba(212,164,65,0.35)]"
                  : "text-stone-300 hover:text-white hover:bg-[rgba(245,211,120,0.08)]"
              }`}
            >
              <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-[#070a10]" : "text-[#f5d378]"}`} />
              <span className="truncate">{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-4 text-[9.5px] font-mono font-bold uppercase tracking-wider text-stone-400 px-3 py-1.5">
          Management &amp; Admin
        </div>
        <Link
          href="/admin"
          className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
            pathname.startsWith("/admin")
              ? "bg-gradient-to-r from-[#f5d378] to-[#c99636] text-[#070a10] font-bold shadow-[0_4px_14px_rgba(212,164,65,0.35)]"
              : "text-[#f5d378] hover:bg-[rgba(245,211,120,0.12)] border border-[rgba(245,211,120,0.25)]"
          }`}
        >
          <ShieldCheck className="w-4 h-4 shrink-0 text-[#f5d378]" />
          <span>Admin CRM &amp; Ledger</span>
        </Link>
      </nav>

      {/* Footnote Badge */}
      <div className="p-3.5 border-t border-[rgba(245,211,120,0.18)] bg-[rgba(7,10,16,0.92)] text-[11px] text-stone-300 space-y-1">
        <div className="flex items-center gap-1.5 text-[#f5d378] font-semibold text-xs">
          <HelpCircle className="w-3.5 h-3.5" />
          <span>Restructuring Lead</span>
        </div>
        <div className="text-white truncate text-xs font-bold font-mono">Gareth Sheridan, Chairman</div>
        <div className="text-stone-400 text-[10px] font-mono">Nutriband Inc. (NASDAQ: NTRB)</div>
      </div>
    </aside>
  );
}
