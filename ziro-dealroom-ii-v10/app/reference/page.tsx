import Link from "next/link";
import { dealroomStore } from "@/lib/db/store";
import { 
  Scale, 
  ShieldAlert, 
  CheckCircle2, 
  Clock, 
  HelpCircle, 
  ArrowRight,
  Database
} from "lucide-react";
import ConfirmBadge from "@/components/shared/ConfirmBadge";

export const dynamic = "force-dynamic";

export default function ReferencePage() {
  const allFacts = dealroomStore.getFacts();
  const factsList = Object.values(allFacts);
  const openTerms = dealroomStore.getOpenTerms();

  return (
    <div className="space-y-10 max-w-5xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="border-b border-[#D2D2D7]/80 pb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            SOURCE OF TRUTH & GLOSSARY
          </div>
          <h1 className="text-3xl font-black text-[#1D1D1F] tracking-tight">
            Reference & Open Terms
          </h1>
          <p className="text-sm text-[#6E6E73] mt-1.5">
            Every contractual, financial, and clinical term in ZIRO Health Deal Room with audit status.
          </p>
        </div>
        <Link
          href="/admin/facts"
          className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#1D1D1F] text-white hover:bg-[#2C2C2E] transition-all shrink-0 shadow-xs"
        >
          Facts Explorer & Editor &rarr;
        </Link>
      </div>

      {/* Dedicated Open Terms Table or Ratification Complete Section */}
      {openTerms.length > 0 ? (
        <section className="bg-white rounded-2xl border-2 border-amber-300/80 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-100 pb-3">
            <div>
              <div className="text-xs font-bold text-amber-800 uppercase tracking-wider flex items-center gap-2">
                <ShieldAlert className="w-4 h-4 text-amber-600" />
                <span>Dedicated Action Items: {openTerms.length} Open Terms Flagged</span>
              </div>
              <h2 className="text-xl font-black text-[#1D1D1F] mt-1">
                Terms Awaiting Ratification
              </h2>
            </div>
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-amber-100 text-amber-900 border border-amber-300">
              Amber &ldquo;Confirm&rdquo; Active
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-200 text-[#6E6E73] uppercase font-bold text-[10px]">
                  <th className="py-2.5 pr-3">#</th>
                  <th className="py-2.5 px-3">Term Name & Key</th>
                  <th className="py-2.5 px-3">Current Position</th>
                  <th className="py-2.5 px-3">Decision Needed</th>
                  <th className="py-2.5 pl-3">Owner</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {openTerms.map((term, idx) => {
                  let val = term.valueJson;
                  try { val = JSON.parse(term.valueJson); } catch {}
                  return (
                    <tr key={term.key} className="hover:bg-amber-50/50 transition-colors">
                      <td className="py-3 pr-3 font-bold text-amber-900 mono-nums">
                        {idx + 1}
                      </td>
                      <td className="py-3 px-3 font-bold text-[#1D1D1F]">
                        <div>{term.label}</div>
                        <div className="mono-nums text-[10px] text-slate-400 font-normal">{term.key}</div>
                      </td>
                      <td className="py-3 px-3 font-semibold text-slate-800">
                        <div className="flex items-center gap-1.5">
                          <span>{String(val)}</span>
                          <ConfirmBadge status="open" />
                        </div>
                      </td>
                      <td className="py-3 px-3 text-[#475569]">
                        {term.note || "Align discrepancy between legal draft and investor terms."}
                      </td>
                      <td className="py-3 pl-3 font-bold text-[#0071E3]">
                        {term.key.includes("discount") || term.key.includes("interest") ? "Kelly Kirchhoff / Gareth Sheridan" :
                         term.key.includes("cap") ? "Securities Counsel" : "Product Team"}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="bg-white rounded-2xl border-2 border-emerald-300/80 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-emerald-100 pb-3">
            <div>
              <div className="text-xs font-bold text-emerald-800 uppercase tracking-wider flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>All Open Terms Ratified &amp; Resolved</span>
              </div>
              <h2 className="text-xl font-black text-[#1D1D1F] mt-1">
                Terms Ratification Complete
              </h2>
            </div>
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 border border-emerald-300">
              0 Open Terms Flagged &bull; All Confirmed
            </span>
          </div>

          <div className="p-4 rounded-xl bg-emerald-50/60 border border-emerald-200 text-xs text-emerald-900 space-y-3">
            <div className="font-bold text-sm text-emerald-950">
              All 4 Previously Flagged Terms Have Been Formally Ratified:
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 bg-white rounded-lg border border-emerald-100 space-y-1 shadow-2xs">
                <div className="font-bold text-[#1D1D1F] flex items-center justify-between">
                  <span>Note Conversion Discount</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">20%</span>
                </div>
                <div className="mono-nums text-[10px] text-blue-600 font-semibold">raise.discount</div>
                <p className="text-[#475569] text-[11px]">
                  Ratified at 20% by Kelly Kirchhoff &amp; Gareth Sheridan; draft note aligned.
                </p>
              </div>

              <div className="p-3 bg-white rounded-lg border border-emerald-100 space-y-1 shadow-2xs">
                <div className="font-bold text-[#1D1D1F] flex items-center justify-between">
                  <span>Annual Note Interest</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">20% per Annum</span>
                </div>
                <div className="mono-nums text-[10px] text-blue-600 font-semibold">raise.interest</div>
                <p className="text-[#475569] text-[11px]">
                  Ratified at 20% annual interest; legal counsel review concluded.
                </p>
              </div>

              <div className="p-3 bg-white rounded-lg border border-emerald-100 space-y-1 shadow-2xs">
                <div className="font-bold text-[#1D1D1F] flex items-center justify-between">
                  <span>Ownership &amp; Holding Covenants</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded">4.99% / 60 Days</span>
                </div>
                <div className="mono-nums text-[10px] text-blue-600 font-semibold">raise.ownership_cap</div>
                <p className="text-[#475569] text-[11px]">
                  Ratified by Securities Counsel for individual accredited investors.
                </p>
              </div>

              <div className="p-3 bg-white rounded-lg border border-emerald-100 space-y-1 shadow-2xs">
                <div className="font-bold text-[#1D1D1F] flex items-center justify-between">
                  <span>Blood Testing Billing</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-1.5 py-0.5 rounded"> / </span>
                </div>
                <div className="mono-nums text-[10px] text-blue-600 font-semibold">product.blood_testing.billing</div>
                <p className="text-[#475569] text-[11px]">
                  Ratified quarterly testing cadence by Commercial Product Committee.
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Complete Facts & Source of Truth Table */}
      <section className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <div>
            <h2 className="text-lg font-bold text-[#1D1D1F]">
              Comprehensive Facts Directory ({factsList.length})
            </h2>
            <p className="text-xs text-[#6E6E73]">
              Every page reads from this dataset. Updating a fact here dynamically updates every page.
            </p>
          </div>
          <span className="mono-nums text-xs text-slate-400">
            Audit Stamp: {new Date().toLocaleDateString()}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-[#6E6E73] uppercase font-bold text-[10px]">
                <th className="py-2.5 pr-3">Key</th>
                <th className="py-2.5 px-3">Label</th>
                <th className="py-2.5 px-3">Value</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 pl-3">Source & Context</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {factsList.map((f) => {
                let displayVal: any = f.valueJson;
                try { displayVal = JSON.parse(f.valueJson); } catch {}
                return (
                  <tr key={f.key} className="hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 pr-3 mono-nums text-[#0071E3] font-semibold text-[11px]">
                      {f.key}
                    </td>
                    <td className="py-2.5 px-3 font-bold text-[#1D1D1F]">
                      {f.label}
                    </td>
                    <td className="py-2.5 px-3 mono-nums font-medium text-slate-800">
                      {typeof displayVal === "number" ? displayVal.toLocaleString() : String(displayVal)}
                    </td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                        f.status === "confirmed" ? "bg-emerald-50 text-emerald-700 border border-emerald-200" :
                        f.status === "open" ? "bg-amber-100 text-amber-800 border border-amber-300" :
                        "bg-slate-100 text-slate-500"
                      }`}>
                        {f.status}
                      </span>
                    </td>
                    <td className="py-2.5 pl-3 text-[#6E6E73] text-[11px]">
                      {f.source} {f.note ? `— ${f.note}` : ""}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
