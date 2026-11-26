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
      href="/raise"
      className="group flex items-center gap-3 px-3 py-1.5 rounded-full bg-[#0071E3]/10 hover:bg-[#0071E3]/15 border border-[#0071E3]/25 transition-all text-xs"
    >
      <div className="flex items-center gap-1.5 font-semibold text-[#0071E3]">
        <span className="w-2 h-2 rounded-full bg-[#0071E3] animate-pulse" />
        <span>Raise:</span>
        <span className="mono-nums font-bold text-[#1D1D1F]">{fmtCurrency(committed)}</span>
        <span className="text-[#6E6E73] font-normal">of {fmtCurrency(target)}</span>
      </div>
      <div className="w-16 h-2 bg-[#D2D2D7]/60 rounded-full overflow-hidden hidden sm:block">
        <div 
          className="h-full bg-[#0071E3] rounded-full transition-all duration-500" 
          style={{ width: `${pct}%` }} 
        />
      </div>
      <span className="text-[10px] font-bold text-[#0071E3] mono-nums hidden sm:inline">
        {pct.toFixed(0)}%
      </span>
    </Link>
  );
}
