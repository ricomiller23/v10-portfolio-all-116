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
  HelpCircle
} from "lucide-react";

export default function Sidebar() {
  const pathname = usePathname();

  const links = [
    { href: "/", label: "Overview", icon: LayoutDashboard },
    { href: "/executive-summary", label: "Executive Summary", icon: FileText },
    { href: "/company", label: "The Company", icon: Building2 },
    { href: "/product", label: "Product & Science", icon: Sparkles },
    { href: "/raise", label: "The Raise & Terms", icon: DollarSign },
    { href: "/documents", label: "Documents Hub", icon: FolderArchive },
    { href: "/reference", label: "Open Terms & Glossary", icon: Scale },
    { href: "/market", label: "Market & Proof", icon: TrendingUp },
    { href: "/diagrams/mechanism", label: "Interactive Diagrams", icon: Layers },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-64 bg-[#0B1220] text-slate-200 border-r border-slate-800 shrink-0 h-screen sticky top-0 z-30 select-none">
      {/* Brand Header */}
      <div className="h-16 flex items-center px-6 border-b border-slate-800/80 gap-3">
        <div className="w-8 h-8 rounded-lg bg-[#0071E3] flex items-center justify-center font-black text-white text-base tracking-tighter shadow-md">
          Z
        </div>
        <div>
          <div className="font-bold text-white text-sm tracking-tight flex items-center gap-1.5">
            ZIRO Health
            <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono font-bold">
              OTC: TWSI
            </span>
          </div>
          <div className="text-[11px] text-slate-400 font-medium">Investor Deal Room</div>
        </div>
      </div>

      {/* Nav List */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-2">
          Deal Room Navigation
        </div>
        {links.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href || (item.href !== "/" && pathname.startsWith(item.href));
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                isActive
                  ? "bg-[#0071E3] text-white shadow-xs font-semibold"
                  : "text-slate-300 hover:bg-slate-800/80 hover:text-white"
              }`}
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span>{item.label}</span>
            </Link>
          );
        })}

        <div className="pt-4 text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 py-2">
          Management & Admin
        </div>
        <Link
          href="/admin"
          className={`flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-semibold transition-all ${
            pathname.startsWith("/admin")
              ? "bg-amber-500 text-slate-950 font-bold"
              : "text-amber-400/90 hover:bg-amber-500/10 hover:text-amber-300"
          }`}
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Admin CRM & Ledger</span>
        </Link>
      </nav>

      {/* Footnote Badge */}
      <div className="p-4 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
        <div className="flex items-center gap-1 text-slate-300 font-medium">
          <HelpCircle className="w-3.5 h-3.5 text-blue-400" />
          <span>Support Contact</span>
        </div>
        <div className="text-slate-400 truncate text-[10px]">Kelly L. Kirchhoff, CEO</div>
        <div className="text-slate-500 text-[10px]">kelly@zirohealth.com</div>
      </div>
    </aside>
  );
}
