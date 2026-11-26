import Link from "next/link";
import { dealroomStore } from "@/lib/db/store";
import { 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  ShieldAlert, 
  FileText, 
  PieChart, 
  ArrowRight,
  ShieldCheck
} from "lucide-react";
import ConfirmBadge from "@/components/shared/ConfirmBadge";
import RaiseCalculator from "@/components/shared/RaiseCalculator";

export const dynamic = "force-dynamic";

export default function RaisePage() {
  const facts = dealroomStore.getFacts();
  const investments = dealroomStore.getInvestments();

  const target = facts["raise.target"] ? JSON.parse(facts["raise.target"].valueJson) : 1000000;
  const committed = facts["raise.committed"] ? JSON.parse(facts["raise.committed"].valueJson) : 0;
  const funded = facts["raise.funded"] ? JSON.parse(facts["raise.funded"].valueJson) : 0;
  const remaining = Math.max(0, target - committed);
  const pct = target > 0 ? ((committed / target) * 100).toFixed(1) : "0";

  const fmtCurrency = (n: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  };

  const useOfProceeds = [
    { category: "UK & Ireland Territory Roll-Out & Marketing", amount: 350000, pct: "35%", detail: "Regional marketing, customer acquisition, partner integration" },
    { category: "Clinical Evaluation & Regulatory Registrations", amount: 250000, pct: "25%", detail: "Irish HPRA & UK MHRA compliance documentation, extended assay verification" },
    { category: "Initial Commercial Strip Batch Inventory", amount: 200000, pct: "20%", detail: "InstaMed manufacturing line run, packaging, blister packs" },
    { category: "Telehealth Software Platform & Diagnostic API", amount: 100000, pct: "10%", detail: "Consultation portal, electronic prescribing, German lab API" },
    { category: "General Working Capital & Legal Covenants", amount: 100000, pct: "10%", detail: "FINRA corporate actions counsel, SEC compliance filings" },
  ];

  const totalProceeds = useOfProceeds.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="space-y-10 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-[#D2D2D7]/80 pb-6">
        <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
          CAPITAL FORMATION & LEDGER
        </div>
        <h1 className="text-3xl font-black text-[#1D1D1F] tracking-tight">
          The Raise & Note Terms
        </h1>
        <p className="text-sm text-[#6E6E73] mt-1.5">
          Live investment ledger, use of proceeds allocation, term sheet verification, and dilution modeling.
        </p>
      </div>

      {/* Live Raise Tracker Totals Banner */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs uppercase font-bold text-[#6E6E73] tracking-wider">
              Offering Status (Live Ledger Sync)
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#1D1D1F] mt-1">
              <span className="mono-nums text-[#0071E3]">{fmtCurrency(committed)}</span>
              <span className="text-base font-semibold text-[#6E6E73] ml-2">committed ({pct}%)</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-[11px] font-bold text-[#6E6E73] uppercase">Target Tranche</div>
            <div className="text-xl font-bold text-[#1D1D1F] mono-nums">{fmtCurrency(target)}</div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[#6E6E73] text-[11px]">Funded / Cleared Escrow:</div>
            <div className="font-extrabold text-[#1D1D1F] text-base mono-nums mt-0.5">{fmtCurrency(funded)}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[#6E6E73] text-[11px]">Remaining Allocation:</div>
            <div className="font-extrabold text-[#0071E3] text-base mono-nums mt-0.5">{fmtCurrency(remaining)}</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[#6E6E73] text-[11px]">Participating Investors:</div>
            <div className="font-extrabold text-[#1D1D1F] text-base mono-nums mt-0.5">
              {investments.filter(i => i.status !== "withdrawn").length} Entities
            </div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[#6E6E73] text-[11px]">Legal Instrument:</div>
            <div className="font-bold text-[#1D1D1F] text-xs mt-0.5">Convertible Note</div>
          </div>
        </div>
      </div>

      {/* Term Sheet Grid with Open Terms / Confirm Badges */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#1D1D1F]">
              Key Note Terms & Covenants
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Summary of the 1-year promissory note. Items with &ldquo;Confirm&rdquo; tags are subject to final alignment.
            </p>
          </div>
          <Link
            href="/documents/D-08"
            className="text-xs font-bold text-[#0071E3] hover:underline flex items-center gap-1"
          >
            View Draft Note (D-08) &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="text-[#6E6E73] text-[11px] font-bold uppercase">Target Offering Amount</div>
            <div className="text-base font-bold text-[#1D1D1F] mono-nums">$1,000,000 USD</div>
            <p className="text-[#6E6E73] text-[11px]">Individual accredited checks starting at $25,000.</p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="text-[#6E6E73] text-[11px] font-bold uppercase flex items-center justify-between">
              <span>Conversion Discount</span>
              {facts["raise.discount"]?.status === "open" ? (
                <ConfirmBadge termKey="raise.discount" status="open" />
              ) : (
                <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Confirmed
                </span>
              )}
            </div>
            <div className="text-base font-bold text-[#1D1D1F]">
              {facts["raise.discount"] ? JSON.parse(facts["raise.discount"].valueJson) : "20%"}
            </div>
            <p className="text-[#6E6E73] text-[11px]">
              {facts["raise.discount"]?.status === "open"
                ? "Discussion term: 20% discount to next qualified round (draft legal note text states 50%)."
                : "Ratified term: 20% discount to next qualified round approved by executive committee; draft note aligned."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="text-[#6E6E73] text-[11px] font-bold uppercase flex items-center justify-between">
              <span>Annual Interest Rate</span>
              {facts["raise.interest"]?.status === "open" ? (
                <ConfirmBadge termKey="raise.interest" status="open" />
              ) : (
                <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Confirmed
                </span>
              )}
            </div>
            <div className="text-base font-bold text-[#1D1D1F]">
              {facts["raise.interest"] ? JSON.parse(facts["raise.interest"].valueJson) : "20% per Annum"}
            </div>
            <p className="text-[#6E6E73] text-[11px]">
              {facts["raise.interest"]?.status === "open"
                ? "Accrues annually. (Draft note text contains 100% clause; resolution in progress)."
                : "Accrues annually at 20%. Ratified by executive committee and legal counsel."}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="text-[#6E6E73] text-[11px] font-bold uppercase flex items-center justify-between">
              <span>Maturity Period</span>
              <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                Confirmed
              </span>
            </div>
            <div className="text-base font-bold text-[#1D1D1F]">12 Months (1 Year)</div>
            <p className="text-[#6E6E73] text-[11px]">
              Matures 12 months from issuance or converts upon next equity financing.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5 sm:col-span-2">
            <div className="text-[#6E6E73] text-[11px] font-bold uppercase flex items-center justify-between">
              <span>Investor Protection Covenants</span>
              {facts["raise.ownership_cap"]?.status === "open" ? (
                <ConfirmBadge termKey="raise.ownership_cap" status="open" />
              ) : (
                <span className="text-emerald-700 font-bold flex items-center gap-1 text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                  Confirmed
                </span>
              )}
            </div>
            <div className="text-sm font-bold text-[#1D1D1F]">
              4.99% Ownership Cap &bull; 60-Day Holding Period Covenants
            </div>
            <p className="text-[#6E6E73] text-[11px]">
              Protects public company float from aggressive dumping; holders agree to 60-day sale lockup and 4.99% maximum single beneficial ownership threshold. Ratified by Securities Counsel.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Dilution Calculator */}
      <RaiseCalculator defaultDiscount={20} defaultInterest={20} />

      {/* Use of Proceeds Table */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#1D1D1F]">
              Use of Proceeds Breakdown
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Budgeted deployment of $1,000,000 across core operational and commercial milestones.
            </p>
          </div>
          <div className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            Total: {fmtCurrency(totalProceeds)}
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[#6E6E73] uppercase font-bold text-[10px] tracking-wider">
                <th className="py-2.5 pr-4">Category</th>
                <th className="py-2.5 px-4">Allocation</th>
                <th className="py-2.5 px-4 text-center">Share</th>
                <th className="py-2.5 pl-4">Key Operational Deliverables</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {useOfProceeds.map((row, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors">
                  <td className="py-3 pr-4 font-bold text-[#1D1D1F]">{row.category}</td>
                  <td className="py-3 px-4 font-bold text-[#0071E3] mono-nums">{fmtCurrency(row.amount)}</td>
                  <td className="py-3 px-4 text-center font-semibold text-[#6E6E73]">{row.pct}</td>
                  <td className="py-3 pl-4 text-[#6E6E73]">{row.detail}</td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr className="border-t-2 border-slate-200 font-extrabold text-[#1D1D1F]">
                <td className="py-3 pr-4">Total Offering Deployment</td>
                <td className="py-3 px-4 text-[#0071E3] mono-nums">{fmtCurrency(totalProceeds)}</td>
                <td className="py-3 px-4 text-center">100%</td>
                <td className="py-3 pl-4 text-emerald-700 text-[11px]">Fully Allocated</td>
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
}
