"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search } from "lucide-react";

interface ViewSwitcherProps {
  onSearch?: (val: string) => void;
  searchValue?: string;
}

export function ViewSwitcher({ onSearch, searchValue = "" }: ViewSwitcherProps) {
  const pathname = usePathname();

  const tabs = [
    { label: "Strikes", href: "/" },
    { label: "24M Archive", href: "/archive" },
    { label: "Wave Log", href: "/waves" },
    { label: "Front Lines", href: "/front" },
    { label: "Energy War", href: "/energy" },
    { label: "Sources", href: "/sources" },
    { label: "Claims", href: "/claims" }
  ];

  return (
    <div className="max-w-[1460px] mx-auto px-3.5 sm:px-5 py-2.5 sm:py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
      {/* Horizontal scrolling tab pills on mobile */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto whitespace-nowrap flex-nowrap scrollbar-none -mx-3.5 px-3.5 sm:mx-0 sm:px-0 touch-pan-x"
        role="tablist"
      >
        {tabs.map(tab => {
          const isActive = pathname === tab.href;
          return (
            <Link
              key={tab.href}
              href={tab.href}
              role="tab"
              aria-selected={isActive}
              className={`px-3 sm:px-3.5 py-1.5 rounded-full text-[11.5px] sm:text-xs font-semibold transition-all flex-shrink-0 active:scale-95 ${
                isActive
                  ? "bg-brand-soft text-brand-ink border border-[#D3E4F8] shadow-xs font-bold"
                  : "text-text-muted hover:text-text hover:bg-bg-subtle border border-transparent"
              }`}
            >
              {tab.label}
            </Link>
          );
        })}
      </div>

      {/* Search Input */}
      <div className="relative w-full sm:w-72">
        <span className="absolute left-3 top-2.5 text-text-muted pointer-events-none">
          <Search size={14} />
        </span>
        <input
          type="search"
          value={searchValue}
          onChange={e => onSearch?.(e.target.value)}
          placeholder="Search: facility, oblast, weapon..."
          className="w-full pl-8 pr-3.5 py-1.5 bg-white border border-border-strong rounded-full text-xs text-text placeholder-text-muted focus:outline-none focus:ring-2 focus:ring-brand/30"
        />
      </div>
    </div>
  );
}
