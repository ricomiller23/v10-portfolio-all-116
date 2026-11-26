"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  Layers, 
  Sun, 
  Moon, 
  Maximize2, 
  Minimize2, 
  ChevronRight, 
  ChevronLeft, 
  Sparkles,
  ArrowRight
} from "lucide-react";

export default function MechanismDiagramPage() {
  const [darkTheme, setDarkTheme] = useState(true);
  const [presentMode, setPresentMode] = useState(false);
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      title: "Step 1: Sublingual Placement",
      timing: "T = 0s",
      desc: "The ultra-thin InstaRelease strip is positioned directly underneath the tongue or along the inner buccal gum line.",
      svgHighlight: "step-1",
      science: "Avoids first-pass hepatic metabolism and prevents gastrointestinal enzymatic degradation of sensitive peptide chains."
    },
    {
      title: "Step 2: Rapid Solubilization",
      timing: "T = 15s to 30s",
      desc: "Salivary enzymes activate the biocompatible polymer matrix, causing complete disintegration into micronized bio-particles.",
      svgHighlight: "step-2",
      science: "No water required. Neutral taste profile and rapid mucosal adhesion prevent swallowing."
    },
    {
      title: "Step 3: Trans-Mucosal Infiltration",
      timing: "T = 1m to 5m",
      desc: "Active peptides penetrate the non-keratinized sublingual epithelial membrane and capillaries.",
      svgHighlight: "step-3",
      science: "Proprietary permeation enhancers expand tight junctions temporarily without irritating oral tissue."
    },
    {
      title: "Step 4: Jugular Venous Circulation",
      timing: "T = 15m to 31m",
      desc: "Direct systemic bioavailability via the superior vena cava into systemic arterial circulation.",
      svgHighlight: "step-4",
      science: "InstaMed 2025 human clinical trial confirmed 31-minute peak concentration (Tmax) vs. 51 minutes for traditional strip platforms."
    }
  ];

  return (
    <div className={`space-y-6 max-w-5xl mx-auto p-4 sm:p-6 rounded-3xl transition-colors duration-300 ${
      darkTheme ? "bg-[#0B1220] text-slate-100" : "bg-white text-slate-900 border border-slate-200"
    } ${presentMode ? "fixed inset-0 z-50 overflow-y-auto max-w-none rounded-none p-8" : ""}`}>
      {/* Controls Bar */}
      <div className="flex items-center justify-between border-b pb-4 border-slate-700/50">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-[#0071E3] text-white flex items-center justify-center font-bold">
            <Layers className="w-4 h-4" />
          </div>
          <div>
            <h1 className="text-lg font-bold">Sublingual InstaRelease Mechanism</h1>
            <p className="text-xs text-slate-400">Interactive Guided Molecular Architecture</p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setDarkTheme(!darkTheme)}
            className="p-2 rounded-lg bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-xs flex items-center gap-1.5"
            title="Toggle Dark/Light Mode"
          >
            {darkTheme ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            <span className="hidden sm:inline">{darkTheme ? "Light Mode" : "Dark Mode"}</span>
          </button>

          <button
            onClick={() => setPresentMode(!presentMode)}
            className="p-2 rounded-lg bg-[#0071E3] text-white hover:bg-[#0071E3]/90 text-xs flex items-center gap-1.5 font-bold"
            title="Present Mode Full Screen"
          >
            {presentMode ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            <span>{presentMode ? "Exit Present" : "Present Mode"}</span>
          </button>
        </div>
      </div>

      {/* Interactive Step Navigator */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
        {steps.map((s, idx) => (
          <button
            key={idx}
            onClick={() => setActiveStep(idx)}
            className={`p-3 rounded-xl border text-left transition-all ${
              activeStep === idx
                ? "bg-[#0071E3] text-white border-[#0071E3] shadow-md font-bold"
                : darkTheme
                ? "bg-slate-800/50 border-slate-700 text-slate-400 hover:bg-slate-800"
                : "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
            }`}
          >
            <div className="text-[10px] uppercase tracking-wider opacity-80">{s.timing}</div>
            <div className="font-semibold truncate mt-0.5">{s.title.split(": ")[1]}</div>
          </button>
        ))}
      </div>

      {/* Main SVG Visualization Canvas */}
      <div className={`p-8 rounded-2xl border flex flex-col items-center justify-center relative min-h-[300px] sm:min-h-[380px] overflow-hidden ${
        darkTheme ? "bg-slate-950/70 border-slate-800" : "bg-slate-50 border-slate-200"
      }`}>
        <svg viewBox="0 0 800 320" className="w-full max-w-3xl h-auto">
          <defs>
            <linearGradient id="stripGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#2997FF" />
              <stop offset="100%" stopColor="#0071E3" />
            </linearGradient>
            <linearGradient id="tissueGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#881337" stopOpacity="0.9" />
            </linearGradient>
          </defs>

          {/* Oral Cavity Background Representation */}
          <rect x="50" y="20" width="700" height="280" rx="16" fill={darkTheme ? "#0f172a" : "#f1f5f9"} stroke={darkTheme ? "#334155" : "#cbd5e1"} strokeWidth="2" />
          
          {/* Sublingual Mucosal Tissue Layer */}
          <rect x="80" y="140" width="640" height="80" rx="8" fill="url(#tissueGrad)" opacity="0.85" />
          <text x="100" y="165" fill="#ffffff" fontSize="12" fontWeight="bold">Sublingual Capillary Bed &amp; Mucosa (Vascularized Network)</text>

          {/* Blood Vessel Capillary Stream */}
          <path d="M 80 260 Q 240 230, 400 260 T 720 260" fill="none" stroke="#ef4444" strokeWidth="12" strokeDasharray="6,6" opacity="0.9" />
          <text x="100" y="295" fill={darkTheme ? "#94a3b8" : "#475569"} fontSize="11" fontWeight="bold">&rarr; Superior Vena Cava / Direct Systemic Blood Circulation &rarr;</text>

          {/* Animated Peptide Strip Component */}
          {activeStep === 0 && (
            <g className="animate-in fade-in zoom-in duration-300">
              <rect x="250" y="60" width="300" height="40" rx="8" fill="url(#stripGrad)" stroke="#60a5fa" strokeWidth="2" />
              <text x="270" y="85" fill="#ffffff" fontSize="13" fontWeight="bold">InstaRelease Strip (Intact Matrix)</text>
              <line x1="400" y1="100" x2="400" y2="135" stroke="#38bdf8" strokeWidth="3" strokeDasharray="4,4" />
            </g>
          )}

          {activeStep === 1 && (
            <g className="animate-in fade-in zoom-in duration-300">
              <circle cx="320" cy="80" r="16" fill="#38bdf8" opacity="0.8" />
              <circle cx="400" cy="80" r="22" fill="#0284c7" opacity="0.9" />
              <circle cx="480" cy="80" r="16" fill="#38bdf8" opacity="0.8" />
              <text x="310" y="115" fill={darkTheme ? "#38bdf8" : "#0284c7"} fontSize="12" fontWeight="bold">Polymer Solubilization &amp; Micronization (15-30s)</text>
            </g>
          )}

          {activeStep === 2 && (
            <g className="animate-in fade-in zoom-in duration-300">
              <line x1="320" y1="120" x2="320" y2="200" stroke="#facc15" strokeWidth="4" strokeDasharray="3,3" />
              <line x1="400" y1="120" x2="400" y2="200" stroke="#facc15" strokeWidth="4" strokeDasharray="3,3" />
              <line x1="480" y1="120" x2="480" y2="200" stroke="#facc15" strokeWidth="4" strokeDasharray="3,3" />
              <circle cx="320" cy="180" r="8" fill="#fbbf24" />
              <circle cx="400" cy="180" r="8" fill="#fbbf24" />
              <circle cx="480" cy="180" r="8" fill="#fbbf24" />
              <text x="250" y="125" fill="#fbbf24" fontSize="12" fontWeight="bold">Active Mucosal Epithelial Infiltration</text>
            </g>
          )}

          {activeStep === 3 && (
            <g className="animate-in fade-in zoom-in duration-300">
              <circle cx="200" cy="260" r="12" fill="#22c55e" />
              <circle cx="360" cy="260" r="12" fill="#22c55e" />
              <circle cx="520" cy="260" r="12" fill="#22c55e" />
              <circle cx="680" cy="260" r="12" fill="#22c55e" />
              <text x="260" y="240" fill="#22c55e" fontSize="13" fontWeight="bold">Full Systemic Bioavailability (Tmax ~31 min)</text>
            </g>
          )}
        </svg>
      </div>

      {/* Guided Step Explainer Box */}
      <div className={`p-6 rounded-2xl border ${
        darkTheme ? "bg-slate-900 border-slate-800 text-slate-200" : "bg-slate-50 border-slate-200 text-slate-800"
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b pb-3 border-slate-700/40">
          <div className="font-extrabold text-base flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-[#0071E3] text-white flex items-center justify-center text-xs">
              {activeStep + 1}
            </span>
            <span>{steps[activeStep].title}</span>
          </div>
          <span className="font-mono text-xs text-blue-400 font-bold">{steps[activeStep].timing}</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 text-xs">
          <div>
            <div className="font-bold text-slate-400 uppercase text-[10px] tracking-wider mb-1">Functional Action</div>
            <p className="leading-relaxed">{steps[activeStep].desc}</p>
          </div>
          <div>
            <div className="font-bold text-emerald-400 uppercase text-[10px] tracking-wider mb-1">Pharmacokinetic Rationale</div>
            <p className="leading-relaxed text-slate-300">{steps[activeStep].science}</p>
          </div>
        </div>

        {/* Stepper Controls */}
        <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-700/40 text-xs">
          <button
            onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
            disabled={activeStep === 0}
            className="px-3 py-1.5 rounded-lg bg-slate-800 disabled:opacity-30 hover:bg-slate-700 text-white flex items-center gap-1"
          >
            <ChevronLeft className="w-4 h-4" /> Previous Step
          </button>
          <span className="text-[11px] text-slate-400 font-mono">Step {activeStep + 1} of 4</span>
          <button
            onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
            disabled={activeStep === steps.length - 1}
            className="px-3 py-1.5 rounded-lg bg-[#0071E3] disabled:opacity-30 hover:bg-[#0071E3]/90 text-white font-bold flex items-center gap-1"
          >
            Next Step <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
