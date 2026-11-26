"use client";

import React, { useState, useEffect, useMemo, useRef } from "react";
import Navbar from "@/components/Navbar";
import LateralRadarTable, { Candidate } from "@/components/LateralRadarTable";
import CrmPipelineView from "@/components/CrmPipelineView";
import CandidateDrawer from "@/components/CandidateDrawer";
import RecruitingCollateralModal from "@/components/RecruitingCollateralModal";
import CompCalculatorModal from "@/components/CompCalculatorModal";
import initialCandidatesData from "@/data/lawyer-candidates.json";
import { 
  Briefcase, 
  TrendingUp, 
  Users, 
  ShieldCheck, 
  Calculator, 
  FileText, 
  Download, 
  Sparkles, 
  Search, 
  CheckCircle2, 
  X,
  SlidersHorizontal,
  DollarSign,
  Building2,
  ArrowUpDown
} from "lucide-react";

export default function HomePage() {
  const [candidates, setCandidates] = useState<Candidate[]>(initialCandidatesData as unknown as Candidate[]);
  const [loading, setLoading] = useState(false);
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null);
  const [isCollateralOpen, setIsCollateralOpen] = useState(false);
  const [isCompCalcOpen, setIsCompCalcOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [activeNavTab, setActiveNavTab] = useState<string>("cockpit");
  const [drawerInitialTab, setDrawerInitialTab] = useState<"clients" | "drip" | "scripts" | "comp" | "notes">("clients");

  // Prominent Search, Market, Stock Price & Sort States
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedMarket, setSelectedMarket] = useState("all");
  const [selectedPriceRange, setSelectedPriceRange] = useState("all");
  const [selectedTier, setSelectedTier] = useState("all");
  const [selectedFirmType, setSelectedFirmType] = useState("all");
  const [selectedTimeZone, setSelectedTimeZone] = useState("all");
  const [sortBy, setSortBy] = useState("bookDesc");

  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    async function loadData() {
      try {
        const res = await fetch("/api/candidates");
        const data = await res.json();
        if (data.candidates) {
          setCandidates(data.candidates);
        }
      } catch (err) {
        console.error("Failed to load candidate database:", err);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleUpdateStage = async (id: string, newStage: string) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === id ? { ...c, pipelineStage: newStage } : c))
    );
    if (selectedCandidate && selectedCandidate.id === id) {
      setSelectedCandidate((prev) => prev ? { ...prev, pipelineStage: newStage } : null);
    }

    try {
      await fetch("/api/candidates", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, pipelineStage: newStage })
      });
      showToast(`Updated stage to "${newStage}"`);
    } catch (err) {
      console.error("Failed to update pipeline stage:", err);
    }
  };

  const handleUpdateCandidate = (updated: Partial<Candidate>) => {
    if (!selectedCandidate) return;
    const updatedCandidate = { ...selectedCandidate, ...updated };
    setSelectedCandidate(updatedCandidate);
    setCandidates((prev) =>
      prev.map((c) => (c.id === selectedCandidate.id ? { ...c, ...updated } : c))
    );
  };

  const handleExportCsv = () => {
    window.location.href = "/api/export";
    showToast("Downloading sourced partner candidate roster CSV...");
  };

  const focusSearch = () => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
      searchInputRef.current.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  };

  const handleToggleSort = (field: string) => {
    if (field === "price") {
      setSortBy((prev) => (prev === "priceAsc" ? "priceDesc" : "priceAsc"));
    } else if (field === "market") {
      setSortBy((prev) => (prev === "marketAsc" ? "marketDesc" : "marketAsc"));
    } else if (field === "book") {
      setSortBy((prev) => (prev === "bookDesc" ? "bookAsc" : "bookDesc"));
    } else if (field === "name") {
      setSortBy((prev) => (prev === "nameAsc" ? "nameDesc" : "nameAsc"));
    } else if (field === "firm") {
      setSortBy((prev) => (prev === "firmAsc" ? "firmDesc" : "firmAsc"));
    } else if (field === "timezone") {
      setSortBy((prev) => (prev === "tzAsc" ? "tzDesc" : "tzAsc"));
    }
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedMarket("all");
    setSelectedPriceRange("all");
    setSelectedTier("all");
    setSelectedFirmType("all");
    setSelectedTimeZone("all");
    setSortBy("bookDesc");
    setActiveNavTab("cockpit");
    showToast("All filters and sorting reset to default view.");
  };

  // Filter & Sort candidates dynamically based on market, stock price, search query, and tiers
  const filteredCandidates = useMemo(() => {
    const result = candidates.filter((c) => {
      // 1. Text Search Query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = c.name.toLowerCase().includes(q);
        const matchesFirm = c.firm.toLowerCase().includes(q);
        const matchesCity = (c.city || "").toLowerCase().includes(q) || (c.timeZone || "").toLowerCase().includes(q) || (c.timeZoneLabel || "").toLowerCase().includes(q);
        const matchesEmail = c.email.toLowerCase().includes(q);
        const matchesPractice = (c.primaryPractice || "").toLowerCase().includes(q);
        const matchesNotes = (c.notes || "").toLowerCase().includes(q) || (c.pipelineStage || "").toLowerCase().includes(q);
        const matchesClient = c.representedClients?.some(
          (cl) => cl.ticker.toLowerCase().includes(q) || cl.name.toLowerCase().includes(q) || (cl.market || "").toLowerCase().includes(q)
        );
        if (!matchesName && !matchesFirm && !matchesCity && !matchesEmail && !matchesPractice && !matchesClient && !matchesNotes) {
          return false;
        }
      }

      // 2. Market / Exchange Filter (NASDAQ, NYSE, OTCQX, OTCQB, Pink Sheets)
      if (selectedMarket !== "all") {
        const m = selectedMarket.toLowerCase();
        const candidateMarkets = (c.allMarkets || [c.primaryMarket || ""]).map((x) => x.toLowerCase());
        const hasMarket = candidateMarkets.some((mk) => mk.includes(m)) ||
          c.representedClients?.some((cl) => (cl.market || "").toLowerCase().includes(m));
        if (!hasMarket) return false;
      }

      // 3. Stock Price Range Filter
      if (selectedPriceRange !== "all") {
        const minP = c.minStockPrice ?? c.primaryStockPrice ?? 1.0;
        const maxP = c.maxStockPrice ?? c.primaryStockPrice ?? 1.0;

        if (selectedPriceRange === "sub1") {
          // Penny / Sub-Dollar (<$1.00)
          const hasSub1 = c.representedClients?.some((cl) => (cl.stockPrice ?? 1) < 1.0) || minP < 1.0;
          if (!hasSub1) return false;
        } else if (selectedPriceRange === "1to5") {
          // $1.00 - $5.00
          const has1to5 = c.representedClients?.some((cl) => (cl.stockPrice ?? 0) >= 1.0 && (cl.stockPrice ?? 0) <= 5.0);
          if (!has1to5) return false;
        } else if (selectedPriceRange === "above5") {
          // $5.00+
          const hasAbove5 = c.representedClients?.some((cl) => (cl.stockPrice ?? 0) > 5.0) || maxP > 5.0;
          if (!hasAbove5) return false;
        }
      }

      // 4. Nav Tab or Tier filter
      const effectiveTier = activeNavTab === "tier1" ? "tier 1" : selectedTier;
      if (effectiveTier !== "all") {
        if (!c.bookTier.toLowerCase().includes(effectiveTier.toLowerCase())) {
          return false;
        }
      }

      // 5. Firm Classification filter
      if (selectedFirmType !== "all") {
        if (!c.firmTier.toLowerCase().includes(selectedFirmType.toLowerCase())) {
          return false;
        }
      }

      // 6. Time Zone filter
      if (selectedTimeZone !== "all") {
        if ((c.timeZone || "ET").toUpperCase() !== selectedTimeZone.toUpperCase()) {
          return false;
        }
      }

      return true;
    });

    // Sort results
    result.sort((a, b) => {
      if (sortBy === "priceAsc") {
        const priceA = a.primaryStockPrice ?? a.minStockPrice ?? 0;
        const priceB = b.primaryStockPrice ?? b.minStockPrice ?? 0;
        return priceA - priceB;
      }
      if (sortBy === "priceDesc") {
        const priceA = a.primaryStockPrice ?? a.maxStockPrice ?? 0;
        const priceB = b.primaryStockPrice ?? b.maxStockPrice ?? 0;
        return priceB - priceA;
      }
      if (sortBy === "marketAsc") {
        return (a.primaryMarket || "").localeCompare(b.primaryMarket || "");
      }
      if (sortBy === "marketDesc") {
        return (b.primaryMarket || "").localeCompare(a.primaryMarket || "");
      }
      if (sortBy === "bookAsc") {
        return (a.portableRevenueEstimate || 0) - (b.portableRevenueEstimate || 0);
      }
      if (sortBy === "nameAsc") {
        return a.name.localeCompare(b.name);
      }
      if (sortBy === "nameDesc") {
        return b.name.localeCompare(a.name);
      }
      if (sortBy === "firmAsc") {
        return a.firm.localeCompare(b.firm);
      }
      if (sortBy === "firmDesc") {
        return b.firm.localeCompare(a.firm);
      }
      if (sortBy === "tzAsc") {
        const tzDiff = (a.timeZoneOrder ?? 99) - (b.timeZoneOrder ?? 99);
        if (tzDiff !== 0) return tzDiff;
        return (a.city || "").localeCompare(b.city || "") || (b.portableRevenueEstimate || 0) - (a.portableRevenueEstimate || 0);
      }
      if (sortBy === "tzDesc") {
        const tzDiff = (b.timeZoneOrder ?? 0) - (a.timeZoneOrder ?? 0);
        if (tzDiff !== 0) return tzDiff;
        return (a.city || "").localeCompare(b.city || "") || (b.portableRevenueEstimate || 0) - (a.portableRevenueEstimate || 0);
      }
      // default: bookDesc
      return (b.portableRevenueEstimate || 0) - (a.portableRevenueEstimate || 0);
    });

    return result;
  }, [candidates, searchQuery, selectedMarket, selectedPriceRange, selectedTier, selectedFirmType, selectedTimeZone, sortBy, activeNavTab]);

  // Overall database totals
  const totalPipeline = "$712.9M";
  const tier1Candidates = candidates.filter((c) => c.bookTier?.includes("Tier 1"));
  const tier2Candidates = candidates.filter((c) => c.bookTier?.includes("Tier 2"));
  const tier3Candidates = candidates.filter((c) => c.bookTier?.includes("Tier 3"));

  return (
    <div style={{ backgroundColor: "var(--bg-primary)", minHeight: "100vh", color: "var(--text-primary)" }}>
      {/* Toast Notification */}
      {toastMessage && (
        <div style={{
          position: "fixed",
          bottom: "24px",
          right: "24px",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "var(--bg-card)",
          border: "1px solid var(--border-focus)",
          padding: "12px 20px",
          borderRadius: "8px",
          boxShadow: "var(--shadow-lg)",
          fontSize: "13px",
          fontWeight: 600,
          color: "#f8fafc"
        }}>
          <CheckCircle2 size={16} color="#10b981" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Institutional Top Navigation (Matching Single-Tenant VDR) */}
      <Navbar
        totalCandidates={candidates.length}
        totalPipeline={totalPipeline}
        tier1Count={tier1Candidates.length}
        tier2Count={tier2Candidates.length}
        tier3Count={tier3Candidates.length}
        activeNavTab={activeNavTab}
        onSelectNavTab={(tab) => {
          setActiveNavTab(tab);
          if (tab === "tier1") setSelectedTier("tier 1");
          if (tab === "cockpit" || tab === "kanban") setSelectedTier("all");
        }}
        onOpenCollateral={() => setIsCollateralOpen(true)}
        onOpenCompCalc={() => setIsCompCalcOpen(true)}
        onExportCsv={handleExportCsv}
        onFocusSearch={focusSearch}
      />

      {/* Main Page Container with generous breathing room */}
      <div className="page-container" style={{ padding: "28px 24px", maxWidth: "1440px" }}>
        
        {/* Royal Grandmaster Hero Header */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          marginBottom: "28px",
          flexWrap: "wrap",
          gap: "18px"
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "8px" }}>
              <span className="crest-badge">ROYAL SALON • LATERAL INTELLIGENCE CRM</span>
              <span style={{ fontSize: "11px", color: "var(--gold-bright)", fontWeight: 700 }}>24K GOLD STANDARD</span>
            </div>
            <h1 style={{ fontSize: "28px", fontWeight: 800, color: "#fff", letterSpacing: "-0.02em", marginBottom: "6px" }}>
              Lateral Partner Talent Acquisition &amp; Cockpit
            </h1>
            <p style={{ fontSize: "13.5px", color: "var(--text-secondary)", lineHeight: 1.6, maxWidth: "980px" }}>
              National Corporate &amp; Securities Partner Intelligence • Lead Operator: <strong style={{ color: "#fff" }}>Eric Miller</strong> (<a href="mailto:ricomiller@icloud.com" style={{ color: "var(--gold-bright)", textDecoration: "underline" }}>ricomiller@icloud.com</a> • (480) 287-2227) • Sourcing Corporate Counsel Across NASDAQ, NYSE, OTCQX, OTCQB &amp; Pink Sheets
            </p>
          </div>

          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center" }}>
            <button 
              id="header-open-vault-btn"
              type="button"
              onClick={() => setIsCollateralOpen(true)}
              className="btn btn-secondary"
              style={{ minHeight: "42px", padding: "0 16px", fontSize: "12.5px" }}
            >
              <FileText size={15} color="#c084fc" />
              <span>Diligence Vault &amp; LPQ</span>
            </button>
            <button 
              id="header-open-comp-btn"
              type="button"
              onClick={() => setIsCompCalcOpen(true)}
              className="btn btn-secondary"
              style={{ minHeight: "42px", padding: "0 16px", fontSize: "12.5px" }}
            >
              <Calculator size={15} color="#34d399" />
              <span>Comp Formula Matrix</span>
            </button>
            <button 
              id="header-export-btn"
              type="button"
              onClick={handleExportCsv}
              className="btn btn-primary"
              style={{ minHeight: "42px", padding: "0 18px", fontSize: "12.5px" }}
            >
              <Download size={15} />
              <span>Export Roster (CSV)</span>
            </button>
          </div>
        </div>

        {/* KPI Metrics Cards (Royal Backgammon 3D Obsidian & 24k Gold) */}
        <div className="metrics-grid" style={{ marginBottom: "28px" }}>
          <div className="metric-card">
            <div className="metric-label">Total Portable Pipeline</div>
            <div className="metric-value" style={{ color: "var(--gold-bright)" }}>{totalPipeline}</div>
            <div className="metric-sub">Aggregated Annual Client Billings</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Sourced Securities Partners</div>
            <div className="metric-value">{candidates.length} Partners</div>
            <div className="metric-sub">Corporate &amp; Capital Markets Counsel</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Tier 1 Super-Originators</div>
            <div className="metric-value" style={{ color: "#f5d378" }}>{tier1Candidates.length} Partners</div>
            <div className="metric-sub">$5.0M – $12.5M+ Portable Books</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Tier 2 Mid-Market Leads</div>
            <div className="metric-value" style={{ color: "var(--emerald-accent)" }}>{tier2Candidates.length} Partners</div>
            <div className="metric-sub">$2.5M – $5.0M Portable Books</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Public Issuer Coverage</div>
            <div className="metric-value" style={{ color: "var(--purple-accent)" }}>{candidates.reduce((acc, c) => acc + (c.representedClients?.length || 0), 0)} Issuers</div>
            <div className="metric-sub">NASDAQ, NYSE, OTCQB &amp; Pink Sheets</div>
          </div>
        </div>

        {/* PROMINENT SEARCH, MARKET & STOCK PRICE COMMAND CONSOLE */}
        <div className="command-console-panel">
          {/* Main Full-Width Search Bar */}
          <div className="console-search-box">
            <Search 
              size={18} 
              color="var(--gold-bright)" 
              style={{ position: "absolute", left: "16px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }} 
            />
            <input
              ref={searchInputRef}
              id="top-dashboard-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={`Search ${candidates.length} sourced partners by name, firm, practice, city, client company, or ticker (e.g. Goodwin, Loeb, Lucosky, BRNS, LASE, Muln, Cannabis)...`}
              className="console-search-input"
            />
            {searchQuery && (
              <button
                id="clear-search-btn"
                onClick={() => setSearchQuery("")}
                style={{
                  position: "absolute",
                  right: "12px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  background: "transparent",
                  border: "none",
                  color: "var(--text-muted)",
                  cursor: "pointer",
                  display: "flex",
                  alignItems: "center"
                }}
                title="Clear search query"
              >
                <X size={16} />
              </button>
            )}
          </div>

          {/* Filter & Sorting Controls Grid */}
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            
            {/* Row 1: Market / Exchange Filter Pills */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase", width: "110px" }}>
                Market / Exchange:
              </span>
              {[
                { id: "all", label: "All Markets" },
                { id: "nasdaq", label: "NASDAQ" },
                { id: "nyse", label: "NYSE / American" },
                { id: "otcqx", label: "OTCQX" },
                { id: "otcqb", label: "OTCQB" },
                { id: "pink", label: "Pink Sheets / OTC Pink" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  id={`filter-market-${pill.id}`}
                  onClick={() => setSelectedMarket(pill.id)}
                  style={{
                    backgroundColor: selectedMarket === pill.id ? "#0284c7" : "var(--bg-primary)",
                    color: selectedMarket === pill.id ? "#ffffff" : "var(--text-secondary)",
                    border: selectedMarket === pill.id ? "1px solid #38bdf8" : "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                    padding: "4px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s ease"
                  }}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Row 2: Stock Price Filter & Sorting Pills */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase", width: "110px" }}>
                Client Stock Price:
              </span>
              {[
                { id: "all", label: "All Prices" },
                { id: "sub1", label: "Sub-Dollar / Penny (<$1.00)" },
                { id: "1to5", label: "$1.00 – $5.00" },
                { id: "above5", label: "$5.00+" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  id={`filter-price-${pill.id}`}
                  onClick={() => setSelectedPriceRange(pill.id)}
                  style={{
                    backgroundColor: selectedPriceRange === pill.id ? "#059669" : "var(--bg-primary)",
                    color: selectedPriceRange === pill.id ? "#ffffff" : "var(--text-secondary)",
                    border: selectedPriceRange === pill.id ? "1px solid #10b981" : "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                    padding: "4px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s ease"
                  }}
                >
                  {pill.label}
                </button>
              ))}

              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", maxWidth: "100%" }}>
                <span style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: 600 }}>Sort Order:</span>
                <select
                  id="select-sort-order"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  style={{
                    backgroundColor: "var(--bg-primary)",
                    border: "1px solid var(--border-subtle)",
                    color: "#38bdf8",
                    padding: "4px 10px",
                    borderRadius: "4px",
                    fontSize: "11px",
                    fontWeight: 600,
                    outline: "none"
                  }}
                >
                  <option value="bookDesc">Estimated Book ($M High → Low)</option>
                  <option value="bookAsc">Estimated Book ($M Low → High)</option>
                  <option value="tzAsc">Time Zone: East → West (GMT → ET → CT → MT → PT)</option>
                  <option value="tzDesc">Time Zone: West → East (PT → MT → CT → ET → GMT)</option>
                  <option value="priceAsc">Stock Price (Lowest / Penny First)</option>
                  <option value="priceDesc">Stock Price (Highest First)</option>
                  <option value="marketAsc">Market / Exchange (A → Z)</option>
                  <option value="nameAsc">Attorney Name (A → Z)</option>
                  <option value="firmAsc">Law Firm (A → Z)</option>
                </select>
              </div>
            </div>

            {/* Row 2.5: Time Zone Filter & Quick Sort Pills */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", paddingTop: "4px", borderTop: "1px solid var(--border-subtle)" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "#38bdf8", textTransform: "uppercase", width: "110px" }}>
                Time Zone:
              </span>
              {[
                { id: "all", label: `All Zones (${candidates.length})` },
                { id: "ET", label: `Eastern • ET (${candidates.filter(c => (c.timeZone || "ET") === "ET").length})` },
                { id: "CT", label: `Central • CT (${candidates.filter(c => c.timeZone === "CT").length})` },
                { id: "MT", label: `Mountain • MT (${candidates.filter(c => c.timeZone === "MT").length})` },
                { id: "PT", label: `Pacific • PT (${candidates.filter(c => c.timeZone === "PT").length})` },
                { id: "GMT", label: `UK / GMT (${candidates.filter(c => c.timeZone === "GMT").length})` },
              ].map((tz) => (
                <button
                  key={tz.id}
                  id={`filter-tz-${tz.id}`}
                  onClick={() => setSelectedTimeZone(tz.id)}
                  style={{
                    backgroundColor: selectedTimeZone === tz.id ? "#0284c7" : "var(--bg-primary)",
                    color: selectedTimeZone === tz.id ? "#ffffff" : "var(--text-secondary)",
                    border: selectedTimeZone === tz.id ? "1px solid #38bdf8" : "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                    padding: "4px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    transition: "all 0.15s ease"
                  }}
                >
                  {tz.label}
                </button>
              ))}

              <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                <button
                  id="btn-sort-tz-asc"
                  onClick={() => setSortBy("tzAsc")}
                  style={{
                    backgroundColor: sortBy === "tzAsc" ? "rgba(56, 189, 248, 0.2)" : "var(--bg-primary)",
                    color: sortBy === "tzAsc" ? "#38bdf8" : "var(--text-secondary)",
                    border: sortBy === "tzAsc" ? "1px solid #38bdf8" : "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                    padding: "4px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  <ArrowUpDown size={11} />
                  <span>Sort East → West (ET→CT→MT→PT)</span>
                </button>
                <button
                  id="btn-sort-tz-desc"
                  onClick={() => setSortBy("tzDesc")}
                  style={{
                    backgroundColor: sortBy === "tzDesc" ? "rgba(168, 85, 247, 0.2)" : "var(--bg-primary)",
                    color: sortBy === "tzDesc" ? "#c084fc" : "var(--text-secondary)",
                    border: sortBy === "tzDesc" ? "1px solid #c084fc" : "1px solid var(--border-subtle)",
                    borderRadius: "4px",
                    padding: "4px 10px",
                    fontSize: "11px",
                    fontWeight: 600,
                    cursor: "pointer",
                    display: "inline-flex",
                    alignItems: "center",
                    gap: "4px"
                  }}
                >
                  <ArrowUpDown size={11} />
                  <span>Sort West → East (PT→MT→CT→ET)</span>
                </button>
              </div>
            </div>

            {/* Row 3: Book Tier & Firm Classification Pills */}
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", paddingTop: "4px", borderTop: "1px solid var(--border-subtle)" }}>
              <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase", width: "110px" }}>
                Book Tier:
              </span>
              {[
                { id: "all", label: "All Tiers" },
                { id: "tier 1", label: "Tier 1: $5M+" },
                { id: "tier 2", label: "Tier 2: $2.5M-$5M" },
                { id: "tier 3", label: "Tier 3: $1M-$2.5M" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  id={`filter-tier-${pill.id.replace(/\s+/g, "-")}`}
                  onClick={() => {
                    setSelectedTier(pill.id);
                    if (pill.id === "tier 1") setActiveNavTab("tier1");
                    else setActiveNavTab("cockpit");
                  }}
                  style={{
                    backgroundColor: selectedTier === pill.id ? "var(--bg-tertiary)" : "transparent",
                    color: selectedTier === pill.id ? "#f8fafc" : "var(--text-secondary)",
                    border: selectedTier === pill.id ? "1px solid #64748b" : "1px solid transparent",
                    borderRadius: "4px",
                    padding: "3px 8px",
                    fontSize: "11px",
                    cursor: "pointer"
                  }}
                >
                  {pill.label}
                </button>
              ))}

              <span style={{ color: "#334155", margin: "0 4px" }}>|</span>

              <span style={{ fontSize: "11px", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase" }}>
                Firm Type:
              </span>
              {[
                { id: "all", label: "All" },
                { id: "amlaw 50", label: "AmLaw 50" },
                { id: "amlaw 100", label: "AmLaw 100" },
                { id: "mid-market", label: "Mid-Market" },
                { id: "boutique", label: "Boutique" },
              ].map((pill) => (
                <button
                  key={pill.id}
                  id={`filter-firm-${pill.id.replace(/\s+/g, "-")}`}
                  onClick={() => setSelectedFirmType(pill.id)}
                  style={{
                    backgroundColor: selectedFirmType === pill.id ? "var(--bg-tertiary)" : "transparent",
                    color: selectedFirmType === pill.id ? "#f8fafc" : "var(--text-secondary)",
                    border: selectedFirmType === pill.id ? "1px solid #64748b" : "1px solid transparent",
                    borderRadius: "4px",
                    padding: "3px 8px",
                    fontSize: "11px",
                    cursor: "pointer"
                  }}
                >
                  {pill.label}
                </button>
              ))}

              {(searchQuery || selectedMarket !== "all" || selectedPriceRange !== "all" || selectedTier !== "all" || selectedFirmType !== "all" || selectedTimeZone !== "all" || sortBy !== "bookDesc") && (
                <button
                  id="reset-all-filters-btn"
                  onClick={handleResetFilters}
                  className="btn btn-secondary"
                  style={{ marginLeft: "auto", fontSize: "11px", padding: "3px 10px", height: "26px", color: "#f87171" }}
                >
                  <X size={12} />
                  <span>Reset All Filters</span>
                </button>
              )}
            </div>

            {/* Live Filter Telemetry */}
            <div style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: "12px",
              color: "var(--text-muted)",
              paddingTop: "6px"
            }}>
              <div>
                Showing <strong style={{ color: "#f8fafc" }}>{filteredCandidates.length}</strong> of {candidates.length} Sourced Securities Partners
                {selectedMarket !== "all" && <span> • Market: <strong style={{ color: "#38bdf8" }}>{selectedMarket.toUpperCase()}</strong></span>}
                {selectedPriceRange !== "all" && <span> • Price Filter Active</span>}
                {selectedTimeZone !== "all" && <span> • Time Zone: <strong style={{ color: "#38bdf8" }}>{selectedTimeZone}</strong></span>}
              </div>
              <div style={{ fontFamily: "ui-monospace, monospace" }}>
                Sort: <span style={{ color: "#38bdf8" }}>{sortBy}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Lateral Partner Table */}
        {loading ? (
          <div style={{
            backgroundColor: "var(--bg-card)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "8px",
            padding: "48px",
            textAlign: "center",
            color: "var(--text-muted)"
          }}>
            Loading {candidates.length} sourced securities partner records and market telemetry...
          </div>
        ) : activeNavTab === "kanban" ? (
          <CrmPipelineView
            candidates={filteredCandidates}
            onSelectCandidate={(cand, initialTab) => {
              setSelectedCandidate(cand);
              setDrawerInitialTab(initialTab || "clients");
            }}
            onUpdateStage={handleUpdateStage}
            onOpenEmailOutreach={(cand) => {
              setSelectedCandidate(cand);
              setDrawerInitialTab("drip");
            }}
          />
        ) : (
          <LateralRadarTable
            candidates={filteredCandidates}
            onSelectCandidate={(cand) => {
              setSelectedCandidate(cand);
              setDrawerInitialTab("clients");
            }}
            onUpdateStage={handleUpdateStage}
            selectedCandidateId={selectedCandidate?.id}
            sortBy={sortBy}
            onToggleSort={handleToggleSort}
          />
        )}
      </div>

      {/* Candidate Dossier Slide-Over Drawer */}
      <CandidateDrawer
        candidate={selectedCandidate}
        initialTab={drawerInitialTab}
        onClose={() => setSelectedCandidate(null)}
        onUpdateCandidate={handleUpdateCandidate}
      />

      {/* Recruiting Collateral / Diligence Vault Modal */}
      <RecruitingCollateralModal
        isOpen={isCollateralOpen}
        onClose={() => setIsCollateralOpen(false)}
      />

      {/* Compensation Formula Calculator Modal */}
      <CompCalculatorModal
        isOpen={isCompCalcOpen}
        onClose={() => setIsCompCalcOpen(false)}
      />
    </div>
  );
}