'use client';

import Link from 'next/link';
import { daysUntilElection } from '@/lib/utils';

export function Header() {
  const days = daysUntilElection();
  return (
    <header className="sticky top-0 z-50 bg-[#070a10]/95 backdrop-blur-md border-b border-[#f5d378]/20 shadow-lg shadow-black/40">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-b from-[#fce08c] via-[#d4a441] to-[#b8860b] flex items-center justify-center text-[#070a10] font-black text-sm shadow-lg shadow-[#d4a441]/30 group-hover:shadow-[#d4a441]/50 border border-[#f5d378] transition-all">
              BW
            </div>
            <span className="text-lg font-bold text-white tracking-tight group-hover:text-[#f5d378] transition-colors">
              Ballot Watch
            </span>
          </Link>
          <span className="crest-badge text-[10px] font-bold !bg-red-500/20 !text-red-400 !border-red-500/40 px-2 py-0.5 rounded tracking-wider uppercase">
            {days}d to Election
          </span>
        </div>
        <nav className="hidden md:flex items-center gap-2">
          {[
            { href: '/', label: 'Dashboard' },
            { href: '/senate', label: 'Senate' },
            { href: '/coverage', label: 'Coverage' },
            { href: '/sources', label: 'Sources' },
          ].map(link => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 hover:text-[#f5d378] px-3 py-1.5 rounded-lg hover:bg-[#f5d378]/10 transition-all font-medium"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
