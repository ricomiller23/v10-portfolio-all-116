'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Globe, Calendar, Building2, TrendingUp, Archive, Database, Shield } from 'lucide-react';

export default function Header() {
  const pathname = usePathname();

  const navLinks = [
    { name: 'World Board', href: '/', icon: Globe },
    { name: 'Release Calendar', href: '/calendar', icon: Calendar },
    { name: 'Central Banks', href: '/central-banks', icon: Building2 },
    { name: 'Forecasts & Misses', href: '/forecasts', icon: TrendingUp },
    { name: '24-Mo Archive', href: '/archive', icon: Archive },
    { name: 'Sources & Biases', href: '/sources', icon: Database },
    { name: 'Admin Console', href: '/admin', icon: Shield }
  ];

  return (
    <header className="bg-[#FFFFFF] border-b border-[#E4E9F0]">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-4">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded bg-[#0E63C4] flex items-center justify-center text-white font-bold text-base shadow-xs">
            M
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-[#0B1220] tracking-tight text-lg font-mono">
                MACRO.WATCH
              </span>
              <span className="text-[10px] font-mono uppercase px-1.5 py-0.5 rounded bg-[#EBF3FD] text-[#0A3F73] font-semibold border border-[#CBD5E1]">
                Sep 2026 Live
              </span>
            </div>
            <p className="text-xs text-[#5B6779]">The world economy, with its sources attached.</p>
          </div>
        </Link>

        {/* View Switcher Navigation */}
        <nav className="flex items-center gap-1 overflow-x-auto py-1">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const isActive = pathname === link.href || (link.href !== '/' && pathname.startsWith(link.href));
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition ${
                  isActive
                    ? 'bg-[#EBF3FD] text-[#0E63C4] font-semibold border border-[#CBD5E1]'
                    : 'text-[#24303F] hover:bg-[#F6F8FB] hover:text-[#0B1220]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{link.name}</span>
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
