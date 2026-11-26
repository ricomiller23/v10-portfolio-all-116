"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ShieldAlert, RefreshCw, Menu, X } from "lucide-react";
import { useRefreshOnOpen } from "@/lib/freshness";

export function Navbar() {
  const pathname = usePathname();
  const { isStale, refresh } = useRefreshOnOpen();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [{"href":"/","label":"Sanctions Radar"},{"href":"/entities","label":"Designated Entities"},{"href":"/programs","label":"Sanctions Programs"},{"href":"/archive","label":"Archive"},{"href":"/method","label":"Methodology"},{"href":"/admin","label":"Admin"}];

  return (
    <header className="border-b border-border bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 rounded-md bg-indigo-600 flex items-center justify-center text-white font-bold">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <div>
                <span className="font-display font-extrabold text-lg text-text tracking-tight">
                  SANCTIONS<span className="text-indigo-700">.WATCH</span>
                </span>
                <span className="hidden sm:inline-block ml-2 text-xs font-mono text-text-muted px-1.5 py-0.5 rounded bg-bg-subtle border border-border">
                  OFAC·EU·COMPLIANCE
                </span>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-2 xl:space-x-3 text-sm font-medium">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-1.5 rounded-md transition-colors ${
                  pathname === link.href
                    ? "bg-indigo-50 text-indigo-900 font-semibold"
                    : "text-text-muted hover:text-text hover:bg-bg-subtle"
                }`}
              >
                {link.label}
              </Link>
            ))}

            <div className="h-4 w-px bg-border mx-1" />

            <div className="flex items-center space-x-2">
              <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
                <span className="w-1.5 h-1.5 rounded-full bg-live mr-1.5 animate-pulse" />
                LIVE
              </span>
              {isStale && (
                <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-mono bg-amber-50 text-amber-700 border border-amber-200">
                  STALE
                </span>
              )}
              <button
                onClick={() => refresh()}
                className="p-1.5 text-text-muted hover:text-indigo-700 hover:bg-bg-subtle rounded-md transition-colors"
                title="Refresh Telemetry"
              >
                <RefreshCw className="w-4 h-4" />
              </button>
            </div>
          </nav>

          {/* Mobile Right Controls */}
          <div className="flex items-center space-x-2 lg:hidden">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-mono bg-emerald-50 text-emerald-700 border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-live mr-1 animate-pulse" />
              LIVE
            </span>
            <button
              onClick={() => refresh()}
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center text-text-muted hover:text-indigo-700 transition-colors"
              title="Refresh"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-md border border-border text-text hover:bg-bg-subtle transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Accessible Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-border bg-white px-4 pt-2 pb-6 space-y-1 shadow-lg animate-in fade-in slide-in-from-top-2 duration-150">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className={`flex items-center min-h-[44px] px-3 py-2 rounded-md text-base font-medium transition-colors ${
                pathname === link.href
                  ? "bg-indigo-50 text-indigo-900 font-semibold"
                  : "text-text-muted hover:text-text hover:bg-bg-subtle"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
