import Link from "next/link";
import { dealroomStore } from "@/lib/db/store";
import { 
  Building2, 
  Sparkles, 
  DollarSign, 
  FileText, 
  TrendingUp, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  ArrowRight, 
  ChevronRight,
  ExternalLink,
  Users
} from "lucide-react";
import ConfirmBadge from "@/components/shared/ConfirmBadge";

export const dynamic = "force-dynamic";

export default function OverviewPage() {
  const facts = dealroomStore.getFacts();
  const documents = dealroomStore.getDocuments();
  const openTerms = dealroomStore.getOpenTerms();

  const target = facts["raise.target"] ? JSON.parse(facts["raise.target"].valueJson) : 1000000;
  const committed = facts["raise.committed"] ? JSON.parse(facts["raise.committed"].valueJson) : 0;
  const funded = facts["raise.funded"] ? JSON.parse(facts["raise.funded"].valueJson) : 0;
  const instrument = facts["raise.instrument"] ? JSON.parse(facts["raise.instrument"].valueJson) : "Convertible Note";
  const windowStr = facts["raise.closing_window"] ? JSON.parse(facts["raise.closing_window"].valueJson) : "Q4 2026 – Q1 2027";
  const pct = target > 0 ? ((committed / target) * 100).toFixed(1) : "0";

  const fmtCurrency = (n: number) => {
    return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 }).format(n);
  };

  const executedCount = documents.filter(d => d.status === "executed").length;
  const inProgressCount = documents.filter(d => d.status === "in_progress").length;
  const pendingCount = documents.filter(d => d.status === "pending").length;
  const recentDocs = documents.slice(0, 5);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Eyebrow and Page Heading */}
      <div>
        <div className="text-xs uppercase tracking-widest font-bold text-[#0071E3] mb-1">
          LIVING INVESTOR & PARTNER DATA ROOM
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight">
          Where the Raise & Roll-Out Stands
        </h1>
        <p className="text-sm text-[#6E6E73] mt-1 max-w-3xl">
          Real-time institutional ledger and strategic intelligence for ZIRO Health (f/k/a Tristar Wellness Solutions, OTC: TWSI). All data dynamically sourced from audited database records.
        </p>
      </div>

      {/* Open Terms Status Banner */}
      {openTerms.length > 0 ? (
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/20 text-amber-900 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-900 flex items-center gap-2">
                <span>{openTerms.length} Open Terms Awaiting Legal/Executive Ratification</span>
                <span className="w-2 h-2 rounded-full bg-amber-500 animate-ping" />
              </div>
              <p className="text-xs text-amber-700 mt-0.5">
                Certain note discount, interest, and subscription terms carry amber &ldquo;Confirm&rdquo; tags until finalized in committee.
              </p>
            </div>
          </div>
          <Link
            href="/reference"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 transition-all shrink-0"
          >
            Review Open Terms
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      ) : (
        <div className="bg-emerald-50/80 border border-emerald-200 rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500/20 text-emerald-900 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-900 flex items-center gap-2">
                <span>All Open Terms Ratified &amp; Confirmed</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-200 text-emerald-900">
                  Full Alignment
                </span>
              </div>
              <p className="text-xs text-emerald-700 mt-0.5">
                All 4 contractual and operational terms (20% Note Discount, 20% Annual Interest, 4.99% Covenants, and Blood Testing Cadence) have been ratified.
              </p>
            </div>
          </div>
          <Link
            href="/reference"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-700 text-white hover:bg-emerald-800 transition-all shrink-0"
          >
            View Ratified Terms
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}

      {/* Big Hero Raise Progress Bar Card */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="text-xs uppercase font-bold text-[#6E6E73] tracking-wider">
              1-Year Convertible Promissory Note Tranche
            </div>
            <div className="text-2xl sm:text-3xl font-black text-[#1D1D1F] tracking-tight mt-1 flex items-baseline gap-2">
              <span className="mono-nums text-[#0071E3]">{fmtCurrency(committed)}</span>
              <span className="text-sm font-semibold text-[#6E6E73]">committed of {fmtCurrency(target)}</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="text-right">
              <div className="text-[11px] font-bold text-[#6E6E73] uppercase">Progress</div>
              <div className="text-xl font-extrabold text-[#0071E3] mono-nums">{pct}%</div>
            </div>
            <Link
              href="/raise"
              className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0071E3] text-white hover:bg-[#0071E3]/90 transition-all shadow-xs"
            >
              Raise Details & Calculator
            </Link>
          </div>
        </div>

        {/* Progress Visualizer */}
        <div className="w-full h-3.5 bg-slate-100 rounded-full overflow-hidden p-0.5 border border-slate-200">
          <div 
            className="h-full bg-linear-to-r from-[#0071E3] to-[#2997FF] rounded-full transition-all duration-700"
            style={{ width: `${Math.min(100, Number(pct))}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2 text-xs border-t border-slate-100">
          <div>
            <div className="text-[#6E6E73] text-[11px]">Cleared & Funded:</div>
            <div className="font-bold text-[#1D1D1F] mono-nums">{fmtCurrency(funded)}</div>
          </div>
          <div>
            <div className="text-[#6E6E73] text-[11px]">Remaining Allocation:</div>
            <div className="font-bold text-[#1D1D1F] mono-nums">{fmtCurrency(Math.max(0, target - committed))}</div>
          </div>
          <div>
            <div className="text-[#6E6E73] text-[11px]">Target Instrument:</div>
            <div className="font-bold text-[#1D1D1F]">{instrument}</div>
          </div>
          <div>
            <div className="text-[#6E6E73] text-[11px]">Closing Window:</div>
            <div className="font-bold text-[#1D1D1F]">{windowStr}</div>
          </div>
        </div>
      </div>

      {/* Grid of Key Stat Cards linking to owning pages */}
      <div>
        <h2 className="text-sm uppercase tracking-wider font-bold text-[#6E6E73] mb-3">
          Key Strategic & Financial Indicators
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1: The Chairman */}
          <Link 
            href="/company" 
            className="group bg-white p-5 rounded-xl border border-[#D2D2D7]/70 hover:border-[#0071E3] transition-all shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between text-[#6E6E73]">
              <span className="text-[11px] font-bold uppercase tracking-wider">Incoming Chairman</span>
              <Building2 className="w-4 h-4 text-[#0071E3]" />
            </div>
            <div className="text-base font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
              Gareth Sheridan
            </div>
            <p className="text-xs text-[#6E6E73] line-clamp-2">
              Founder & CEO of Nutriband (Nasdaq: NTRB), Nasdaq Life Sciences Advisory Board member.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#0071E3] flex items-center gap-1">
              View Corporate Structure <ChevronRight className="w-3 h-3" />
            </div>
          </Link>

          {/* Card 2: Delivery Partner */}
          <Link 
            href="/product" 
            className="group bg-white p-5 rounded-xl border border-[#D2D2D7]/70 hover:border-[#0071E3] transition-all shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between text-[#6E6E73]">
              <span className="text-[11px] font-bold uppercase tracking-wider">Delivery Platform Partner</span>
              <Sparkles className="w-4 h-4 text-[#0071E3]" />
            </div>
            <div className="text-base font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
              InstaMed (Draper, Utah)
            </div>
            <p className="text-xs text-[#6E6E73] line-clamp-2">
              Sublingual InstaRelease dissolvable strip technology. ~40% faster absorption in 2025 clinical trial.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#0071E3] flex items-center gap-1">
              Explore Science & Study <ChevronRight className="w-3 h-3" />
            </div>
          </Link>

          {/* Card 3: Markets */}
          <Link 
            href="/market" 
            className="group bg-white p-5 rounded-xl border border-[#D2D2D7]/70 hover:border-[#0071E3] transition-all shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between text-[#6E6E73]">
              <span className="text-[11px] font-bold uppercase tracking-wider">Target Market Scale</span>
              <TrendingUp className="w-4 h-4 text-[#0071E3]" />
            </div>
            <div className="text-base font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
              $164.0B &bull; 8.7% CAGR
            </div>
            <p className="text-xs text-[#6E6E73] line-clamp-2">
              Global peptide therapeutics growing to $294.6B by 2033. 84% currently administered by injection.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#0071E3] flex items-center gap-1">
              View Market Forecasts <ChevronRight className="w-3 h-3" />
            </div>
          </Link>

          {/* Card 4: Three Business Lines */}
          <Link 
            href="/product" 
            className="group bg-white p-5 rounded-xl border border-[#D2D2D7]/70 hover:border-[#0071E3] transition-all shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between text-[#6E6E73]">
              <span className="text-[11px] font-bold uppercase tracking-wider">Business Architecture</span>
              <Sparkles className="w-4 h-4 text-[#0071E3]" />
            </div>
            <div className="text-base font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
              3 Synergistic Pillars
            </div>
            <p className="text-xs text-[#6E6E73] line-clamp-2">
              (1) Orally dissolvable peptides (telehealth gated), (2) vitamins & supplements, (3) at-home blood testing.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#0071E3] flex items-center gap-1">
              Read Product Roadmap <ChevronRight className="w-3 h-3" />
            </div>
          </Link>

          {/* Card 5: Geographic Roll-Out */}
          <Link 
            href="/company" 
            className="group bg-white p-5 rounded-xl border border-[#D2D2D7]/70 hover:border-[#0071E3] transition-all shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between text-[#6E6E73]">
              <span className="text-[11px] font-bold uppercase tracking-wider">Roll-Out Timeline</span>
              <Building2 className="w-4 h-4 text-[#0071E3]" />
            </div>
            <div className="text-base font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
              Ireland & UK &rarr; United States
            </div>
            <p className="text-xs text-[#6E6E73] line-clamp-2">
              Launch in Ireland and UK first (partner lab in Germany), followed by US expansion in late 2026/early 2027.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#0071E3] flex items-center gap-1">
              Roll-Out Details <ChevronRight className="w-3 h-3" />
            </div>
          </Link>

          {/* Card 6: Corporate Rebrand Status */}
          <Link 
            href="/company" 
            className="group bg-white p-5 rounded-xl border border-[#D2D2D7]/70 hover:border-[#0071E3] transition-all shadow-xs space-y-2"
          >
            <div className="flex items-center justify-between text-[#6E6E73]">
              <span className="text-[11px] font-bold uppercase tracking-wider">Public Shell Recap</span>
              <DollarSign className="w-4 h-4 text-[#0071E3]" />
            </div>
            <div className="text-base font-bold text-[#1D1D1F] group-hover:text-[#0071E3] transition-colors">
              TWSI &rarr; ZIRO (20:1 Split)
            </div>
            <p className="text-xs text-[#6E6E73] line-clamp-2">
              Tristar Wellness Solutions restructuring, symbol change to ZIRO, and clean capitalization reset.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#0071E3] flex items-center gap-1">
              Corporate Action Audit <ChevronRight className="w-3 h-3" />
            </div>
          </Link>
        </div>
      </div>

      {/* People Cards */}
      <div>
        <h2 className="text-sm uppercase tracking-wider font-bold text-[#6E6E73] mb-3">
          Executive & Scientific Leadership
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white p-5 rounded-xl border border-[#D2D2D7]/70 shadow-xs space-y-1.5">
            <div className="w-10 h-10 rounded-full bg-blue-100 text-[#0071E3] flex items-center justify-center font-bold text-sm mb-2">
              KK
            </div>
            <div className="font-bold text-[#1D1D1F] text-sm">Kelly L. Kirchhoff</div>
            <div className="text-xs font-semibold text-[#0071E3]">Chief Executive Officer</div>
            <p className="text-xs text-[#6E6E73] pt-1">
              Managing corporate restructuring, public entity compliance, commercial partnerships, and cross-border roll-out.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-[#D2D2D7]/70 shadow-xs space-y-1.5">
            <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-sm mb-2">
              GS
            </div>
            <div className="font-bold text-[#1D1D1F] text-sm">Gareth Sheridan</div>
            <div className="text-xs font-semibold text-emerald-700">Incoming Chairman</div>
            <p className="text-xs text-[#6E6E73] pt-1">
              Founder & CEO of Nutriband (Nasdaq: NTRB), member of the Nasdaq Life Sciences Advisory Board. Presenter at Nasdaq NYC.
            </p>
          </div>

          <div className="bg-white p-5 rounded-xl border border-[#D2D2D7]/70 shadow-xs space-y-1.5">
            <div className="w-10 h-10 rounded-full bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-sm mb-2">
              TG
            </div>
            <div className="font-bold text-[#1D1D1F] text-sm">Dr. Tracy Gibbs</div>
            <div className="text-xs font-semibold text-purple-700">Chief Scientific Advisor / InstaMed</div>
            <p className="text-xs text-[#6E6E73] pt-1">
              Lead formulator of InstaRelease sublingual dissolvable strips and principal investigator on pharmacokinetics.
            </p>
          </div>
        </div>
      </div>

      {/* Documents Status & Hub Preview */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-4">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
              Institutional Document Repository (D-01 to D-16)
            </div>
            <h2 className="text-lg font-extrabold text-[#1D1D1F] mt-0.5">
              Certified Diligence Documents
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold">
              {executedCount} Executed
            </span>
            <span className="px-2.5 py-1 rounded-full bg-blue-100 text-blue-800 font-bold">
              {inProgressCount} In Progress
            </span>
            <span className="px-2.5 py-1 rounded-full bg-slate-100 text-slate-700 font-bold">
              {pendingCount} Pending
            </span>
          </div>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {recentDocs.map((doc) => (
            <div key={doc.code} className="py-2.5 flex items-center justify-between hover:bg-slate-50 px-2 rounded-lg transition-colors">
              <div className="flex items-center gap-3">
                <span className="mono-nums font-bold text-[#0071E3] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                  {doc.code}
                </span>
                <div>
                  <div className="font-bold text-[#1D1D1F]">{doc.title}</div>
                  <div className="text-[11px] text-[#6E6E73]">{doc.topic} &bull; {doc.description}</div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                  doc.status === "executed" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                  doc.status === "in_progress" ? "bg-blue-50 text-blue-700 border border-blue-200" :
                  "bg-slate-100 text-slate-500"
                }`}>
                  {doc.status.replace("_", " ")}
                </span>
                <Link
                  href={`/documents/${doc.code}`}
                  className="p-1 text-[#6E6E73] hover:text-[#0071E3]"
                  title="View document detail"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex items-center justify-between border-t border-slate-100 text-xs">
          <span className="text-[#6E6E73] text-[11px]">
            &ldquo;The document on this site is the most recent version. Every version is listed with its date.&rdquo;
          </span>
          <Link
            href="/documents"
            className="font-bold text-[#0071E3] hover:underline flex items-center gap-1"
          >
            Open Full Documents Hub (16 Artifacts) &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
