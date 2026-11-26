"use client";

import React, { useState } from "react";
import { 
  X, 
  Calculator, 
  DollarSign, 
  TrendingUp, 
  Copy, 
  Check, 
  ShieldCheck, 
  Sparkles,
  ArrowRight
} from "lucide-react";

interface CompCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CompCalculatorModal({
  isOpen,
  onClose,
}: CompCalculatorModalProps) {
  if (!isOpen) return null;

  const [collections, setCollections] = useState<number>(3000000);
  const [crossSoldVolume, setCrossSoldVolume] = useState<number>(750000);
  const [copied, setCopied] = useState(false);

  const lockstepTakeHome = Math.round(collections * 0.28);
  const directComp = Math.round(collections * 0.45);
  const originationComp = Math.round(crossSoldVolume * 0.18);
  const totalPlatformTakeHome = directComp + originationComp;
  const annualNetAdvantage = totalPlatformTakeHome - lockstepTakeHome;

  const copySummary = () => {
    const summary = `LATERAL PARTNER ECONOMIC PRO-FORMA SUMMARY
--------------------------------------------------
Annual Direct Collections: $${(collections / 1000000).toFixed(2)}M
Cross-Sold Origination Volume: $${(crossSoldVolume / 1000).toLocaleString()}k

AMLAW LOCKSTEP TAKE-HOME:
$${(lockstepTakeHome / 1000).toLocaleString()}k (~28% net take-home)

OUR NATIONAL PLATFORM TAKE-HOME:
$${(totalPlatformTakeHome / 1000).toLocaleString()}k (45% direct + 18% cross-sell)
- Direct Collections (45%): $${(directComp / 1000).toLocaleString()}k
- Cross-Sold Originations (18%): $${(originationComp / 1000).toLocaleString()}k

ANNUAL TAKE-HOME ADVANTAGE: +$${(annualNetAdvantage / 1000).toLocaleString()}k / year
GUARANTEE: 90-180 Day Bridge Draw Protection
--------------------------------------------------`;

    navigator.clipboard.writeText(summary);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content"
        style={{ maxWidth: "760px", padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{
          backgroundColor: "#0b1120",
          borderBottom: "1px solid var(--border-subtle)",
          padding: "16px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span className="brand-badge">COMPENSATION MATRIX</span>
            <span style={{ fontSize: "15px", fontWeight: 700, color: "#f8fafc" }}>
              Lateral Partner Net Take-Home & Collections Modeler
            </span>
          </div>
          <button
            id="close-comp-calc-modal-btn"
            onClick={onClose}
            className="icon-btn"
            style={{ minWidth: "44px", minHeight: "44px", borderRadius: "10px" }}
          >
            <X size={16} />
          </button>
        </div>

        <div style={{ padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
          {/* Sliders */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "20px" }}>
            <div style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "8px", padding: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                  Direct Collections
                </span>
                <span style={{ fontFamily: "ui-monospace, monospace", fontSize: "14px", fontWeight: 700, color: "#38bdf8" }}>
                  ${(collections / 1000000).toFixed(2)}M
                </span>
              </div>
              <input
                id="comp-collections-slider"
                type="range"
                min={500000}
                max={10000000}
                step={250000}
                value={collections}
                onChange={(e) => setCollections(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#3b82f6", cursor: "pointer" }}
              />
            </div>

            <div style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "8px", padding: "16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                  Cross-Sold Originations
                </span>
                <span style={{ fontFamily: "ui-monospace, monospace", fontSize: "14px", fontWeight: 700, color: "#34d399" }}>
                  ${(crossSoldVolume / 1000).toLocaleString()}k
                </span>
              </div>
              <input
                id="comp-cross-sell-slider"
                type="range"
                min={0}
                max={3000000}
                step={100000}
                value={crossSoldVolume}
                onChange={(e) => setCrossSoldVolume(Number(e.target.value))}
                style={{ width: "100%", accentColor: "#10b981", cursor: "pointer" }}
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "16px" }}>
            <div style={{ backgroundColor: "var(--bg-card)", border: "1px solid var(--border-subtle)", borderRadius: "8px", padding: "18px" }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-muted)", textTransform: "uppercase" }}>
                AmLaw 50 / 100 Lockstep
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, fontFamily: "ui-monospace, monospace", color: "#cbd5e1", margin: "8px 0" }}>
                ${(lockstepTakeHome / 1000).toLocaleString()}k
              </div>
              <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                ~28% Net Take-Home after firm overhead, capital calls, and black-box partner haircuts.
              </div>
            </div>

            <div style={{ backgroundColor: "rgba(16, 185, 129, 0.08)", border: "1px solid rgba(16, 185, 129, 0.3)", borderRadius: "8px", padding: "18px" }}>
              <div style={{ fontSize: "11px", fontWeight: 700, color: "#34d399", textTransform: "uppercase" }}>
                Our National Formula
              </div>
              <div style={{ fontSize: "28px", fontWeight: 700, fontFamily: "ui-monospace, monospace", color: "#34d399", margin: "8px 0" }}>
                ${(totalPlatformTakeHome / 1000).toLocaleString()}k
              </div>
              <div style={{ fontSize: "12px", color: "#a7f3d0" }}>
                45% Direct Collections (${(directComp / 1000).toLocaleString()}k) + 18% Cross-Sold (${(originationComp / 1000).toLocaleString()}k).
              </div>
            </div>
          </div>

          {/* Net Advantage Banner */}
          <div style={{
            backgroundColor: "rgba(56, 189, 248, 0.08)",
            border: "1px solid rgba(56, 189, 248, 0.3)",
            borderRadius: "8px",
            padding: "16px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center"
          }}>
            <div>
              <div style={{ fontSize: "12px", fontWeight: 700, color: "#38bdf8", textTransform: "uppercase" }}>
                Annual Net Take-Home Advantage
              </div>
              <div style={{ fontSize: "12px", color: "#cbd5e1", marginTop: "2px" }}>
                Direct personal cash flow improvement from existing client collections
              </div>
            </div>
            <div style={{ fontSize: "24px", fontWeight: 800, fontFamily: "ui-monospace, monospace", color: "#f8fafc" }}>
              +${(annualNetAdvantage / 1000).toLocaleString()}k<span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: 400 }}> / yr</span>
            </div>
          </div>
        </div>

        <div style={{
          backgroundColor: "#0b1120",
          borderTop: "1px solid var(--border-subtle)",
          padding: "12px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center"
        }}>
          <button
            id="copy-comp-summary-btn"
            onClick={copySummary}
            className="btn btn-secondary"
            style={{ fontSize: "11px" }}
          >
            {copied ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
            <span>{copied ? "Copied Pro-Forma Summary" : "Copy Pro-Forma Summary"}</span>
          </button>

          <button
            id="close-comp-modal-footer-btn"
            onClick={onClose}
            className="btn btn-primary"
            style={{ fontSize: "12.5px", minHeight: "44px", padding: "0 18px" }}
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
