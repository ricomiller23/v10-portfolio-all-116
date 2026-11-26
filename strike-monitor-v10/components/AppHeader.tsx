"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, Shield, FileText, Settings, ExternalLink } from "lucide-react";

export function AppHeader() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-border">
      <div className="max-w-[1460px] mx-auto px-4 sm:px-5 h-[56px] sm:h-[62px] flex items-center justify-between gap-3">
        {/* Brand & Tagline */}
        <div className="flex items-baseline gap-2.5 sm:gap-3 whitespace-nowrap overflow-hidden">
          <Link
            href="/"
            onClick={() => setMobileMenuOpen(false)}
            className="font-display font-extrabold text-base sm:text-lg text-text tracking-tight flex items-baseline flex-shrink-0"
          >
            STRIKE<span className="text-brand mx-0.5">|</span>MONITOR
          </Link>
          <span className="hidden md:inline text-xs text-text-muted font-medium border-l border-border pl-3 truncate">
            What was fired, when, at what — and who says so. 24-month archive.
          </span>
        </div>

        {/* Desktop Navigation */}
        <nav className="hidden sm:flex items-center gap-2 text-xs font-semibold">
          <Link
            href="/sources"
            className="px-3 py-1.5 rounded-full border border-border-strong text-text-body hover:border-brand hover:bg-brand-soft hover:text-brand-ink transition-colors"
          >
            Sources &amp; method
          </Link>
          <Link
            href="/claims"
            className="px-3 py-1.5 rounded-full border border-border-strong text-text-body hover:border-brand hover:bg-brand-soft hover:text-brand-ink transition-colors"
          >
            Claims ledger
          </Link>
          <Link
            href="/admin"
            className="px-3.5 py-1.5 rounded-full bg-brand text-white hover:bg-brand-hover transition-colors"
          >
            Admin
          </Link>
        </nav>

        {/* Mobile Menu Button & Quick Actions */}
        <div className="flex sm:hidden items-center gap-2">
          <Link
            href="/claims"
            className="px-2.5 py-1 rounded-full text-[11px] font-semibold border border-border-strong text-text-body hover:bg-bg-subtle"
          >
            Claims
          </Link>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            className="p-1.5 rounded-lg border border-border text-text-body hover:bg-bg-subtle active:scale-95 transition-transform"
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div className="sm:hidden border-t border-border bg-white p-4 space-y-3 shadow-lg animate-in slide-in-from-top-2 duration-150">
          <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
            <Link
              href="/"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg border border-border bg-bg-subtle text-text flex items-center gap-2 hover:bg-brand-soft hover:border-brand"
            >
              <span>Strikes Feed</span>
            </Link>
            <Link
              href="/archive"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg border border-border bg-bg-subtle text-text flex items-center gap-2 hover:bg-brand-soft hover:border-brand"
            >
              <span>24M Archive</span>
            </Link>
            <Link
              href="/waves"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg border border-border bg-bg-subtle text-text flex items-center gap-2 hover:bg-brand-soft hover:border-brand"
            >
              <span>Wave Log</span>
            </Link>
            <Link
              href="/front"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg border border-border bg-bg-subtle text-text flex items-center gap-2 hover:bg-brand-soft hover:border-brand"
            >
              <span>Front Lines</span>
            </Link>
            <Link
              href="/energy"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg border border-border bg-bg-subtle text-text flex items-center gap-2 hover:bg-brand-soft hover:border-brand"
            >
              <span>Energy War</span>
            </Link>
            <Link
              href="/sources"
              onClick={() => setMobileMenuOpen(false)}
              className="p-2.5 rounded-lg border border-border bg-bg-subtle text-text flex items-center gap-2 hover:bg-brand-soft hover:border-brand"
            >
              <span>Sources &amp; Bias</span>
            </Link>
          </div>

          <div className="pt-2 border-t border-border flex items-center justify-between gap-2">
            <Link
              href="/about"
              onClick={() => setMobileMenuOpen(false)}
              className="text-xs text-text-muted hover:text-brand font-medium"
            >
              Methodology &amp; Guardrails
            </Link>
            <Link
              href="/admin"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3.5 py-1.5 rounded-full bg-brand text-white text-xs font-semibold hover:bg-brand-hover"
            >
              Admin Ops
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
