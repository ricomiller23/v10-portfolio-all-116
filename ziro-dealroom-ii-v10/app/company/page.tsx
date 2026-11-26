import Link from "next/link";
import { dealroomStore } from "@/lib/db/store";
import { 
  Building2, 
  CheckCircle2, 
  Clock, 
  ShieldCheck, 
  ExternalLink, 
  Globe, 
  Award, 
  FileText,
  Users
} from "lucide-react";

export const dynamic = "force-dynamic";

export default function CompanyPage() {
  const facts = dealroomStore.getFacts();

  const rebrandSteps = [
    {
      title: "1. Corporate Name Change",
      detail: "Change corporate name from Tristar Wellness Solutions, Inc. to ZIRO Health Corp.",
      status: "In Progress",
      statusColor: "bg-blue-100 text-blue-800 border-blue-200"
    },
    {
      title: "2. 20:1 Reverse Stock Split",
      detail: "Corporate reset to reduce common share float, clear microcap overhang, and restructure clean capital base.",
      status: "In Progress",
      statusColor: "bg-blue-100 text-blue-800 border-blue-200"
    },
    {
      title: "3. OTC Ticker Symbol Update",
      detail: "Change trading ticker symbol from TWSI to ZIRO upon FINRA corporate actions qualification.",
      status: "Pending",
      statusColor: "bg-slate-100 text-slate-700 border-slate-200"
    },
    {
      title: "4. Board Governance Reconstitution",
      detail: "Formally appoint Gareth Sheridan as Chairman of the Board of Directors.",
      status: "Confirmed",
      statusColor: "bg-emerald-100 text-emerald-800 border-emerald-200"
    }
  ];

  return (
    <div className="space-y-10 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-[#D2D2D7]/80 pb-6">
        <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
          CORPORATE PROFILE
        </div>
        <h1 className="text-3xl font-black text-[#1D1D1F] tracking-tight">
          The Company & Corporate Reset
        </h1>
        <p className="text-sm text-[#6E6E73] mt-1.5">
          Restructuring public vehicle Tristar Wellness Solutions (OTC: TWSI) into ZIRO Health: governance, strategic partners, and IP assets.
        </p>
      </div>

      {/* Corporate Rebrand Roadmap */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#1D1D1F]">
              Corporate Action Roadmap: TWSI &rarr; ZIRO
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Four-stage recapitalization to establish a clean public vehicle for institutional growth.
            </p>
          </div>
          <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-blue-50 text-blue-700 border border-blue-200">
            FINRA Action Pending
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          {rebrandSteps.map((step, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-slate-50 border border-slate-200/80 space-y-2">
              <div className="flex items-center justify-between">
                <span className="font-bold text-sm text-[#1D1D1F]">{step.title}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase border ${step.statusColor}`}>
                  {step.status}
                </span>
              </div>
              <p className="text-[#6E6E73] leading-relaxed">
                {step.detail}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Leadership Details */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <h2 className="text-lg font-bold text-[#1D1D1F]">
          Executive Leadership & Board of Directors
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-[#0071E3] text-white flex items-center justify-center font-bold text-lg shadow-xs">
                KK
              </div>
              <div>
                <div className="font-bold text-base text-[#1D1D1F]">Kelly L. Kirchhoff</div>
                <div className="text-xs font-semibold text-[#0071E3]">Chief Executive Officer</div>
              </div>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              Veteran executive overseeing the restructuring of TWSI into ZIRO. Manages cross-border regulatory compliance, partner agreements with InstaMed and German diagnostics facilities, and international logistics.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200/80 bg-slate-50/50 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-xs">
                GS
              </div>
              <div>
                <div className="font-bold text-base text-[#1D1D1F]">Gareth Sheridan</div>
                <div className="text-xs font-semibold text-emerald-700">Incoming Chairman</div>
              </div>
            </div>
            <p className="text-xs text-[#475569] leading-relaxed">
              Founder & CEO of Nutriband (Nasdaq: NTRB). Member of the Nasdaq Life Sciences Advisory Board; frequent speaker at Nasdaq NYC. Brings extensive capital markets governance, transdermal/oral formulation acumen, and institutional investor relationships.
            </p>
          </div>
        </div>
      </section>

      {/* Strategic Partners */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <h2 className="text-lg font-bold text-[#1D1D1F]">
          Strategic Supply & Formulation Partners
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">Technology & Manufacturing</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                Exclusive Rights
              </span>
            </div>
            <div className="font-bold text-base text-[#1D1D1F]">InstaMed (Draper, Utah)</div>
            <div className="text-xs text-[#6E6E73]">Lead Scientist: Dr. Tracy Gibbs</div>
            <p className="text-xs text-[#475569] leading-relaxed">
              Proprietary sublingual oral dissolvable strip manufacturer. Developer of InstaRelease mucosal absorption matrix with confirmed ~40% faster bioavailability in peer human trials.
            </p>
          </div>

          <div className="p-5 rounded-xl border border-slate-200 bg-white space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">Clinical Diagnostics</span>
              <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">
                ISO Certified
              </span>
            </div>
            <div className="font-bold text-base text-[#1D1D1F]">Partner Lab (Germany)</div>
            <div className="text-xs text-[#6E6E73]">Diagnostics Processing Center</div>
            <p className="text-xs text-[#475569] leading-relaxed">
              High-throughput clinical pathology facility in Germany delivering automated blood biomarker analysis for the UK, Irish, and European consumer wellness testing programs.
            </p>
          </div>
        </div>
      </section>

      {/* Domains & Brand Assets */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-[#1D1D1F]">
          Brand Assets & Digital Domains
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-[#1D1D1F]">zirohealth.com</div>
            <div className="text-[#6E6E73] text-[11px] mt-0.5">Primary Corporate Domain</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-[#1D1D1F]">rythmhealth.com</div>
            <div className="text-[#6E6E73] text-[11px] mt-0.5">Consumer App & Blood Testing</div>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200">
            <div className="font-bold text-[#1D1D1F]">D-14 Marketing Kit</div>
            <div className="text-[#6E6E73] text-[11px] mt-0.5">Visual Identity & Strip Renders</div>
          </div>
        </div>
      </section>
    </div>
  );
}
