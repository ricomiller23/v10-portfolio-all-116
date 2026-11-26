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
    <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
      <div className="flex items-center justify-between border-b border-slate-100 pb-3">
        <div>
          <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3] flex items-center gap-1.5">
            <Calculator className="w-4 h-4" />
            <span>Interactive Modeling</span>
          </div>
          <h2 className="text-lg font-bold text-[#1D1D1F] mt-0.5">
            Convertible Note Dilution & Ownership Calculator
          </h2>
        </div>
        <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-blue-50 text-[#0071E3] border border-blue-200">
          Real-Time Sandbox
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Controls */}
        <div className="space-y-4 text-xs">
          <div>
            <label className="block font-bold text-[#1D1D1F] mb-1">
              Your Investment Amount ($ USD)
            </label>
            <div className="flex items-center gap-2">
              <input 
                type="number"
                min={10000}
                step={5000}
                value={investment}
                onChange={(e) => setInvestment(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm font-bold text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
              />
            </div>
            <div className="flex gap-2 mt-1.5">
              {[25000, 50000, 100000, 250000].map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setInvestment(preset)}
                  className="px-2 py-1 rounded bg-slate-100 hover:bg-slate-200 text-[#475569] font-medium text-[11px]"
                >
                  ${preset.toLocaleString()}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#1D1D1F] mb-1">
                Conversion Discount (%)
              </label>
              <input 
                type="number"
                min={0}
                max={60}
                value={discount}
                onChange={(e) => setDiscount(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm font-bold text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
              />
              <span className="text-[10px] text-[#6E6E73] mt-0.5 block">Term sheet: 20%</span>
            </div>

            <div>
              <label className="block font-bold text-[#1D1D1F] mb-1">
                1-Year Interest Rate (%)
              </label>
              <input 
                type="number"
                min={0}
                max={100}
                value={interest}
                onChange={(e) => setInterest(Number(e.target.value) || 0)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm font-bold text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
              />
              <span className="text-[10px] text-[#6E6E73] mt-0.5 block">Term sheet: 20%</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-[#1D1D1F] mb-1">
                Assumed Qualified Share Price ($)
              </label>
              <input 
                type="number"
                step={0.05}
                min={0.01}
                value={sharePrice}
                onChange={(e) => setSharePrice(Number(e.target.value) || 0.01)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm font-bold text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
              />
              <span className="text-[10px] text-[#6E6E73] mt-0.5 block">Post 20:1 reverse split target</span>
            </div>

            <div>
              <label className="block font-bold text-[#1D1D1F] mb-1">
                Post-Split Share Float Base
              </label>
              <input 
                type="number"
                step={5000000}
                value={fullyDilutedShares}
                onChange={(e) => setFullyDilutedShares(Number(e.target.value) || 1)}
                className="w-full px-3 py-2 border border-slate-300 rounded-lg font-mono text-sm font-bold text-[#1D1D1F] focus:outline-none focus:ring-2 focus:ring-[#0071E3]"
              />
              <span className="text-[10px] text-[#6E6E73] mt-0.5 block">Estimated post-split cap</span>
            </div>
          </div>
        </div>

        {/* Calculated Results Card */}
        <div className="p-5 rounded-xl bg-slate-900 text-white flex flex-col justify-between space-y-4">
          <div>
            <div className="text-[11px] uppercase font-bold tracking-wider text-amber-400">
              Pro Forma Conversion Outputs
            </div>
            <div className="text-2xl font-black mt-1 text-white mono-nums">
              {sharesIssued.toLocaleString()} Shares
            </div>
            <div className="text-xs text-slate-400">
              Equivalent to <span className="text-emerald-400 font-bold">{ownershipPct}%</span> post-money ownership
            </div>
          </div>

          <div className="divide-y divide-slate-800 text-xs space-y-2 pt-2">
            <div className="flex justify-between py-1 text-slate-300">
              <span>Principal + 1-Yr Accrued Interest:</span>
              <span className="font-bold text-white mono-nums">{fmtCurrency(principalWithInterest)}</span>
            </div>
            <div className="flex justify-between py-1 text-slate-300">
              <span>Effective Conversion Price / Share:</span>
              <span className="font-bold text-emerald-400 mono-nums">{fmtCurrency(effectiveConversionPrice)}</span>
            </div>
            <div className="flex justify-between py-1 text-slate-300">
              <span>Discount Savings vs Market Price:</span>
              <span className="font-bold text-blue-400 mono-nums">{fmtCurrency(sharePrice - effectiveConversionPrice)} / share</span>
            </div>
            <div className="flex justify-between py-1 text-slate-300">
              <span>Accrued Interest Benefit:</span>
              <span className="font-bold text-amber-300 mono-nums">+{fmtCurrency(effectiveDiscountBonus)}</span>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 italic pt-1">
            * Note converts automatically at qualified financing. Subject to definitive 4.99% ownership covenant and 60-day holding restrictions.
          </div>
        </div>
      </div>
    </div>
  );
}
