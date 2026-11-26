"use client";

import React, { useState } from "react";
import Link from "next/link";
import { 
  FlaskConical, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  CheckCircle2, 
  AlertTriangle, 
  ArrowRight,
  Zap,
  Layers,
  ChevronRight,
  FileSpreadsheet,
  Download
} from "lucide-react";

interface PeptideProduct {
  id: string;
  name: string;
  category: string;
  cogsEur: number;
  retailEur: number;
  indication: string;
  mechanism: string;
  targetDemographic: string;
}

const PEPTIDES: PeptideProduct[] = [
  {
    id: "bpc-157",
    name: "BPC-157",
    category: "Tissue & Gut Cellular Repair",
    cogsEur: 28.44,
    retailEur: 120.00,
    indication: "Gastric ulcer healing, tendon/ligament repair, leaky gut intestinal integrity.",
    mechanism: "Upregulates VEGFR2 expression and stimulates focal adhesion kinase (FAK) for accelerated neo-angiogenesis.",
    targetDemographic: "Active athletes, endurance runners, functional medicine patients with GI inflammation.",
  },
  {
    id: "ghk-cu",
    name: "GHK-Cu",
    category: "Copper Tripeptide / Skin & Collagen",
    cogsEur: 22.60,
    retailEur: 95.00,
    indication: "Dermal collagen synthesis, elastin remodeling, anti-aging cellular regeneration.",
    mechanism: "Modulates copper bioavailability, stimulates decorin/matrix metalloproteinases, and suppresses TGF-beta1 fibrotic pathways.",
    targetDemographic: "Aesthetic skincare, post-procedure dermal recovery, longevity-focused consumers.",
  },
  {
    id: "cjc-1295",
    name: "CJC-1295",
    category: "Growth Hormone Secretagogue",
    cogsEur: 27.80,
    retailEur: 130.00,
    indication: "Lean body mass preservation, nocturnal metabolic repair, systemic recovery.",
    mechanism: "Selective GHRH analog that binds pituitary receptors, stimulating pulsatile endogenous GH without prolactin/cortisol surges.",
    targetDemographic: "Men's and women's executive wellness, body composition optimization, vitality.",
  },
  {
    id: "semax",
    name: "SEMAX",
    category: "Neurogenic Cognitive Enhancer",
    cogsEur: 26.90,
    retailEur: 110.00,
    indication: "Mental clarity, executive focus, neuro-protection, stress-induced cognitive fatigue.",
    mechanism: "ACTH(4-10) analog that upregulates Brain-Derived Neurotrophic Factor (BDNF) and TrkB receptors in hippocampus.",
    targetDemographic: "Knowledge workers, high-stress executives, biohackers, neuro-recovery patients.",
  },
  {
    id: "dsip",
    name: "DSIP",
    category: "Delta Sleep-Inducing Peptide",
    cogsEur: 18.90,
    retailEur: 85.00,
    indication: "Slow-wave deep sleep architecture restoration, circadian rhythm harmonization.",
    mechanism: "Neuromodulatory nonapeptide that activates serotonergic and GABAergic sleep induction centers without sedation hangover.",
    targetDemographic: "Chronically sleep-deprived professionals, shift workers, jet lag mitigation.",
  },
];

export default function PeptidesPage() {
  const [selectedPeptide, setSelectedPeptide] = useState<PeptideProduct>(PEPTIDES[0]);
  const [memberCount, setMemberCount] = useState<number>(10000);

  const unitGrossProfit = selectedPeptide.retailEur - selectedPeptide.cogsEur;
  const unitGrossMarginPct = ((unitGrossProfit / selectedPeptide.retailEur) * 100).toFixed(1);

  const monthlyRev = memberCount * selectedPeptide.retailEur;
  const monthlyCogs = memberCount * selectedPeptide.cogsEur;
  const monthlyGrossProfit = monthlyRev - monthlyCogs;
  const annualRev = monthlyRev * 12;
  const annualGrossProfit = monthlyGrossProfit * 12;

  const fmtEur = (n: number) => {
    return new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(n);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* Eyebrow and Page Heading */}
      <div>
        <div className="text-xs uppercase tracking-widest font-bold text-[#0071E3] mb-1">
          CAPITAL-EFFICIENT PEPTIDE COMMERCIALIZATION
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-[#1D1D1F] tracking-tight">
          Peptide Science, Unit Economics & Delivery Kinetics
        </h1>
        <p className="text-sm text-[#6E6E73] mt-1 max-w-3xl">
          Powered by InstaMed® Pharmaceuticals' patented <strong>InstaRelease®</strong> sublingual and buccal oral delivery platform (Draper, UT). Eliminates painful needles while delivering systemic peptide bioavailability.
        </p>
      </div>

      {/* Delivery Platform Comparison Callout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-rose-500 mb-1">
            Traditional Injections
          </div>
          <div className="text-lg font-bold text-slate-900 mb-2">Subcutaneous Injections</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Painful needles, cold-chain refrigeration requirements, reconstitution risks, and severe consumer needle aversion (over 70% drop-off).
          </p>
        </div>

        <div className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-xs">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-500 mb-1">
            Swallowed Oral Capsules
          </div>
          <div className="text-lg font-bold text-slate-900 mb-2">Gastric Degradation</div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Gastric acid (pH 1.5) and protease enzymes destroy peptide bonds. Less than 2% systemic bioavailability survives first-pass hepatic clearance.
          </p>
        </div>

        <div className="bg-gradient-to-br from-[#0071E3] to-[#0A84FF] text-white p-5 rounded-2xl shadow-md">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-200 mb-1 flex items-center gap-1.5">
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            The ZIRO Advantage
          </div>
          <div className="text-lg font-bold text-white mb-2">InstaRelease® Oral Sublingual</div>
          <p className="text-xs text-blue-100 leading-relaxed">
            Dissolves in seconds under the tongue. Directly enters the sublingual capillary bed, completely bypassing gastric destruction with high systemic absorption.
          </p>
        </div>
      </div>

      {/* Interactive Peptide Selector & Unit Economics Calculator */}
      <div className="bg-white rounded-2xl border border-slate-200/80 p-6 sm:p-8 shadow-xs space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Interactive Peptide Product & Unit Margin Simulator
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Select an oral dissolving peptide to inspect formulation COGS, retail pricing, and subscription margins. Sourced from <code>Peptide Pro-Forma.xlsx</code>.
            </p>
          </div>
          <a
            href="/docs/Peptide Pro-Forma.xlsx"
            download
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-slate-800 transition-all"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Download Model (.xlsx)</span>
          </a>
        </div>

        {/* Product Pills */}
        <div className="flex flex-wrap gap-2">
          {PEPTIDES.map((p) => {
            const isSelected = p.id === selectedPeptide.id;
            return (
              <button
                key={p.id}
                onClick={() => setSelectedPeptide(p)}
                className={`px-4 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
                  isSelected
                    ? "bg-[#0071E3] text-white shadow-sm"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                <span>{p.name}</span>
                <span className={`text-[10px] px-1.5 py-0.5 rounded ${
                  isSelected ? "bg-white/20 text-white" : "bg-slate-200 text-slate-600"
                }`}>
                  €{p.retailEur}/mo
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Peptide Detail & Formula Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
          {/* Left: Product Science */}
          <div className="lg:col-span-5 bg-slate-50/70 p-5 rounded-xl border border-slate-200/70 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#0071E3] uppercase tracking-wider">
                {selectedPeptide.category}
              </span>
              <span className="text-xs font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                {unitGrossMarginPct}% Gross Margin
              </span>
            </div>
            <div className="text-xl font-extrabold text-slate-900">{selectedPeptide.name}</div>
            
            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Clinical Indication & Benefit
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {selectedPeptide.indication}
              </p>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Mechanism of Action
              </div>
              <p className="text-xs text-slate-600 leading-relaxed font-mono">
                {selectedPeptide.mechanism}
              </p>
            </div>

            <div>
              <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-1">
                Target Demographic Cohort
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                {selectedPeptide.targetDemographic}
              </p>
            </div>
          </div>

          {/* Right: Financial Model & Subscriber Scale */}
          <div className="lg:col-span-7 space-y-5">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-xs font-bold text-slate-800">
                  Simulated Active Monthly Subscribers
                </label>
                <span className="text-sm font-extrabold text-[#0071E3] font-mono">
                  {memberCount.toLocaleString()} members
                </span>
              </div>
              <input
                type="range"
                min="1000"
                max="50000"
                step="1000"
                value={memberCount}
                onChange={(e) => setMemberCount(parseInt(e.target.value))}
                className="w-full accent-[#0071E3] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-400 font-mono mt-1">
                <span>1,000 members (Beta)</span>
                <span>25,000 members (Year 2)</span>
                <span>50,000 members (Year 3)</span>
              </div>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Unit Retail Price</div>
                <div className="text-lg font-extrabold text-slate-900 mt-0.5">€{selectedPeptide.retailEur}</div>
                <div className="text-[10px] text-slate-400">per 30-day supply</div>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Formulation COGS</div>
                <div className="text-lg font-extrabold text-rose-600 mt-0.5">€{selectedPeptide.cogsEur}</div>
                <div className="text-[10px] text-slate-400">InstaMed contract cost</div>
              </div>

              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200/60">
                <div className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Unit Profit</div>
                <div className="text-lg font-extrabold text-emerald-600 mt-0.5">€{unitGrossProfit.toFixed(2)}</div>
                <div className="text-[10px] text-emerald-700 font-bold">{unitGrossMarginPct}% margin</div>
              </div>

              <div className="bg-blue-50/70 p-3.5 rounded-xl border border-blue-200/60">
                <div className="text-[10px] font-bold uppercase tracking-wider text-blue-700">Annual Run-Rate</div>
                <div className="text-lg font-extrabold text-[#0071E3] mt-0.5 truncate">{fmtEur(annualRev)}</div>
                <div className="text-[10px] text-blue-800 font-bold">{fmtEur(annualGrossProfit)} GP</div>
              </div>
            </div>

            {/* Summary Banner */}
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex items-center justify-between">
              <div>
                <div className="text-xs font-bold text-emerald-900">
                  Annual Recurring Revenue at {memberCount.toLocaleString()} Members:
                </div>
                <div className="text-xl font-extrabold text-emerald-700 mt-0.5">
                  {fmtEur(annualRev)} <span className="text-xs font-medium text-emerald-800">({fmtEur(annualGrossProfit)} Gross Profit)</span>
                </div>
              </div>
              <Link
                href="/raise"
                className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-[#0071E3] hover:underline"
              >
                <span>View Note Terms</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Regulatory Borderline & Supply Chain Roadmap */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-amber-600 font-bold text-sm">
            <AlertTriangle className="w-4 h-4 shrink-0" />
            <span>UK MHRA & Irish HPRA Regulatory Strategy</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            In the United Kingdom and Republic of Ireland, regulatory positioning is crucial. ZIRO navigates the borderline between functional nutritional supplements and prescription medications by marketing peptides as bio-identical nutritional amino acid complexes or utilizing compounding pharmacy fulfillment for scheduled formulations.
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs text-[#0071E3] font-semibold">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>Formulated under cGMP standards at InstaMed Draper UT facility</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-slate-200/80 shadow-xs space-y-3">
          <div className="flex items-center gap-2 text-blue-600 font-bold text-sm">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>GLP-1 Pipeline Roadmap (Semaglutide & Tirzepatide)</span>
          </div>
          <p className="text-xs text-slate-600 leading-relaxed">
            Following launch of the baseline wellness peptides (BPC-157, GHK-Cu, CJC-1295), ZIRO's Phase II clinical roadmap incorporates needle-free oral dissolving GLP-1 weight management agonists, targeting the multi-billion European metabolic health market without weekly self-injections.
          </p>
          <div className="pt-2 flex items-center gap-2 text-xs text-slate-500 font-mono">
            <span>Subject to UK/EU prescription tele-health authorization</span>
          </div>
        </div>
      </div>
    </div>
  );
}
