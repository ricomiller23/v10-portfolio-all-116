"use client";

import React, { useState } from "react";
import { 
  Calculator, 
  FileText, 
  Download, 
  Menu, 
  X, 
  Lock, 
  Compass,
  Layers, 
  Sparkles, 
  Search,
  ShieldCheck
} from "lucide-react";

interface NavbarProps {
  totalCandidates: number;
  totalPipeline: string;
  tier1Count: number;
  tier2Count: number;
  tier3Count: number;
  activeNavTab: string;
  onSelectNavTab: (tab: string) => void;
  onOpenCollateral: () => void;
  onOpenCompCalc: () => void;
  onExportCsv: () => void;
  onFocusSearch: () => void;
}

export default function Navbar({
  totalCandidates,
  totalPipeline,
  tier1Count,
  tier2Count,
  tier3Count,
  activeNavTab,
  onSelectNavTab,
  onOpenCollateral,
  onOpenCompCalc,
  onExportCsv,
  onFocusSearch,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      {/* Top Institutional Header - Royal Grandmaster Glass & 24k Gold Aesthetic */}
      <header className="top-nav">
        {/* Brand Section */}
        <div className="brand-section">
          <div 
            onClick={() => onSelectNavTab("cockpit")}
            style={{ display: "flex", alignItems: "center", gap: "10px", cursor: "pointer" }}
            title="Return to Partner Overview Cockpit"
          >
            <div className="brand-badge">
              <span style={{ fontSize: "12px" }}>⚖</span> LEX-RECRUIT
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span className="brand-eyebrow" style={{ fontSize: "8.5px", lineHeight: "1" }}>PARTNER COCKPIT</span>
              <span className="deal-title" style={{ fontSize: "14px", fontWeight: 800 }}>
                Grandmaster CRM
              </span>
            </div>
          </div>
          <span className="deal-phase-pill phase-launched desktop-only">
            <Lock size={11} />
            ACTIVE DEAL VAULT
          </span>
        </div>

        {/* Center Institutional Nav Links: Guaranteed Single Line Desktop */}
        <nav className="nav-links desktop-only" aria-label="Primary Navigation">
          <button
            id="nav-cockpit-tab"
            type="button"
            onClick={() => onSelectNavTab("cockpit")}
            className={`nav-item ${activeNavTab === "cockpit" ? "active" : ""}`}
          >
            <Compass size={14} />
            <span>Overview ({totalCandidates})</span>
          </button>

          <button
            id="nav-kanban-tab"
            type="button"
            onClick={() => onSelectNavTab("kanban")}
            className={`nav-item ${activeNavTab === "kanban" ? "active" : ""}`}
          >
            <Layers size={14} color="#38bdf8" />
            <span>Kanban Pipeline</span>
          </button>

          <button
            id="nav-super-originators-tab"
            type="button"
            onClick={() => onSelectNavTab("tier1")}
            className={`nav-item ${activeNavTab === "tier1" ? "active" : ""}`}
          >
            <Sparkles size={14} color="#f5d378" />
            <span>Tier 1 Leads ({tier1Count})</span>
          </button>

          <button
            id="nav-comp-calculator-btn"
            type="button"
            onClick={onOpenCompCalc}
            className="nav-item"
          >
            <Calculator size={14} color="#34d399" />
            <span>Comp Matrix</span>
          </button>

          <button
            id="nav-recruitment-vault-btn"
            type="button"
            onClick={onOpenCollateral}
            className="nav-item"
          >
            <FileText size={14} color="#c084fc" />
            <span>Diligence Vault</span>
          </button>
        </nav>

        {/* Right Section: Compact Single Line Desktop */}
        <div className="nav-actions desktop-only">
          <button
            id="nav-search-trigger-btn"
            type="button"
            onClick={onFocusSearch}
            className="btn btn-secondary"
            style={{ fontSize: "12px", padding: "0 12px", height: "36px", gap: "6px" }}
            title="Focus partner search"
          >
            <Search size={13} color="#f5d378" />
            <span>Search</span>
          </button>

          <div className="user-simulator-bar">
            <span className="role-badge role-admin">DEAL LEAD</span>
            <span style={{ fontSize: "12px", fontWeight: 700, color: "#f8fafc" }}>Eric Miller</span>
          </div>

          <button
            id="nav-export-csv-btn"
            type="button"
            onClick={onExportCsv}
            className="btn btn-primary"
            style={{ fontSize: "12px", padding: "0 14px", height: "36px" }}
            title="Export full partner roster CSV"
          >
            <Download size={13} />
            <span>Export CSV</span>
          </button>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="mobile-nav-toggle mobile-only">
          <button
            id="mobile-menu-toggle-btn"
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="icon-btn"
            style={{ width: "44px", height: "44px" }}
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </header>

      {/* Institutional Security Ribbon: Guaranteed Single Line */}
      <div className="security-ribbon">
        <div style={{ display: "flex", alignItems: "center", gap: "10px", flexShrink: 0, whiteSpace: "nowrap" }}>
          <span style={{ display: "inline-flex", alignItems: "center", gap: "6px", color: "var(--emerald-accent)", fontWeight: 700 }}>
            <span style={{ width: "6px", height: "6px", borderRadius: "50%", backgroundColor: "#34d399", display: "inline-block", boxShadow: "0 0 8px #34d399" }} />
            SEC EDGAR LIVE INGESTION
          </span>
          <span style={{ color: "rgba(245, 211, 120, 0.4)" }}>|</span>
          <span style={{ color: "var(--text-secondary)" }}>ABA MODEL RULE 5.6 TRANSITION PROTOCOL</span>
          <span style={{ color: "rgba(245, 211, 120, 0.4)" }}>|</span>
          <span style={{ color: "#f8fafc", fontWeight: 700 }}>{totalCandidates} SOURCED PARTNERS</span>
          <span style={{ color: "rgba(245, 211, 120, 0.4)" }}>|</span>
          <span style={{ color: "var(--gold-bright)", fontWeight: 800, fontFamily: "var(--font-mono)" }}>{totalPipeline} PIPELINE</span>
        </div>
        <div className="security-ribbon-right desktop-only">
          <span style={{ color: "var(--gold-bright)" }}>OPERATOR: ricomiller@icloud.com</span>
          <span style={{ color: "rgba(245, 211, 120, 0.4)" }}>•</span>
          <span style={{ color: "#f8fafc" }}>(480) 287-2227</span>
        </div>
      </div>

      {/* Mobile Drawer Dropdown */}
      {mobileMenuOpen && (
        <div style={{
          backgroundColor: "var(--glass-bg-strong)",
          backdropFilter: "blur(18px)",
          borderBottom: "1px solid var(--border-gold)",
          padding: "18px 20px",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          zIndex: 49,
          boxShadow: "0 18px 45px rgba(0, 0, 0, 0.65)"
        }}>
          <div style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: "10px",
            backgroundColor: "rgba(12, 18, 28, 0.85)",
            padding: "14px",
            borderRadius: "10px",
            border: "1px solid var(--border-gold-subtle)",
            marginBottom: "4px"
          }}>
            <div>
              <div style={{ fontSize: "10px", fontWeight: 800, color: "var(--gold-bright)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Total Pipeline</div>
              <div style={{ fontSize: "18px", fontWeight: 800, color: "var(--gold-bright)", fontFamily: "var(--font-mono)", marginTop: "2px" }}>{totalPipeline}</div>
            </div>
            <div>
              <div style={{ fontSize: "10px", fontWeight: 800, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: "0.08em" }}>Sourced Partners</div>
              <div style={{ fontSize: "18px", fontWeight: 800, color: "#f8fafc", fontFamily: "var(--font-mono)", marginTop: "2px" }}>{totalCandidates}</div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onSelectNavTab("cockpit");
              setMobileMenuOpen(false);
            }}
            className={`btn ${activeNavTab === "cockpit" ? "btn-primary" : "btn-secondary"}`}
            style={{ justifyContent: "flex-start", width: "100%", minHeight: "44px" }}
          >
            <Compass size={16} />
            Cockpit Overview ({totalCandidates})
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectNavTab("kanban");
              setMobileMenuOpen(false);
            }}
            className={`btn ${activeNavTab === "kanban" ? "btn-primary" : "btn-secondary"}`}
            style={{ justifyContent: "flex-start", width: "100%", minHeight: "44px" }}
          >
            <Layers size={16} color="#38bdf8" />
            Kanban CRM Pipeline
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectNavTab("tier1");
              setMobileMenuOpen(false);
            }}
            className={`btn ${activeNavTab === "tier1" ? "btn-primary" : "btn-secondary"}`}
            style={{ justifyContent: "flex-start", width: "100%", minHeight: "44px" }}
          >
            <Sparkles size={16} color="#f5d378" />
            Tier 1 Super-Originators ({tier1Count})
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenCompCalc();
              setMobileMenuOpen(false);
            }}
            className="btn btn-secondary"
            style={{ justifyContent: "flex-start", width: "100%", minHeight: "44px" }}
          >
            <Calculator size={16} color="#34d399" />
            Comp Formula Matrix
          </button>

          <button
            type="button"
            onClick={() => {
              onOpenCollateral();
              setMobileMenuOpen(false);
            }}
            className="btn btn-secondary"
            style={{ justifyContent: "flex-start", width: "100%", minHeight: "44px" }}
          >
            <FileText size={16} color="#c084fc" />
            Due Diligence Vault &amp; LPQ
          </button>

          <button
            type="button"
            onClick={() => {
              onExportCsv();
              setMobileMenuOpen(false);
            }}
            className="btn btn-primary"
            style={{ justifyContent: "center", width: "100%", minHeight: "44px", marginTop: "4px" }}
          >
            <Download size={16} />
            Export Candidate Roster (CSV)
          </button>
        </div>
      )}
    </>
  );
}
