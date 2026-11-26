"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "next-auth/react";
import {
  LayoutDashboard,
  FileText,
  Users,
  AlertTriangle,
  Settings,
  Search,
  Shield,
  Home,
  Network,
  LogOut,
  Scale,
  Mail,
  TrendingDown,
  Briefcase,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Home", icon: Home },
  { href: "/filings", label: "Filings", icon: FileText },
  { href: "/signals", label: "Signals", icon: AlertTriangle },
  { href: "/fallen-angels", label: "Fallen Angels", icon: TrendingDown },
  { href: "/3a10", label: "3(a)(10)", icon: Scale },
  { href: "/contacts", label: "Contacts", icon: Users },
  { href: "/firms", label: "Firms & Advisors", icon: Briefcase },
  { href: "/outreach", label: "Outreach", icon: Mail },
  { href: "/ecosystem", label: "Market Map", icon: Network },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function Sidebar() {
  const pathname = usePathname();
  const { data: session } = useSession();

  return (
    <aside className="fixed inset-y-0 left-0 z-50 hidden w-[260px] flex-col border-r border-[#1B2030] bg-[#0A0C10] md:flex">
      {/* Logo */}
      <Link href="/dashboard" className="flex h-16 items-center gap-3 border-b border-[#1B2030] px-6 hover:bg-[#1B2030]/30 transition-colors">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-cyan-600">
          <Shield className="h-4 w-4 text-[#070a10]" />
        </div>
        <div>
          <span className="text-sm font-semibold tracking-tight text-[#E8ECF4]">
            EDGAR
          </span>
          <span className="ml-1 text-sm font-light tracking-tight text-cyan-400">
            Scout
          </span>
        </div>
      </Link>

      {/* Search */}
      <div className="px-4 py-3">
        <button
          onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
          className="flex w-full items-center gap-2 rounded-lg border border-[#1B2030] bg-[#0F1218] px-3 py-2 text-sm text-[#8892A6] transition-colors hover:border-[#2A3050] hover:text-[#E8ECF4] cursor-pointer"
        >
          <Search className="h-4 w-4" />
          <span>Search filings…</span>
          <kbd className="ml-auto rounded border border-[#1B2030] bg-[#070a10] px-1.5 py-0.5 text-[10px] font-mono text-[#8892A6]">
            ⌘K
          </kbd>
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 px-3 py-2">
        {navItems.map((item) => {
          const cleanPathname = pathname?.replace(/^\/v4/, "") || "";
          const isActive =
            cleanPathname === item.href || cleanPathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all duration-200 ${
                isActive
                  ? "bg-cyan-400/10 text-cyan-400 shadow-[inset_0_0_0_1px_rgba(34,211,238,0.15)]"
                  : "text-[#8892A6] hover:bg-[#1B2030]/50 hover:text-[#E8ECF4]"
              }`}
            >
              <item.icon
                className={`h-4 w-4 transition-colors ${
                  isActive
                    ? "text-cyan-400"
                    : "text-[#8892A6] group-hover:text-[#E8ECF4]"
                }`}
              />
              {item.label}
              {item.label === "Signals" && (
                <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-amber-500/20 px-1.5 text-[10px] font-bold text-amber-400">
                  3
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Bottom section */}
      <div className="border-t border-[#1B2030] p-4 flex flex-col gap-3">
        {session?.user && (
          <div className="flex items-center gap-3 rounded-lg border border-[#1B2030] bg-[#0F1218] p-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-cyan-500/20 text-cyan-400 overflow-hidden">
              {session.user.image ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={session.user.image} alt="User avatar" className="h-full w-full object-cover" />
              ) : (
                <span className="text-xs font-bold">{session.user.email?.[0]?.toUpperCase() || "U"}</span>
              )}
            </div>
            <div className="flex flex-col overflow-hidden">
              <span className="truncate text-xs font-medium text-[#E8ECF4]">{session.user.name || session.user.email}</span>
              <span className="text-[10px] text-[#8892A6]">Signed in</span>
            </div>
          </div>
        )}
        <div className="rounded-lg border border-[#1B2030] bg-[#0F1218] p-3">
          <p className="text-[10px] font-medium uppercase tracking-widest text-[#8892A6]">
            Pipeline Status
          </p>
          <div className="mt-2 flex items-center gap-2">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            <span className="text-xs text-emerald-400">Live — 14 today</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
