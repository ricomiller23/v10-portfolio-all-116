"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function RaisePill() {
  const [target, setTarget] = useState<number>(1000000);
  const [committed, setCommitted] = useState<number>(350000);

  useEffect(() => {
    fetch("/api/admin/facts/list")
      .then((res) => res.json())
      .then((data) => {
        if (data.facts) {
          const t = data.facts["raise.target"];
          const c = data.facts["raise.committed"];
          if (t?.valueJson) setTarget(JSON.parse(t.valueJson));
          if (c?.valueJson) setCommitted(JSON.parse(c.valueJson));
        }
      })
      .catch(() => {});
  }, []);

  const pct = target > 0 ? Math.min(100, (committed / target) * 100) : 0;

  const fmtCurrency = (n: number) => {
    return new Intl.NumberFormat("en-US", { 
      style: "currency", 
      currency: "USD", 
      maximumFractionDigits: 0 
    }).format(n);
  };

  return (
    <Link 
      id="header-raise-pill"
      href="/raise"
      className="group flex items-center gap-2.5 px-3 py-1.5 rounded-xl bg-[rgba(13,19,32,0.85)] hover:bg-[rgba(20,29,48,0.95)] border border-[rgba(245,211,120,0.3)] hover:border-[rgba(245,211,120,0.6)] shadow-[0_2px_8px_rgba(0,0,0,0.6)] transition-all text-xs"
    >
      <div className="flex items-center gap-1.5 font-semibold text-[#f5d378]">
        <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_#34d399] animate-pulse" />
        <span className="text-[11px] font-mono font-bold">RAISE:</span>
        <span className="mono-nums font-bold text-white">{fmtCurrency(committed)}</span>
        <span className="text-stone-400 font-normal hidden sm:inline">of {fmtCurrency(target)}</span>
      </div>
      <div className="w-16 h-2 bg-stone-900 border border-[rgba(245,211,120,0.2)] rounded-full overflow-hidden hidden sm:block">
        <div 
          className="h-full bg-gradient-to-r from-[#f5d378] to-[#d4a441] rounded-full transition-all duration-500 shadow-[0_0_8px_rgba(245,211,120,0.4)]" 
          style={{ width: `${pct}%` }} 
        />
      </div>
      <span className="text-[10px] font-bold text-[#f5d378] mono-nums hidden sm:inline">
        {pct.toFixed(0)}%
      </span>
    </Link>
  );
}
