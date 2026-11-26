import Link from "next/link";
import { dealroomStore } from "@/lib/db/store";
import { 
  Sparkles, 
  Layers, 
  Activity, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  ArrowRight
} from "lucide-react";
import ConfirmBadge from "@/components/shared/ConfirmBadge";

export const dynamic = "force-dynamic";

export default function ProductPage() {
  const facts = dealroomStore.getFacts();

  const tmaxInsta = facts["study.instamed.tmax_instarelease"] ? JSON.parse(facts["study.instamed.tmax_instarelease"].valueJson) : 31;
  const tmaxStandard = facts["study.instamed.tmax_standard"] ? JSON.parse(facts["study.instamed.tmax_standard"].valueJson) : 51;

  const deliverables = [
    { name: "InstaMed Master Supply & License Agreement", status: "delivered", date: "Q3 2026" },
    { name: "InstaRelease 2025 Clinical Pharmacokinetic Study", status: "delivered", date: "Q3 2026" },
    { name: "White-Label German Diagnostics Lab Contract", status: "delivered", date: "Q4 2026" },
    { name: "Visual Identity & Consumer Brand Kit (D-14)", status: "delivered", date: "Q4 2026" },
    { name: "Telehealth Prescription Protocol (UK & IE)", status: "in_progress", date: "Target Q1 2027" },
    { name: "Initial Commercial Strip Batch Manufacturing", status: "in_progress", date: "Target Q1 2027" },
    { name: "Consumer iOS/Android App Launch (Rythm Health)", status: "pending", date: "Target Q2 2027" },
  ];

  const deliveredCount = deliverables.filter(d => d.status === "delivered").length;

  return (
    <div className="space-y-10 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-[#D2D2D7]/80 pb-6">
        <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
          PRODUCT & SCIENCE
        </div>
        <h1 className="text-3xl font-black text-[#1D1D1F] tracking-tight">
          How It Works & What Is Built
        </h1>
        <p className="text-sm text-[#6E6E73] mt-1.5">
          Proprietary sublingual oral dissolvable technology, clinical pharmacokinetic data, and commercial deliverables tracker.
        </p>
      </div>

      {/* Deliverables Tracker Widget */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
              Execution Progress
            </div>
            <h2 className="text-xl font-black text-[#1D1D1F]">
              Deliverables Tracker: <span className="text-[#0071E3]">{deliveredCount} / {deliverables.length} Delivered</span>
            </h2>
          </div>
          <div className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-50 text-[#0071E3] border border-blue-200">
            Phase 1 Commercialization Active
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
          {deliverables.map((item, idx) => (
            <div key={idx} className="p-3 rounded-xl bg-slate-50 border border-slate-200/80 flex items-start gap-2.5">
              {item.status === "delivered" ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
              ) : item.status === "in_progress" ? (
                <Clock className="w-4 h-4 text-blue-600 shrink-0 mt-0.5 animate-spin" />
              ) : (
                <span className="w-4 h-4 rounded-full border-2 border-slate-300 shrink-0 mt-0.5" />
              )}
              <div className="flex-1">
                <div className="font-bold text-[#1D1D1F]">{item.name}</div>
                <div className="text-[11px] text-[#6E6E73] flex items-center gap-2 mt-0.5">
                  <span>{item.date}</span>
                  <span className={`px-1.5 py-0.2 rounded text-[9px] font-bold uppercase ${
                    item.status === "delivered" ? "bg-emerald-100 text-emerald-800" :
                    item.status === "in_progress" ? "bg-blue-100 text-blue-800" :
                    "bg-slate-200 text-slate-700"
                  }`}>
                    {item.status.replace("_", " ")}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 4-Step Mechanism */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <div className="text-xs uppercase font-bold tracking-wider text-[#0071E3]">
            Sublingual Kinetics
          </div>
          <h2 className="text-xl font-bold text-[#1D1D1F] mt-1">
            The 4-Step Absorption Mechanism
          </h2>
          <p className="text-xs text-[#6E6E73] mt-1">
            Bypassing first-pass gastrointestinal acid degradation and hepatic clearance.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-7 h-7 rounded-lg bg-[#0071E3] text-white flex items-center justify-center font-bold text-xs">
              1
            </div>
            <div className="font-bold text-sm text-[#1D1D1F]">Place Sublingually</div>
            <p className="text-[#6E6E73] leading-relaxed">
              Thin, biocompatible strip is placed beneath the tongue or on the inner buccal mucosa.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-7 h-7 rounded-lg bg-[#0071E3] text-white flex items-center justify-center font-bold text-xs">
              2
            </div>
            <div className="font-bold text-sm text-[#1D1D1F]">Rapid Dissolution</div>
            <p className="text-[#6E6E73] leading-relaxed">
              InstaRelease polymer matrix liquefies within 15–30 seconds upon contact with saliva.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-7 h-7 rounded-lg bg-[#0071E3] text-white flex items-center justify-center font-bold text-xs">
              3
            </div>
            <div className="font-bold text-sm text-[#1D1D1F]">Mucosal Absorption</div>
            <p className="text-[#6E6E73] leading-relaxed">
              Active peptide molecules directly penetrate the highly vascularized sublingual epithelium.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <div className="w-7 h-7 rounded-lg bg-[#0071E3] text-white flex items-center justify-center font-bold text-xs">
              4
            </div>
            <div className="font-bold text-sm text-[#1D1D1F]">Systemic Circulation</div>
            <p className="text-[#6E6E73] leading-relaxed">
              Enters the jugular venous circulation directly, achieving fast therapeutic blood plasma levels.
            </p>
          </div>
        </div>

        <div className="pt-2">
          <Link
            href="/diagrams/mechanism"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0071E3] hover:underline"
          >
            Launch Interactive Guided Step Diagram & Present Mode &rarr;
          </Link>
        </div>
      </section>

      {/* Clinical Study & Chart */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-6">
        <div>
          <div className="text-xs uppercase font-bold tracking-wider text-[#0071E3]">
            Clinical Pharmacokinetics
          </div>
          <h2 className="text-xl font-bold text-[#1D1D1F] mt-1">
            InstaMed 2025 Human Crossover Trial
          </h2>
          <p className="text-xs text-[#6E6E73] mt-1">
            Double-blind, randomized clinical trial with 20 adults (aged 50 to 65) measuring time to peak plasma concentration (Tmax).
          </p>
        </div>

        {/* Native Visual Bar Chart */}
        <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
          <div className="text-xs font-bold text-[#1D1D1F] uppercase tracking-wider">
            Time to Peak Blood Concentration (Tmax in Minutes) &bull; Lower is Faster
          </div>

          <div className="space-y-3 pt-2">
            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-[#0071E3]">InstaRelease Dissolvable Strip (ZIRO Partner Platform)</span>
                <span className="mono-nums text-[#0071E3]">{tmaxInsta} min (~40% Faster)</span>
              </div>
              <div className="h-6 w-full bg-slate-200 rounded-lg overflow-hidden p-0.5">
                <div 
                  className="h-full bg-[#0071E3] rounded-md transition-all duration-700 flex items-center justify-end pr-2 text-[10px] text-white font-bold"
                  style={{ width: `${(tmaxInsta / 60) * 100}%` }}
                >
                  31 min
                </div>
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-bold mb-1">
                <span className="text-[#6E6E73]">Standard Oral Dissolving Strip Control</span>
                <span className="mono-nums text-[#6E6E73]">{tmaxStandard} min</span>
              </div>
              <div className="h-6 w-full bg-slate-200 rounded-lg overflow-hidden p-0.5">
                <div 
                  className="h-full bg-slate-400 rounded-md transition-all duration-700 flex items-center justify-end pr-2 text-[10px] text-white font-bold"
                  style={{ width: `${(tmaxStandard / 60) * 100}%` }}
                >
                  51 min
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Limitations Callout */}
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div className="text-xs text-amber-900 leading-relaxed">
            <strong>Study Limitations & Regulatory Compliance Notice:</strong> The study evaluated glutathione kinetics in 20 participants. The study authors explicitly note that larger prospective cohorts and molecule-specific trials are required for different peptide sequences. This clinical result does not guarantee identical kinetics or therapeutic efficacy for other peptide compounds.
          </div>
        </div>
      </section>

      {/* Customer Journey */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-4">
        <h2 className="text-lg font-bold text-[#1D1D1F]">
          The Patient & Consumer Journey
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="font-bold text-sm text-[#0071E3]">1. Telehealth Consult</div>
            <p className="text-[#6E6E73] leading-relaxed">
              Patient completes an online medical questionnaire. A licensed telehealth physician reviews health history and issues an electronic prescription.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="font-bold text-sm text-[#0071E3]">2. Discreet Delivery</div>
            <p className="text-[#6E6E73] leading-relaxed">
              Strips are dispatched directly to the consumer&apos;s home in temperature-stabilized, child-resistant barrier packaging with QR code tracking.
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
            <div className="font-bold text-sm text-[#0071E3]">3. Biomarker Feedback</div>
            <p className="text-[#6E6E73] leading-relaxed">
              At-home finger-prick blood test is returned to the German partner lab, updating the patient&apos;s biological health score in the mobile app.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
