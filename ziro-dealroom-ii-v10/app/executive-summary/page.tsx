import Link from "next/link";
import { dealroomStore } from "@/lib/db/store";
import { 
  Sparkles, 
  Building2, 
  TrendingUp, 
  DollarSign, 
  ShieldAlert, 
  HelpCircle, 
  Mail, 
  User, 
  ChevronRight,
  CheckCircle2
} from "lucide-react";
import ConfirmBadge from "@/components/shared/ConfirmBadge";

export const dynamic = "force-dynamic";

export default function ExecutiveSummaryPage() {
  const facts = dealroomStore.getFacts();

  const target = facts["raise.target"] ? JSON.parse(facts["raise.target"].valueJson) : 1000000;
  const committed = facts["raise.committed"] ? JSON.parse(facts["raise.committed"].valueJson) : 0;
  const instrument = facts["raise.instrument"] ? JSON.parse(facts["raise.instrument"].valueJson) : "1-Year Convertible Promissory Note";

  const fmtCurrency = (n: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  };

  return (
    <div className="space-y-10 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-[#D2D2D7]/80 pb-6">
        <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
          DILIGENCE BRIEFING
        </div>
        <h1 className="text-3xl font-black text-[#1D1D1F] tracking-tight">
          Executive Summary
        </h1>
        <p className="text-sm text-[#6E6E73] mt-1.5">
          The unified story of ZIRO Health: the public vehicle recapitalization, delivery platform IP, clinical proof, and commercialization roadmap.
        </p>
      </div>

      {/* Section 1: The Opportunity */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 text-[#0071E3] font-bold text-xs uppercase tracking-wider">
          <Sparkles className="w-4 h-4" />
          <span>1. The Opportunity</span>
        </div>
        <h2 className="text-xl font-extrabold text-[#1D1D1F]">
          Transforming Peptide Therapeutics & Wellness Delivery
        </h2>
        <p className="text-sm text-[#334155] leading-relaxed">
          The global peptide therapeutics industry represents a <strong>$164.0 Billion</strong> market in 2026, projected to expand to <strong>$294.6 Billion</strong> by 2033 (8.7% CAGR). However, over <strong>84%</strong> of peptide treatments currently require invasive subcutaneous or intramuscular injections, severely limiting patient compliance, consumer comfort, and preventative adoption.
        </p>
        <p className="text-sm text-[#334155] leading-relaxed">
          <strong>ZIRO Health</strong> is pioneering non-invasive oral bioavailability through proprietary <em>orally dissolvable</em> sublingual delivery strips. In a 2025 double-blind human crossover trial, ZIRO&apos;s InstaRelease technology demonstrated a <strong>~40% faster time to peak concentration (Tmax)</strong> compared to standard delivery strips, bypassing first-pass liver degradation.
        </p>
      </section>

      {/* Section 2: Three Synergistic Businesses */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center gap-2.5 text-[#0071E3] font-bold text-xs uppercase tracking-wider">
          <Building2 className="w-4 h-4" />
          <span>2. Business Architecture</span>
        </div>
        <h2 className="text-xl font-extrabold text-[#1D1D1F]">
          Three Synergistic, Independent Revenue Pillars
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="font-bold text-sm text-[#1D1D1F] text-[#0071E3]">
              1. Orally Dissolvable Peptides
            </div>
            <p className="text-[#6E6E73] leading-relaxed">
              Flagship product line. Regulated sublingual strips sold strictly following an online telehealth physician consultation and prescription protocol.
            </p>
            <div className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 w-fit">
              High Margin &bull; Rx Compliant
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="font-bold text-sm text-[#1D1D1F] text-[#0071E3]">
              2. Vitamins & Nutrients
            </div>
            <p className="text-[#6E6E73] leading-relaxed">
              Fast-acting dietary supplements and wellness strips (Glutathione, NAD+, Vitamin D3/K2) available directly to consumers over the counter.
            </p>
            <div className="text-[11px] font-semibold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200 w-fit">
              Direct-to-Consumer
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
            <div className="font-bold text-sm text-[#1D1D1F] text-[#0071E3]">
              3. At-Home Blood Testing
            </div>
            <p className="text-[#6E6E73] leading-relaxed">
              White-label diagnostics processing through a certified German partner lab. Starter tier (18 biomarkers, $57) up to 35 biomarkers ($200).
            </p>
            <div className="flex items-center gap-1">
              <span className="text-[11px] font-semibold text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
                Subscription Recurring
              </span>
              {facts["product.blood_testing.billing"]?.status === "open" ? (
                <ConfirmBadge termKey="product.blood_testing.billing" status="open" />
              ) : (
                <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Confirmed
                </span>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: The Raise & Open Terms */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5 text-[#0071E3] font-bold text-xs uppercase tracking-wider">
          <DollarSign className="w-4 h-4" />
          <span>3. The Offering & Capital Allocation</span>
        </div>
        <h2 className="text-xl font-extrabold text-[#1D1D1F]">
          $1,000,000 Convertible Promissory Note Tranche
        </h2>
        <p className="text-sm text-[#334155] leading-relaxed">
          ZIRO Health is raising $1,000,000 via a 1-year convertible promissory note from accredited individual and strategic investors to fund regulatory filings, telehealth platform launch, inventory, and initial roll-out across the United Kingdom and Ireland.
        </p>

        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
          <div>
            <div className="text-[#6E6E73]">Target Raise:</div>
            <div className="font-extrabold text-[#1D1D1F] text-sm mono-nums">{fmtCurrency(target)}</div>
          </div>
          <div>
            <div className="text-[#6E6E73]">Committed to Date:</div>
            <div className="font-extrabold text-[#0071E3] text-sm mono-nums">{fmtCurrency(committed)}</div>
          </div>
          <div>
            <div className="text-[#6E6E73] flex items-center gap-1">
              <span>Conversion Discount:</span>
              {facts["raise.discount"]?.status === "open" ? (
                <ConfirmBadge status="open" />
              ) : (
                <span className="text-emerald-700 font-bold text-[10px]">Confirmed</span>
              )}
            </div>
            <div className="font-extrabold text-[#1D1D1F] text-sm">
              {facts["raise.discount"] ? JSON.parse(facts["raise.discount"].valueJson) : "20%"}
            </div>
          </div>
          <div>
            <div className="text-[#6E6E73] flex items-center gap-1">
              <span>Annual Interest:</span>
              {facts["raise.interest"]?.status === "open" ? (
                <ConfirmBadge status="open" />
              ) : (
                <span className="text-emerald-700 font-bold text-[10px]">Confirmed</span>
              )}
            </div>
            <div className="font-extrabold text-[#1D1D1F] text-sm">
              {facts["raise.interest"] ? JSON.parse(facts["raise.interest"].valueJson) : "20%"}
            </div>
          </div>
        </div>

        <div className="pt-2">
          <Link
            href="/raise"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0071E3] hover:underline"
          >
            Review Use of Proceeds Table & Interactive Ownership Calculator &rarr;
          </Link>
        </div>
      </section>

      {/* Section 4: Questions Routing Block */}
      <section className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md space-y-4">
        <div className="flex items-center gap-2 text-amber-400 font-bold text-xs uppercase tracking-wider">
          <HelpCircle className="w-4 h-4" />
          <span>Investor Diligence Inquiries</span>
        </div>
        <h2 className="text-xl font-bold tracking-tight">
          Have Questions Regarding Diligence Materials?
        </h2>
        <p className="text-xs text-slate-300 leading-relaxed max-w-2xl">
          To ensure strict accountability, diligence inquiries are directly routed to specific members of the leadership and advisory committee.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
            <div className="font-bold text-amber-300">Corporate & Note Terms</div>
            <div className="font-medium text-white">Kelly L. Kirchhoff</div>
            <div className="text-[11px] text-slate-400">Chief Executive Officer</div>
            <a href="mailto:kelly@zirohealth.com" className="text-[11px] text-blue-400 hover:underline flex items-center gap-1 pt-1">
              <Mail className="w-3 h-3" /> kelly@zirohealth.com
            </a>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
            <div className="font-bold text-amber-300">Capital Markets & Board</div>
            <div className="font-medium text-white">Gareth Sheridan</div>
            <div className="text-[11px] text-slate-400">Incoming Chairman</div>
            <a href="mailto:gareth@nutriband.com" className="text-[11px] text-blue-400 hover:underline flex items-center gap-1 pt-1">
              <Mail className="w-3 h-3" /> gareth@nutriband.com
            </a>
          </div>

          <div className="bg-slate-800/80 p-3.5 rounded-xl border border-slate-700/80 space-y-1">
            <div className="font-bold text-amber-300">Formulation & Clinical Data</div>
            <div className="font-medium text-white">Dr. Tracy Gibbs</div>
            <div className="text-[11px] text-slate-400">Chief Scientific Advisor / InstaMed</div>
            <a href="mailto:science@zirohealth.com" className="text-[11px] text-blue-400 hover:underline flex items-center gap-1 pt-1">
              <Mail className="w-3 h-3" /> science@zirohealth.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
