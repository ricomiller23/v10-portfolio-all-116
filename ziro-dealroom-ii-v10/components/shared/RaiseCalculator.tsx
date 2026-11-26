"use client";

import { useState } from "react";
import { Calculator, ArrowRight, DollarSign, Percent, ShieldCheck } from "lucide-react";

export default function RaiseCalculator({ defaultDiscount = 20, defaultInterest = 20 }: { defaultDiscount?: number; defaultInterest?: number }) {
  const [investment, setInvestment] = useState<number>(50000);
  const [discount, setDiscount] = useState<number>(defaultDiscount);
  const [interest, setInterest] = useState<number>(defaultInterest);
  const [sharePrice, setSharePrice] = useState<number>(0.25);
  const [fullyDilutedShares, setFullyDilutedShares] = useState<number>(50000000);

  // Calculations
  const principalWithInterest = investment * (1 + interest / 100);
  const effectiveConversionPrice = Math.max(0.001, sharePrice * (1 - discount / 100));
  const sharesIssued = Math.round(principalWithInterest / effectiveConversionPrice);
  const postMoneyShares = fullyDilutedShares + sharesIssued;
  const ownershipPct = ((sharesIssued / postMoneyShares) * 100).toFixed(2);
  const effectiveDiscountBonus = (principalWithInterest - investment);

  const fmtCurrency = (n: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 }).format(n);
  };

  return (
    <div className="card-3d p-6 sm:p-8 space-y-6">
      <div className="flex items-center justify-between border-b border-[rgba(245,211,120,0.18)] pb-3">
        <div>
          <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#f5d378] flex items-center gap-1.5">
            <Calculator className="w-4 h-4 text-[#f5d378]" />
            <span>Interactive Modeling</span>
          </div>
          <h2 className="text-lg font-bold text-white mt-0.5 font-mono">
            Convertible Note Dilution &amp; Ownership Calculator
          </h2>
        </div>
        <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-stone-900 text-[#f5d378] border border-[rgba(245,211,120,0.3)]">
          Real-Time Sandbox
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-stone-200 mb-1 font-mono">
              Your Investment Amount ($ USD)
            </label>
            <div className="flex items-center gap-2">
              <input 
                id="calc-investment-input"
                type="number"
                min={10000}
                step={5000}
                value={investment}
                onChange={(e) => setInvestment(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-[rgba(6,10,18,0.85)] border border-[rgba(245,211,120,0.3)] rounded-xl font-mono text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#f5d378]"
              />
            </div>
            <div className="flex gap-2 mt-1.5 flex-wrap">
              {[25000, 50000, 100000, 250000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInvestment(preset)}
                  className="px-2.5 py-1 rounded-lg bg-stone-900 hover:bg-stone-800 border border-stone-800 hover:border-[rgba(245,211,120,0.4)] text-stone-300 font-mono text-[11px] cursor-pointer"
                >
                  ${preset.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-200 mb-1 font-mono">
                Conversion Discount (%)
              </label>
              <input 
                type="number"
                min={0}
                max={60}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-[rgba(6,10,18,0.85)] border border-[rgba(245,211,120,0.3)] rounded-xl font-mono text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#f5d378]"
              />
              <span className="text-[10px] text-stone-400 mt-0.5 block font-mono">Term sheet: 20%</span>
            </div>

            <div>
              <label className="block font-bold text-stone-200 mb-1 font-mono">
                1-Year Interest Rate (%)
              </label>
              <input 
                type="number"
                min={0}
                max={100}
                value={interest}
                onChange={(e) => setInterest(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 bg-[rgba(6,10,18,0.85)] border border-[rgba(245,211,120,0.3)] rounded-xl font-mono text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#f5d378]"
              />
              <span className="text-[10px] text-stone-400 mt-0.5 block font-mono">Term sheet: 20%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-stone-200 mb-1 font-mono">
                Assumed Share Price ($)
              </label>
              <input 
                type="number"
                step={0.05}
                min={0.01}
                value={sharePrice}
                onChange={(e) => setSharePrice(Number(e.target.value) || 0.01)}
                className="w-full px-3 py-2 bg-[rgba(6,10,18,0.85)] border border-[rgba(245,211,120,0.3)] rounded-xl font-mono text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#f5d378]"
              />
              <span className="text-[10px] text-stone-400 mt-0.5 block font-mono">Post-split target</span>
            </div>

            <div>
              <label className="block font-bold text-stone-200 mb-1 font-mono">
                Share Float Base
              </label>
              <input 
                type="number"
                step={5000000}
                value={fullyDilutedShares}
                onChange={(e) => setFullyDilutedShares(Number(e.target.value) || 1)}
                className="w-full px-3 py-2 bg-[rgba(6,10,18,0.85)] border border-[rgba(245,211,120,0.3)] rounded-xl font-mono text-sm font-bold text-white focus:outline-none focus:ring-2 focus:ring-[#f5d378]"
              />
              <span className="text-[10px] text-stone-400 mt-0.5 block font-mono">Estimated post-split cap</span>
            </div>
          </div>
        </div>

        {/* Calculated Results Card */}
        <div className="panel-inset-3d p-5 flex flex-col justify-between space-y-4">
          <div>
            <div className="text-[11px] uppercase font-mono font-bold tracking-wider text-[#f5d378]">
              Pro Forma Conversion Outputs
            </div>
            <div className="text-2xl font-black mt-1 text-white mono-nums">
              {sharesIssued.toLocaleString()} Shares
            </div>
            <div className="text-xs text-stone-400">
              Equivalent to <span className="text-emerald-400 font-bold font-mono">{ownershipPct}%</span> post-money ownership
            </div>
          </div>

          <div className="space-y-2 border-t border-[rgba(245,211,120,0.15)] pt-3 text-xs font-mono">
            <div className="flex justify-between text-stone-400">
              <span>Principal + 1Y Accrued Interest:</span>
              <span className="font-bold text-white">{fmtCurrency(principalWithInterest)}</span>
            </div>
            <div className="flex justify-between text-stone-400">
              <span>Effective Conversion Price / Share:</span>
              <span className="font-bold text-[#f5d378]">${effectiveConversionPrice.toFixed(4)}</span>
            </div>
            <div className="flex justify-between text-stone-400">
              <span>Effective Discount &amp; Interest Bonus:</span>
              <span className="font-bold text-emerald-400">+{fmtCurrency(effectiveDiscountBonus)}</span>
            </div>
          </div>

          <div className="text-[10px] text-stone-400 bg-stone-950/60 p-2.5 rounded-lg border border-stone-800 leading-relaxed">
            Note: Reflects standard 1-year convertible promissory note terms. Figures are illustrative pro forma estimates and do not constitute an offer of securities.
          </div>
        </div>
      </div>
    </div>
  );
}
