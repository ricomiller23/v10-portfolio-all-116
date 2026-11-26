import Link from "next/link";
import { dealroomStore } from "@/lib/db/store";
import { PRO_FORMA_DATA } from "@/lib/db/seed-data";
import { 
  TrendingUp, 
  BarChart3, 
  Award, 
  CheckCircle2, 
  ExternalLink,
  ShieldAlert,
  ArrowRight
} from "lucide-react";

export const dynamic = "force-dynamic";

export default function MarketPage() {
  const facts = dealroomStore.getFacts();

  const proofPoints = [
    { name: "Thriva Health (UK)", metric: "200,000+ Customers", context: "Demonstrates proven UK consumer demand for routine at-home blood biomarker kits." },
    { name: "Function Health", metric: "$2.5 Billion Valuation", context: "Surging institutional capital into preventative 100+ biomarker wellness subscription programs." },
    { name: "Hims & Hers Health", metric: "2.9M Active Subscribers", context: "Q2 2026 scale showing how telehealth gating transforms wellness into high-retention recurring revenue." },
    { name: "Wegovy Oral GLP-1", metric: "3M Prescriptions in 5 Mo.", context: "Proves overwhelming consumer preference for oral administration over weekly needle injections." },
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-[#D2D2D7]/80 pb-6">
        <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
          INDUSTRY RESEARCH & COMBO FORECASTS
        </div>
        <h1 className="text-3xl font-black text-[#1D1D1F] tracking-tight">
          Market Dynamics & Proof Points
        </h1>
        <p className="text-sm text-[#6E6E73] mt-1.5">
          Grand View Research market size validation, management pro forma model, and industry comps.
        </p>
      </div>

      {/* Market Sizing Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Peptide Therapeutics Market */}
        <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#6E6E73]">Prescription Scale</span>
              <h2 className="text-lg font-bold text-[#1D1D1F]">Global Peptide Therapeutics</h2>
            </div>
            <span className="text-xs font-bold text-[#0071E3] bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
              8.7% CAGR
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-baseline">
              <span className="text-[#6E6E73]">2026 Baseline:</span>
              <span className="text-xl font-black text-[#1D1D1F] mono-nums">$164.0 Billion</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-[#6E6E73]">2033 Projected:</span>
              <span className="text-2xl font-black text-[#0071E3] mono-nums">$294.6 Billion</span>
            </div>

            {/* Visual Bar */}
            <div className="h-4 bg-slate-100 rounded-full overflow-hidden flex">
              <div className="bg-[#0071E3] h-full" style={{ width: "55%" }} title="2026 Market ($164B)" />
              <div className="bg-[#2997FF] h-full" style={{ width: "45%" }} title="Growth to 2033 ($130.6B Addition)" />
            </div>

            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 text-[11px] leading-relaxed">
              <strong>The Parenteral Gap:</strong> Currently, <strong>84%</strong> of all peptide therapies require needle injections. ZIRO&apos;s orally dissolvable strips target the vast patient majority seeking needle-free alternatives.
            </div>
            <div className="text-[10px] text-slate-400">Source: Grand View Research (2025)</div>
          </div>
        </div>

        {/* DTC Testing Market */}
        <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <span className="text-[10px] uppercase font-bold text-[#6E6E73]">Diagnostics Scale</span>
              <h2 className="text-lg font-bold text-[#1D1D1F]">Direct-to-Consumer Testing</h2>
            </div>
            <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
              16.9% CAGR
            </span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="flex justify-between items-baseline">
              <span className="text-[#6E6E73]">2026 Baseline:</span>
              <span className="text-xl font-black text-[#1D1D1F] mono-nums">$5.4 Billion</span>
            </div>
            <div className="flex justify-between items-baseline">
              <span className="text-[#6E6E73]">2033 Projected:</span>
              <span className="text-2xl font-black text-emerald-600 mono-nums">$16.1 Billion</span>
            </div>

            {/* Visual Bar */}
            <div className="h-4 bg-slate-100 rounded-full overflow-hidden flex">
              <div className="bg-emerald-600 h-full" style={{ width: "33%" }} title="2026 Market ($5.4B)" />
              <div className="bg-emerald-400 h-full" style={{ width: "67%" }} title="Expansion to 2033 ($16.1B)" />
            </div>

            <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 text-[#475569] text-[11px] leading-relaxed">
              <strong>Synergy with Blood Testing:</strong> ZIRO white-labels finger-prick testing kits processed via our ISO German lab, creating recurring biomarker subscriptions ($57 - $200).
            </div>
            <div className="text-[10px] text-slate-400">Source: Grand View Research (2025)</div>
          </div>
        </div>
      </div>

      {/* Management Case Combo Forecast / Pro Forma Model */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-[#0071E3]" />
              <h2 className="text-lg font-bold text-[#1D1D1F]">
                Management Case: UK & Ireland Blood Testing Pro Forma (2026–2031)
              </h2>
            </div>
            <p className="text-xs text-[#6E6E73] mt-0.5">
              Based on UK/Ireland territory roll-out (EUR 199 annual baseline membership, USD converted at EUR 0.86).
            </p>
          </div>
          <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-slate-100 text-slate-700 border border-slate-200 shrink-0">
            Management Case, Not a Forecast
          </span>
        </div>

        {/* Visual Combo Visualizer */}
        <div className="grid grid-cols-2 sm:grid-cols-6 gap-3 text-center">
          {PRO_FORMA_DATA.map((col) => (
            <div key={col.year} className="p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-1">
              <div className="text-xs font-bold text-[#6E6E73]">{col.year}</div>
              <div className="text-base font-black text-[#0071E3] mono-nums">${col.revenueM}M</div>
              <div className="text-[11px] font-semibold text-[#1D1D1F] mono-nums">{col.membersK}k Users</div>
              <div className="text-[9px] text-[#6E6E73] uppercase tracking-tighter truncate">{col.tier}</div>
            </div>
          ))}
        </div>

        {/* Detailed Financial Data Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[#6E6E73] uppercase font-bold text-[10px]">
                <th className="py-2.5 pr-4">Fiscal Year</th>
                <th className="py-2.5 px-4">Milestone Phase</th>
                <th className="py-2.5 px-4 text-center">Subscribers (000s)</th>
                <th className="py-2.5 pl-4 text-right">Projected Revenue ($M)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {PRO_FORMA_DATA.map((row) => (
                <tr key={row.year} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 pr-4 font-bold text-[#1D1D1F]">{row.year}</td>
                  <td className="py-3 px-4 font-medium text-[#475569]">{row.tier}</td>
                  <td className="py-3 px-4 text-center font-bold text-[#1D1D1F] mono-nums">{row.membersK},000</td>
                  <td className="py-3 pl-4 text-right font-black text-[#0071E3] mono-nums">${row.revenueM} Million</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="text-[11px] text-[#6E6E73] bg-slate-50 p-3 rounded-xl border border-slate-200">
          <strong>Mandatory Labeling Notice:</strong> The figures above represent internal management planning targets for the UK and Ireland territory based on preliminary distributor pro formas. These figures are not historical results, guarantees, or audited forecasts.
        </div>
      </section>

      {/* Proof Points Cards */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-[#1D1D1F]">
          Industry Proof Points & Benchmark Comps
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          {proofPoints.map((p, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#1D1D1F]">{p.name}</span>
                <span className="font-bold text-xs text-[#0071E3] mono-nums">{p.metric}</span>
              </div>
              <p className="text-[#6E6E73] leading-relaxed">
                {p.context}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
