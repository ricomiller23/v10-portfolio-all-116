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
  Users,
  Flame,
  Layers,
  FileCheck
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
      {/* Royal Grandmaster 3D Hero Strategy Briefing Banner */}
      <div className="filter-console-3d p-6 sm:p-8 relative overflow-hidden shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)]">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-[radial-gradient(circle,rgba(245,211,120,0.08)_0%,transparent_70%)] pointer-events-none" />
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 relative z-10">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="crest-badge">
                ROYAL SALON • INSTITUTIONAL DEALROOM 3D ENGINE
              </span>
              <span className="text-[11px] font-bold text-[#f5d378] tracking-wider uppercase font-mono">
                24K GOLD 3D STANDARD
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-mono drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
              Where the Raise &amp; Roll-Out Stands
            </h1>
            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              Institutional ledger, legal telemetry, and strategic intelligence for ZIRO Health (f/k/a Tristar Wellness Solutions, OTC: TWSI). All data dynamically sourced from verified database records.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <Link
              id="hero-calculator-btn"
              href="/raise"
              className="btn-gold-3d px-5 py-2.5 text-xs font-bold shadow-lg"
            >
              <DollarSign className="w-4 h-4 mr-1.5 text-[#070a10]" />
              <span>Raise Details &amp; Calculator</span>
            </Link>
          </div>
        </div>
      </div>

      {/* 3D Floating KPI Podiums */}
      <div className="perspective-1200 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="kpi-podium p-4 sm:p-5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block font-semibold">TOTAL TRANCHE TARGET</span>
          <p className="font-mono text-xl sm:text-2xl font-black text-[#f5d378] mt-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {fmtCurrency(target)}
          </p>
          <span className="text-[10px] text-stone-400 mt-0.5 block font-mono">1-Year Convertible Note</span>
        </div>

        <div className="kpi-podium p-4 sm:p-5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block font-semibold">COMMITTED CAPITAL</span>
          <p className="font-mono text-xl sm:text-2xl font-black text-emerald-400 mt-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {fmtCurrency(committed)}
          </p>
          <span className="text-[10px] text-stone-400 mt-0.5 block font-mono">{pct}% Allocation Booked</span>
        </div>

        <div className="kpi-podium p-4 sm:p-5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block font-semibold">CLEARED &amp; FUNDED</span>
          <p className="font-mono text-xl sm:text-2xl font-black text-cyan-400 mt-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {fmtCurrency(funded)}
          </p>
          <span className="text-[10px] text-stone-400 mt-0.5 block font-mono">Institutional Escrow</span>
        </div>

        <div className="kpi-podium p-4 sm:p-5">
          <span className="text-[10px] font-mono uppercase tracking-wider text-stone-400 block font-semibold">CERTIFIED DOCUMENTS</span>
          <p className="font-mono text-xl sm:text-2xl font-black text-amber-400 mt-1 drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            {executedCount} Executed
          </p>
          <span className="text-[10px] text-stone-400 mt-0.5 block font-mono">16 Sourced Master Artifacts</span>
        </div>
      </div>

      {/* Open Terms Status Banner */}
      {openTerms.length > 0 ? (
        <div className="card-3d p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-amber-500/40">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/40 flex items-center justify-center shrink-0">
              <ShieldAlert className="w-5 h-5 text-amber-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-amber-300 flex items-center gap-2 font-mono">
                <span>{openTerms.length} Open Terms Awaiting Legal/Executive Ratification</span>
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                Certain note discount, interest, and subscription terms carry amber &ldquo;Confirm&rdquo; tags until finalized in committee.
              </p>
            </div>
          </div>
          <Link
            id="review-open-terms-btn"
            href="/reference"
            className="btn-gold-3d px-4 py-2 text-xs font-bold shrink-0"
          >
            Review Open Terms
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      ) : (
        <div className="card-3d p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-emerald-500/40">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <div className="text-xs font-bold text-emerald-300 flex items-center gap-2 font-mono">
                <span>All Open Terms Ratified &amp; Confirmed</span>
                <span className="px-2 py-0.5 rounded-full text-[10px] font-black uppercase bg-emerald-950 text-emerald-400 border border-emerald-500/40 font-mono">
                  Full Alignment
                </span>
              </div>
              <p className="text-xs text-stone-400 mt-0.5">
                All 4 contractual and operational terms (20% Note Discount, 20% Annual Interest, 4.99% Covenants, and Blood Testing Cadence) have been ratified.
              </p>
            </div>
          </div>
          <Link
            id="view-ratified-terms-btn"
            href="/reference"
            className="btn-secondary-3d px-4 py-2 text-xs font-bold shrink-0 border-emerald-500/40 text-emerald-300"
          >
            View Ratified Terms
            <ArrowRight className="w-3.5 h-3.5 ml-1" />
          </Link>
        </div>
      )}

      {/* Big Hero Raise Progress Bar Card */}
      <div className="card-3d p-6 sm:p-7 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="text-xs uppercase font-mono font-bold text-stone-400 tracking-wider">
              1-Year Convertible Promissory Note Tranche
            </div>
            <div className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-1 flex items-baseline gap-2 font-mono">
              <span className="text-[#f5d378] drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{fmtCurrency(committed)}</span>
              <span className="text-xs sm:text-sm font-semibold text-stone-400">committed of {fmtCurrency(target)}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right">
              <div className="text-[11px] font-mono font-bold text-stone-400 uppercase">Progress</div>
              <div className="text-xl sm:text-2xl font-black text-[#f5d378] mono-nums drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">{pct}%</div>
            </div>
            <Link
              id="raise-calculator-cta-btn"
              href="/raise"
              className="btn-gold-3d px-4 py-2 text-xs font-bold shadow-md"
            >
              Raise Details &amp; Calculator
            </Link>
          </div>
        </div>

        {/* 3D Progress Visualizer */}
        <div className="w-full h-4 bg-stone-950 rounded-full overflow-hidden p-0.5 border border-[rgba(245,211,120,0.25)] shadow-inner">
          <div 
            className="h-full bg-gradient-to-r from-[#d4a441] via-[#f5d378] to-[#d4a441] rounded-full transition-all duration-700 shadow-[0_0_12px_rgba(245,211,120,0.5)]"
            style={{ width: `${Math.min(100, Number(pct))}%` }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-3 text-xs border-t border-[rgba(245,211,120,0.18)]">
          <div>
            <div className="text-stone-400 text-[11px] font-mono">Cleared &amp; Funded:</div>
            <div className="font-bold text-emerald-400 mono-nums text-sm mt-0.5">{fmtCurrency(funded)}</div>
          </div>
          <div>
            <div className="text-stone-400 text-[11px] font-mono">Remaining Allocation:</div>
            <div className="font-bold text-[#f5d378] mono-nums text-sm mt-0.5">{fmtCurrency(Math.max(0, target - committed))}</div>
          </div>
          <div>
            <div className="text-stone-400 text-[11px] font-mono">Target Instrument:</div>
            <div className="font-bold text-white text-sm mt-0.5">{instrument}</div>
          </div>
          <div>
            <div className="text-stone-400 text-[11px] font-mono">Closing Window:</div>
            <div className="font-bold text-white text-sm mt-0.5">{windowStr}</div>
          </div>
        </div>
      </div>

      {/* Grid of Key Stat Cards linking to owning pages */}
      <div className="space-y-3">
        <h2 className="text-xs uppercase tracking-wider font-mono font-bold text-stone-400 px-1">
          KEY STRATEGIC &amp; FINANCIAL INDICATORS
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/* Card 1: The Chairman */}
          <Link 
            id="card-chairman"
            href="/company" 
            className="card-3d p-5 space-y-2.5 group cursor-pointer block"
          >
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400">Incoming Chairman</span>
              <Building2 className="w-4 h-4 text-[#f5d378] group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-[#f5d378] transition-colors font-mono">
              Gareth Sheridan
            </div>
            <p className="text-xs text-stone-300 line-clamp-2">
              Founder &amp; CEO of Nutriband (Nasdaq: NTRB), Nasdaq Life Sciences Advisory Board member.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#f5d378] flex items-center gap-1 font-mono">
              <span>View Corporate Structure</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2: Delivery Partner */}
          <Link 
            id="card-partner"
            href="/product" 
            className="card-3d p-5 space-y-2.5 group cursor-pointer block"
          >
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400">Delivery Platform Partner</span>
              <Sparkles className="w-4 h-4 text-[#f5d378] group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-[#f5d378] transition-colors font-mono">
              InstaMed (Draper, Utah)
            </div>
            <p className="text-xs text-stone-300 line-clamp-2">
              Sublingual InstaRelease dissolvable strip technology. ~40% faster absorption in 2025 clinical trial.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#f5d378] flex items-center gap-1 font-mono">
              <span>Explore Science &amp; Study</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 3: Markets */}
          <Link 
            id="card-markets"
            href="/market" 
            className="card-3d p-5 space-y-2.5 group cursor-pointer block"
          >
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400">Target Market Scale</span>
              <TrendingUp className="w-4 h-4 text-emerald-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-emerald-400 transition-colors font-mono">
              $164.0B &bull; 8.7% CAGR
            </div>
            <p className="text-xs text-stone-300 line-clamp-2">
              Global peptide therapeutics growing to $294.6B by 2033. 84% currently administered by injection.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-emerald-400 flex items-center gap-1 font-mono">
              <span>View Market Forecasts</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 4: Three Business Lines */}
          <Link 
            id="card-product"
            href="/product" 
            className="card-3d p-5 space-y-2.5 group cursor-pointer block"
          >
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400">Business Architecture</span>
              <Layers className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-purple-400 transition-colors font-mono">
              3 Synergistic Pillars
            </div>
            <p className="text-xs text-stone-300 line-clamp-2">
              Consumer longevity brand, Clinical telehealth network, and B2B white-label sublingual supply chain.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-purple-400 flex items-center gap-1 font-mono">
              <span>View Product Portfolio</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 5: OTC Listing */}
          <Link 
            id="card-corporate"
            href="/company" 
            className="card-3d p-5 space-y-2.5 group cursor-pointer block"
          >
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400">Corporate Shell &amp; Ticker</span>
              <Building2 className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-cyan-400 transition-colors font-mono">
              OTC: TWSI &bull; Delaware
            </div>
            <p className="text-xs text-stone-300 line-clamp-2">
              Clean corporate restructuring vehicle with active transfer agent and SEC compliance roadmap.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-cyan-400 flex items-center gap-1 font-mono">
              <span>Inspect Restructuring Plan</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 6: Peptide Science */}
          <Link 
            id="card-peptides"
            href="/peptides" 
            className="card-3d p-5 space-y-2.5 group cursor-pointer block"
          >
            <div className="flex items-center justify-between text-stone-400">
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-stone-400">Flagship Peptides</span>
              <Sparkles className="w-4 h-4 text-[#f5d378] group-hover:scale-110 transition-transform" />
            </div>
            <div className="text-base font-bold text-white group-hover:text-[#f5d378] transition-colors font-mono">
              Semaglutide &amp; NAD+
            </div>
            <p className="text-xs text-stone-300 line-clamp-2">
              Proprietary sublingual strip delivery bypassing needle pain with superior bioavailability profiles.
            </p>
            <div className="pt-2 text-[11px] font-semibold text-[#f5d378] flex items-center gap-1 font-mono">
              <span>Explore Peptide Engine</span>
              <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>
      </div>

      {/* Leadership Section */}
      <div className="space-y-3">
        <h2 className="text-xs uppercase tracking-wider font-mono font-bold text-stone-400 px-1">
          EXECUTIVE LEADERSHIP &amp; SCIENTIFIC ADVISORY
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="card-3d p-5 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#f5d378]/20 to-[#d4a441]/10 border border-[rgba(245,211,120,0.4)] text-[#f5d378] flex items-center justify-center font-bold text-sm mb-2 font-mono">
              EM
            </div>
            <div className="font-bold text-white text-sm font-mono">Eric Miller</div>
            <div className="text-xs font-semibold text-[#f5d378] font-mono">Interim CEO &amp; Restructuring Officer</div>
            <p className="text-xs text-stone-300 pt-1">
              Managing corporate restructuring, public entity compliance, commercial partnerships, and cross-border roll-out.
            </p>
          </div>

          <div className="card-3d p-5 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500/20 to-emerald-700/10 border border-emerald-500/40 text-emerald-400 flex items-center justify-center font-bold text-sm mb-2 font-mono">
              GS
            </div>
            <div className="font-bold text-white text-sm font-mono">Gareth Sheridan</div>
            <div className="text-xs font-semibold text-emerald-400 font-mono">Incoming Chairman</div>
            <p className="text-xs text-stone-300 pt-1">
              Founder &amp; CEO of Nutriband (Nasdaq: NTRB), member of the Nasdaq Life Sciences Advisory Board. Presenter at Nasdaq NYC.
            </p>
          </div>

          <div className="card-3d p-5 space-y-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/20 to-purple-700/10 border border-purple-500/40 text-purple-400 flex items-center justify-center font-bold text-sm mb-2 font-mono">
              TG
            </div>
            <div className="font-bold text-white text-sm font-mono">Dr. Tracy Gibbs</div>
            <div className="text-xs font-semibold text-purple-400 font-mono">Chief Scientific Advisor / InstaMed</div>
            <p className="text-xs text-stone-300 pt-1">
              Lead formulator of InstaRelease sublingual dissolvable strips and principal investigator on pharmacokinetics.
            </p>
          </div>
        </div>
      </div>

      {/* Documents Status & Hub Preview */}
      <div className="card-3d p-6 sm:p-7 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[rgba(245,211,120,0.18)] pb-4">
          <div>
            <div className="text-xs font-mono font-bold uppercase tracking-wider text-stone-400">
              Institutional Document Repository (D-01 to D-16)
            </div>
            <h2 className="text-lg font-black text-white mt-0.5 font-mono">
              Certified Diligence Documents
            </h2>
          </div>
          <div className="flex items-center gap-2 text-xs font-mono">
            <span className="px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-500/40 font-bold">
              {executedCount} Executed
            </span>
            <span className="px-2.5 py-1 rounded-full bg-cyan-950 text-cyan-400 border border-cyan-500/40 font-bold">
              {inProgressCount} In Progress
            </span>
            <span className="px-2.5 py-1 rounded-full bg-stone-900 text-stone-400 border border-stone-800 font-bold">
              {pendingCount} Pending
            </span>
          </div>
        </div>

        <div className="divide-y divide-[rgba(245,211,120,0.1)] text-xs">
          {recentDocs.map((doc) => (
            <div key={doc.code} className="py-2.5 flex items-center justify-between hover:bg-[rgba(245,211,120,0.05)] px-2 rounded-xl transition-colors">
              <div className="flex items-center gap-3 min-w-0">
                <span className="mono-nums font-bold text-[#f5d378] bg-stone-900 px-2 py-0.5 rounded border border-[rgba(245,211,120,0.3)] shrink-0">
                  {doc.code}
                </span>
                <div className="min-w-0">
                  <div className="font-bold text-white truncate font-mono">{doc.title}</div>
                  <div className="text-[11px] text-stone-400 truncate">{doc.topic} &bull; {doc.description}</div>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                  doc.status === "executed" ? "bg-emerald-950 text-emerald-400 border border-emerald-500/40" :
                  doc.status === "in_progress" ? "bg-cyan-950 text-cyan-400 border border-cyan-500/40" :
                  "bg-stone-900 text-stone-400 border border-stone-800"
                }`}>
                  {doc.status.replace("_", " ")}
                </span>
                <Link
                  id={`doc-link-${doc.code.toLowerCase()}`}
                  href={`/documents/${doc.code}`}
                  className="p-1.5 rounded-lg hover:bg-stone-800 text-stone-400 hover:text-[#f5d378] transition-colors"
                  title="View document detail"
                >
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-t border-[rgba(245,211,120,0.18)] text-xs">
          <span className="text-stone-400 text-[11px] font-mono">
            &ldquo;The document on this site is the most recent version. Every version is listed with its date.&rdquo;
          </span>
          <Link
            id="view-all-documents-btn"
            href="/documents"
            className="font-bold text-[#f5d378] hover:text-[#ffe8aa] flex items-center gap-1 font-mono transition-colors"
          >
            Open Full Documents Hub (16 Artifacts) &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}
