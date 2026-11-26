"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  Calculator, 
  TrendingUp, 
  AlertTriangle, 
  ShieldCheck, 
  DollarSign, 
  Users, 
  FileSpreadsheet, 
  ChevronRight,
  Info,
  CheckCircle2,
  Percent
} from "lucide-react";

interface ScenarioData {
  id: string;
  name: string;
  penetrationPct: number;
  totalSubscribers: number;
  annualRevenueEur: number;
  grossProfitEur: number;
  grossMarginPct: number;
  cacPerAcquisitionEur: number;
  marketingSpendEur: number;
  ebitdaEur: number;
  ebitdaMarginPct: number;
  description: string;
}

const SCENARIOS: ScenarioData[] = [
  {
    id: "s1",
    name: "Scenario 1 (Conservative)",
    penetrationPct: 0.2,
    totalSubscribers: 146000,
    annualRevenueEur: 35186000,
    grossProfitEur: 9852000,
    grossMarginPct: 28.0,
    cacPerAcquisitionEur: 110,
    marketingSpendEur: 8030000,
    ebitdaEur: 5240000,
    ebitdaMarginPct: 14.9,
    description: "Assumes only 0.20% penetration of the combined UK & Ireland adult population (73M total). Conservative adoption benchmark for institutional underwriting.",
  },
  {
    id: "s2",
    name: "Scenario 2 (Moderate)",
    penetrationPct: 0.5,
    totalSubscribers: 365000,
    annualRevenueEur: 87965000,
    grossProfitEur: 24630000,
    grossMarginPct: 28.0,
    cacPerAcquisitionEur: 95,
    marketingSpendEur: 17337500,
    ebitdaEur: 14850000,
    ebitdaMarginPct: 16.9,
    description: "Assumes 0.50% penetration driven by organic referral loops and brand ambassador campaigns with European sports figures.",
  },
  {
    id: "s3",
    name: "Scenario 3 (Aggressive / Management Case)",
    penetrationPct: 1.0,
    totalSubscribers: 730000,
    annualRevenueEur: 175930000,
    grossProfitEur: 49260000,
    grossMarginPct: 28.0,
    cacPerAcquisitionEur: 85,
    marketingSpendEur: 31025000,
    ebitdaEur: 33450000,
    ebitdaMarginPct: 19.0,
    description: "Assumes 1.00% penetration. Close approximation of management's 2030 hockey-stick model (€213M revenue with 531K members).",
  },
];

export default function StressTestPage() {
  const [selectedScenario, setSelectedScenario] = useState<ScenarioData>(SCENARIOS[0]);
  const [valuationCap, setValuationCap] = useState<number>(15000000); // $15M default cap
  const notePrincipal = 1000000; // $1,000,000

  // 50% discount effective valuation
  const effectiveValuationAtDiscount = valuationCap * 0.5;
  const ownershipAtDiscountPct = ((notePrincipal / effectiveValuationAtDiscount) * 100).toFixed(2);
  const ownershipAtCapPct = ((notePrincipal / valuationCap) * 100).toFixed(2);

  // 100% interest floor return (2.0x return of principal on maturity if uncalled)
  const interestFloorReturn = notePrincipal * 2.0;

  const fmtCurrency = (n: number, currency: string = "EUR") => {
    return new Intl.NumberFormat(currency === "EUR" ? "en-IE" : "en-US", {
      style: "currency",
      currency: currency,
      maximumFractionDigits: 0,
    }).format(n);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Eyebrow and Page Heading */}
      <div>
        <div className="text-xs uppercase tracking-widest font-bold text-[#0071E3] mb-1">
          INDEPENDENT FORENSIC SENSITIVITY MODEL
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight">
          Financial Stress-Test & Convertible Note Dilution Engine
        </h1>
        <p className="text-sm text-[#6E6E73] mt-1 max-w-3xl">
          Derived from the institutional workbook <code>Ziro_Stress_Test_Model.xlsx</code>. Stress-tests management's revenue projections against realistic population penetration ceilings and models investor dilution.
        </p>
      </div>

      {/* DeepSeek Forensic Analysis Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 text-white rounded-2xl p-6 shadow-md border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-sky-400 uppercase tracking-wider">
            <span className="w-2 h-2 rounded-full bg-sky-400 animate-pulse"></span>
            DeepSeek V4.1 Reasoning Engine Audit Finding
          </div>
          <span className="text-[10px] bg-sky-500/20 text-sky-300 border border-sky-500/30 px-2 py-0.5 rounded font-mono">
            CONFIRMED ACTIVE
          </span>
        </div>
        <div className="text-base sm:text-lg font-bold text-white">
          Why Institutional Underwriters Rely on Scenario 1 (0.2%) Over Management's 2030 Hockey Stick
        </div>
        <p className="text-xs text-slate-300 leading-relaxed max-w-4xl">
          Management models <strong>€213.6M in 2030 revenue</strong> with 531,000 paying members. In the UK and Ireland (population ~73M), this implies capturing <strong>~0.73% of the entire population</strong> as active paying health subscribers—essentially embedding the aggressive Scenario 3 as the base case. DeepSeek recommends institutional investors underwrite the conservative <strong>Scenario 1 (0.2% penetration / €35.2M revenue / €5.24M EBITDA)</strong>, which still yields strong double-digit cash flows on modest marketing expenditure.
        </p>
      </div>

      {/* Interactive Scenario Switcher */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              3-Tier Market Penetration Scenarios (UK & Ireland)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select a penetration tier to examine run-rate revenues, member counts, and cash-flow margins.
            </p>
          </div>
          <a
            href="/docs/Ziro_Stress_Test_Model.xlsx"
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Download Stress Model (.xlsx)</span>
          </a>
        </div>

        {/* Scenario Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {SCENARIOS.map((s) => {
            const isSelected = s.id === selectedScenario.id;
            return (
              <button
                key={s.id}
                onClick={() => setSelectedScenario(s)}
                className={`p-4 rounded-xl text-left transition-all border ${
                  isSelected
                    ? "bg-blue-50/80 border-[#0071E3] shadow-xs"
                    : "bg-slate-50 border-slate-200/80 hover:bg-slate-100"
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-xs font-bold ${isSelected ? "text-[#0071E3]" : "text-slate-700"}`}>
                    {s.name}
                  </span>
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    isSelected ? "bg-[#0071E3] text-white" : "bg-slate-200 text-slate-700"
                  }`}>
                    {s.penetrationPct}%
                  </span>
                </div>
                <div className="text-lg font-extrabold text-slate-900">
                  {fmtCurrency(s.annualRevenueEur)}
                </div>
                <div className="text-[11px] text-slate-500 mt-0.5">
                  {s.totalSubscribers.toLocaleString()} subscribers
                </div>
              </button>
            );
          })}
        </div>

        {/* Selected Scenario Deep-Dive Card */}
        <div className="bg-slate-50/70 p-5 sm:p-6 rounded-xl border border-slate-200/70 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <div className="text-xs font-bold text-[#0071E3] uppercase tracking-wider">
                {selectedScenario.name} Breakdown
              </div>
              <div className="text-xl font-extrabold text-slate-900 mt-0.5">
                {fmtCurrency(selectedScenario.annualRevenueEur)} Annual Revenue Run-Rate
              </div>
            </div>
            <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full self-start sm:self-auto">
              {fmtCurrency(selectedScenario.ebitdaEur)} EBITDA ({selectedScenario.ebitdaMarginPct}% Margin)
            </span>
          </div>

          <p className="text-xs text-slate-600 leading-relaxed">
            {selectedScenario.description}
          </p>

          {/* Metrics Row */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            <div className="bg-white p-3.5 rounded-lg border border-slate-200/60 shadow-2xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">Total Active Subscribers</div>
              <div className="text-base font-extrabold text-slate-900 mt-0.5 font-mono">
                {selectedScenario.totalSubscribers.toLocaleString()}
              </div>
            </div>
            <div className="bg-white p-3.5 rounded-lg border border-slate-200/60 shadow-2xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">Gross Profit (28.0% GM)</div>
              <div className="text-base font-extrabold text-emerald-600 mt-0.5 font-mono">
                {fmtCurrency(selectedScenario.grossProfitEur)}
              </div>
            </div>
            <div className="bg-white p-3.5 rounded-lg border border-slate-200/60 shadow-2xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">Modeled CAC</div>
              <div className="text-base font-extrabold text-slate-900 mt-0.5 font-mono">
                €{selectedScenario.cacPerAcquisitionEur}
              </div>
            </div>
            <div className="bg-white p-3.5 rounded-lg border border-slate-200/60 shadow-2xs">
              <div className="text-[10px] font-bold uppercase text-slate-400">Marketing Budget</div>
              <div className="text-base font-extrabold text-rose-600 mt-0.5 font-mono">
                {fmtCurrency(selectedScenario.marketingSpendEur)}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Convertible Note Dilution & Downside Floor Simulator */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="border-b border-slate-100 pb-5">
          <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2">
            <DollarSign className="w-5 h-5 text-emerald-600" />
            $1,000,000 Bridge Convertible Promissory Note Dilution Calculator
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Evaluate the <strong>50% conversion discount</strong> vs. the <strong>100% interest floor (2.0x capital return)</strong> across varying post-restructuring valuation caps.
          </p>
        </div>

        {/* Valuation Slider */}
        <div className="space-y-2">
          <div className="flex justify-between items-center">
            <label className="text-xs font-bold text-slate-800">
              Assumed Qualified Financing Valuation Cap (Pre-Money)
            </label>
            <span className="text-base font-extrabold text-[#0071E3] font-mono">
              {fmtCurrency(valuationCap, "USD")}
            </span>
          </div>
          <input
            type="range"
            min="10000000"
            max="30000000"
            step="1000000"
            value={valuationCap}
            onChange={(e) => setValuationCap(parseInt(e.target.value))}
            className="w-full accent-[#0071E3] cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-400 font-mono">
            <span>$10,000,000 (Conservative)</span>
            <span>$20,000,000 (Mid-Range)</span>
            <span>$30,000,000 (Bull Case)</span>
          </div>
        </div>

        {/* Note Economics Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Option A: Equity Conversion */}
          <div className="bg-blue-50/70 p-5 rounded-xl border border-blue-200/70 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0071E3] uppercase tracking-wider">
                Pathway A: Equity Conversion
              </span>
              <span className="text-xs font-bold bg-[#0071E3] text-white px-2 py-0.5 rounded">
                50% Discount
              </span>
            </div>
            <div className="text-xl font-extrabold text-slate-900">
              {ownershipAtDiscountPct}% Pro Forma Ownership
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              With a 50% discount, the $1.0M note converts as if the company were valued at{" "}
              <strong>{fmtCurrency(effectiveValuationAtDiscount, "USD")}</strong> (effective price per share halved).
            </p>
            <div className="pt-2 text-[11px] text-slate-500 font-mono">
              Standard Cap Ownership: {ownershipAtCapPct}% (Discount provides 2.0x equity leverage)
            </div>
          </div>

          {/* Option B: Maturity Floor Return */}
          <div className="bg-emerald-50/70 p-5 rounded-xl border border-emerald-200/70 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                Pathway B: Maturity Downside Protection
              </span>
              <span className="text-xs font-bold bg-emerald-600 text-white px-2 py-0.5 rounded">
                100% Interest Floor
              </span>
            </div>
            <div className="text-xl font-extrabold text-slate-900">
              {fmtCurrency(interestFloorReturn, "USD")} Cash Repayment
            </div>
            <p className="text-xs text-slate-600 leading-relaxed">
              If a qualified financing round does not occur prior to the 1-year maturity, the note terms mandate a 100% interest floor, guaranteeing a <strong>2.0x cash return of principal</strong>.
            </p>
            <div className="pt-2 text-[11px] text-emerald-700 font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
              <span>Full downside capital preservation floor</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
