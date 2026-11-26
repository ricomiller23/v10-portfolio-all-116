"use client";

import React, { useState } from "react";
import { 
  Mail, 
  Phone, 
  Copy, 
  Check, 
  MapPin, 
  ChevronRight,
  ExternalLink,
  ArrowUpDown,
  ArrowUp,
  ArrowDown
} from "lucide-react";

export interface RepresentedClient {
  name: string;
  ticker: string;
  market?: string;
  stockPrice?: number;
  stockPriceDisplay?: string;
  filingForm?: string;
  secUrl?: string;
  cik?: string;
}

export interface Candidate {
  id: string;
  name: string;
  title: string;
  firm: string;
  email: string;
  phone: string;
  city: string;
  timeZone?: string;
  timeZoneLabel?: string;
  timeZoneIana?: string;
  timeZoneOrder?: number;
  primaryPractice: string;
  firmTier: string;
  bookSize?: string;
  bookTier: string;
  originatorRating?: string;
  portableRevenueEstimate?: number;
  estimatedBookRaw?: number;
  representedClients: RepresentedClient[];
  primaryClient?: RepresentedClient;
  primaryMarket?: string;
  primaryStockPrice?: number;
  primaryStockPriceDisplay?: string;
  allMarkets?: string[];
  minStockPrice?: number;
  maxStockPrice?: number;
  pipelineStage: string;
  emailOutreachHistory?: any[];
  lastContactedAt?: string;
  dripStage?: number;
  notes?: string;
  dripCampaign?: any;
  callScript?: any;
}

interface LateralRadarTableProps {
  candidates: Candidate[];
  onSelectCandidate: (candidate: Candidate) => void;
  onUpdateStage: (id: string, stage: string) => void;
  selectedCandidateId?: string;
  sortBy?: string;
  onToggleSort?: (field: string) => void;
}

export default function LateralRadarTable({
  candidates,
  onSelectCandidate,
  onUpdateStage,
  selectedCandidateId,
  sortBy = "bookDesc",
  onToggleSort,
}: LateralRadarTableProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyEmail = (e: React.MouseEvent, email: string, id: string) => {
    e.stopPropagation();
    navigator.clipboard.writeText(email);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getTimeZoneBadgeStyle = (tz?: string) => {
    switch ((tz || "ET").toUpperCase()) {
      case "ET":
        return { bg: "rgba(56, 189, 248, 0.14)", color: "#38bdf8", border: "1px solid rgba(56, 189, 248, 0.35)" };
      case "CT":
        return { bg: "rgba(16, 185, 129, 0.14)", color: "#34d399", border: "1px solid rgba(16, 185, 129, 0.35)" };
      case "MT":
        return { bg: "rgba(245, 158, 11, 0.14)", color: "#fbbf24", border: "1px solid rgba(245, 158, 11, 0.35)" };
      case "PT":
        return { bg: "rgba(168, 85, 247, 0.14)", color: "#c084fc", border: "1px solid rgba(168, 85, 247, 0.35)" };
      case "GMT":
        return { bg: "rgba(244, 63, 94, 0.14)", color: "#fb7185", border: "1px solid rgba(244, 63, 94, 0.35)" };
      default:
        return { bg: "rgba(148, 163, 184, 0.14)", color: "#94a3b8", border: "1px solid rgba(148, 163, 184, 0.35)" };
    }
  };

  const getMarketBadgeClass = (market?: string) => {
    const m = (market || "").toUpperCase();
    if (m.includes("NASDAQ")) return "market-badge-nasdaq";
    if (m === "NYSE") return "market-badge-nyse";
    if (m.includes("NYSE AMERICAN") || m.includes("AMEX")) return "market-badge-nyse-american";
    if (m.includes("OTCQX")) return "market-badge-otcqx";
    if (m.includes("OTCQB")) return "market-badge-otcqb";
    if (m.includes("PINK")) return "market-badge-pink";
    return "market-badge-other";
  };

  const stagesList = [
    "Sourced & Screened",
    "Initial Outreach",
    "Meeting Scheduled",
    "LPQ Review",
    "Partner Offer",
    "Won / Joined",
    "Passed",
    "Passed / Not Interested"
  ];

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "16px", width: "100%" }}>
      {/* Main Data Table (Desktop View) */}
      <div className="table-desktop-view table-container-card">
        <div style={{ overflowX: "auto" }}>
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: "220px" }}>
                  <div 
                    onClick={() => onToggleSort && onToggleSort("name")}
                    style={{ display: "flex", alignItems: "center", gap: "6px", cursor: onToggleSort ? "pointer" : "default" }}
                  >
                    <span>Index / Candidate</span>
                    {sortBy === "nameAsc" && <ArrowUp size={12} color="#38bdf8" />}
                    {sortBy === "nameDesc" && <ArrowDown size={12} color="#38bdf8" />}
                  </div>
                </th>
                <th style={{ width: "155px" }}>
                  <div
                    id="sort-header-timezone"
                    onClick={() => onToggleSort && onToggleSort("timezone")}
                    style={{ display: "flex", alignItems: "center", gap: "6px", cursor: onToggleSort ? "pointer" : "default" }}
                    title="Click to sort by Time Zone (East ↔ West)"
                  >
                    <MapPin size={12} color={sortBy.startsWith("tz") ? "#38bdf8" : "#94a3b8"} />
                    <span style={{ color: sortBy.startsWith("tz") ? "#38bdf8" : "inherit" }}>Office & Time Zone</span>
                    {sortBy === "tzAsc" ? <ArrowUp size={12} color="#38bdf8" /> : sortBy === "tzDesc" ? <ArrowDown size={12} color="#38bdf8" /> : <ArrowUpDown size={11} color="#64748b" />}
                  </div>
                </th>
                <th>
                  <div 
                    onClick={() => onToggleSort && onToggleSort("firm")}
                    style={{ display: "flex", alignItems: "center", gap: "6px", cursor: onToggleSort ? "pointer" : "default" }}
                  >
                    <span>Current Law Firm</span>
                    {sortBy === "firmAsc" && <ArrowUp size={12} color="#38bdf8" />}
                    {sortBy === "firmDesc" && <ArrowDown size={12} color="#38bdf8" />}
                  </div>
                </th>
                <th>
                  <div 
                    onClick={() => onToggleSort && onToggleSort("book")}
                    style={{ display: "flex", alignItems: "center", gap: "6px", cursor: onToggleSort ? "pointer" : "default" }}
                  >
                    <span>Estimated Book</span>
                    {sortBy === "bookDesc" && <ArrowDown size={12} color="#38bdf8" />}
                    {sortBy === "bookAsc" && <ArrowUp size={12} color="#38bdf8" />}
                  </div>
                </th>
                <th style={{ minWidth: "320px" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span>Represented Public Clients & Stock Price</span>
                    <div style={{ display: "flex", gap: "10px" }}>
                      <button
                        onClick={() => onToggleSort && onToggleSort("price")}
                        title="Sort by Stock Price"
                        style={{
                          background: "transparent",
                          border: "none",
                          color: sortBy.startsWith("price") ? "#38bdf8" : "var(--text-muted)",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "3px",
                          fontSize: "11px",
                          fontWeight: 600
                        }}
                      >
                        <span>Price</span>
                        {sortBy === "priceAsc" ? <ArrowUp size={12} /> : sortBy === "priceDesc" ? <ArrowDown size={12} /> : <ArrowUpDown size={11} />}
                      </button>
                      <button
                        onClick={() => onToggleSort && onToggleSort("market")}
                        title="Sort by Market / Exchange"
                        style={{
                          background: "transparent",
                          border: "none",
                          color: sortBy.startsWith("market") ? "#38bdf8" : "var(--text-muted)",
                          cursor: "pointer",
                          display: "inline-flex",
                          alignItems: "center",
                          gap: "3px",
                          fontSize: "11px",
                          fontWeight: 600
                        }}
                      >
                        <span>Market</span>
                        {sortBy === "marketAsc" ? <ArrowUp size={12} /> : <ArrowUpDown size={11} />}
                      </button>
                    </div>
                  </div>
                </th>
                <th>Direct Contact</th>
                <th>Pipeline Stage</th>
                <th style={{ textAlign: "right" }}>Dossier</th>
              </tr>
            </thead>
            <tbody>
              {candidates.map((c, idx) => {
                const isSelected = selectedCandidateId === c.id;
                const isTier1 = c.bookTier.includes("Tier 1");
                const isTier2 = c.bookTier.includes("Tier 2");
                const indexCode = `LP.${String(idx + 1).padStart(3, "0")}`;

                return (
                  <tr
                    key={c.id}
                    id={`candidate-row-${c.id}`}
                    onClick={() => onSelectCandidate(c)}
                    style={{
                      cursor: "pointer",
                      backgroundColor: isSelected ? "rgba(212, 164, 65, 0.18)" : undefined,
                      borderLeft: isSelected ? "3px solid var(--gold-bright)" : "3px solid transparent"
                    }}
                  >
                    {/* Index & Attorney Name */}
                    <td>
                      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                        <span className="index-code">{indexCode}</span>
                        <div>
                          <div style={{ fontWeight: 600, color: "#f8fafc", display: "flex", alignItems: "center", gap: "6px" }}>
                            <span>{c.name}</span>
                            {isTier1 && (
                              <span className="badge badge-bad" style={{ fontSize: "9px", padding: "1px 5px" }}>
                                T1
                              </span>
                            )}
                          </div>
                          <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>
                            {c.city}
                          </div>
                          {(c.pipelineStage?.includes("Not Interested") || (c.notes && c.notes.includes("NOT INTERESTED"))) && (
                            <div style={{
                              marginTop: "4px",
                              display: "inline-block",
                              fontSize: "9px",
                              fontWeight: 700,
                              padding: "2px 6px",
                              borderRadius: "4px",
                              backgroundColor: "rgba(244, 63, 94, 0.15)",
                              color: "#fb7185",
                              border: "1px solid rgba(244, 63, 94, 0.4)"
                            }}>
                              NOT INTERESTED • Reply Logged (April Ballard / WSGR)
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    {/* Firm & Classification */}
                    <td>
                      <div style={{ fontWeight: 500, color: "#e2e8f0" }}>{c.firm}</div>
                      <div style={{ marginTop: "3px" }}>
                        <span className={`badge ${
                          c.firmTier.includes("AmLaw 50") ? "badge-bad" : c.firmTier.includes("AmLaw 100") ? "badge-good" : "badge-secondary"
                        }`} style={{ fontSize: "10px" }}>
                          {c.firmTier}
                        </span>
                      </div>
                    </td>

                    {/* Estimated Book */}
                    <td>
                      <div style={{
                        fontFamily: "ui-monospace, monospace",
                        fontWeight: 700,
                        fontSize: "14px",
                        color: isTier1 ? "#fbbf24" : isTier2 ? "#38bdf8" : "#34d399"
                      }}>
                        {c.bookSize || "$2.5M"}
                      </div>
                      <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>
                        {c.bookTier.split(" (")[0]}
                      </div>
                    </td>

                    {/* Represented Public Clients with Market & Stock Price */}
                    <td>
                      <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
                        {c.representedClients?.slice(0, 3).map((cl, i) => (
                          <div
                            key={i}
                            className="client-pill-card"
                            title={`${cl.name} (${cl.ticker}) • ${cl.market} • ${cl.stockPriceDisplay}`}
                          >
                            <span className={`market-badge ${getMarketBadgeClass(cl.market)}`}>
                              {cl.market || "OTC"}
                            </span>
                            <span style={{
                              fontFamily: "ui-monospace, monospace",
                              fontWeight: 700,
                              fontSize: "11px",
                              color: "#f8fafc"
                            }}>
                              ${cl.ticker}
                            </span>
                            <span className="stock-price-tag">
                              {cl.stockPriceDisplay || (cl.stockPrice ? `$${cl.stockPrice.toFixed(2)}` : "$1.00")}
                            </span>
                            <span style={{
                              fontSize: "10px",
                              color: "var(--text-muted)",
                              overflow: "hidden",
                              textOverflow: "ellipsis",
                              whiteSpace: "nowrap",
                              maxWidth: "110px"
                            }}>
                              {cl.name}
                            </span>
                            {cl.secUrl && (
                              <a
                                href={cl.secUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                style={{ marginLeft: "auto", color: "#64748b" }}
                                title="View SEC filing receipt"
                              >
                                <ExternalLink size={10} />
                              </a>
                            )}
                          </div>
                        ))}
                        {c.representedClients && c.representedClients.length > 3 && (
                          <div style={{ fontSize: "10px", color: "var(--text-muted)", paddingLeft: "4px" }}>
                            +{c.representedClients.length - 3} additional public filers monitored
                          </div>
                        )}
                      </div>
                    </td>

                    {/* Direct Contact */}
                    <td onClick={(e) => e.stopPropagation()}>
                      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                        <a
                          id={`email-link-${c.id}`}
                          href={`mailto:${c.email}?subject=Confidential%20Strategic%20Inquiry%20for%20${encodeURIComponent(c.name)}`}
                          style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            backgroundColor: "var(--bg-secondary)",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "4px",
                            padding: "3px 8px",
                            fontSize: "11px",
                            fontFamily: "ui-monospace, monospace",
                            color: "#38bdf8"
                          }}
                        >
                          <Mail size={12} />
                          <span style={{ maxWidth: "120px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                            {c.email}
                          </span>
                        </a>
                        <button
                          id={`copy-email-btn-${c.id}`}
                          onClick={(e) => handleCopyEmail(e, c.email, c.id)}
                          style={{
                            background: "transparent",
                            border: "none",
                            color: "var(--text-muted)",
                            cursor: "pointer",
                            padding: "2px"
                          }}
                          title="Copy email"
                        >
                          {copiedId === c.id ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
                        </button>
                      </div>
                      <div style={{ fontSize: "11px", fontFamily: "ui-monospace, monospace", color: "var(--text-muted)", marginTop: "4px", display: "flex", alignItems: "center", gap: "4px" }}>
                        <Phone size={10} />
                        <span>{c.phone}</span>
                      </div>
                    </td>

                    {/* Pipeline Stage Dropdown */}
                    <td onClick={(e) => e.stopPropagation()}>
                      <select
                        id={`select-stage-${c.id}`}
                        value={c.pipelineStage}
                        onChange={(e) => onUpdateStage(c.id, e.target.value)}
                        style={{
                          backgroundColor: "var(--bg-tertiary)",
                          border: "1px solid var(--border-subtle)",
                          color: "var(--text-primary)",
                          borderRadius: "4px",
                          padding: "4px 8px",
                          fontSize: "11px",
                          fontWeight: 600,
                          outline: "none"
                        }}
                      >
                        {stagesList.map((st) => (
                          <option key={st} value={st}>{st}</option>
                        ))}
                      </select>
                      <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "3px" }}>
                        Drip: Stage {c.dripStage || 1} of 5
                      </div>
                    </td>

                    {/* Dossier Action Button */}
                    <td style={{ textAlign: "right" }}>
                      <button
                        id={`view-dossier-btn-${c.id}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectCandidate(c);
                        }}
                        className="btn btn-secondary"
                        style={{ padding: "4px 10px", fontSize: "11px", height: "30px", gap: "4px" }}
                      >
                        <span>View</span>
                        <ChevronRight size={13} />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Mobile Card Roster (<= 768px Viewport) */}
      <div className="table-mobile-view" style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {candidates.map((c, idx) => {
          const isSelected = selectedCandidateId === c.id;
          const isTier1 = c.bookTier.includes("Tier 1");
          const indexCode = `LP.${String(idx + 1).padStart(3, "0")}`;

          return (
            <div
              key={c.id}
              onClick={() => onSelectCandidate(c)}
              style={{
                backgroundColor: isSelected ? "rgba(212, 164, 65, 0.16)" : "var(--bg-card)",
                border: isSelected ? "1px solid var(--gold-bright)" : "1px solid var(--border-gold-subtle)",
                borderRadius: "14px",
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "14px",
                boxShadow: "var(--shadow-md)",
                backdropFilter: "blur(14px)",
                cursor: "pointer"
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span className="index-code">{indexCode}</span>
                    <h3 style={{ fontSize: "15px", fontWeight: 700, color: "#f8fafc" }}>{c.name}</h3>
                    {isTier1 && <span className="badge badge-bad" style={{ fontSize: "9px" }}>T1</span>}
                  </div>
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px", display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                    <span>{c.firm} • {c.city}</span>
                    <span style={{
                      backgroundColor: getTimeZoneBadgeStyle(c.timeZone).bg,
                      color: getTimeZoneBadgeStyle(c.timeZone).color,
                      border: getTimeZoneBadgeStyle(c.timeZone).border,
                      fontSize: "10px",
                      fontWeight: 700,
                      padding: "1px 6px",
                      borderRadius: "4px",
                      fontFamily: "ui-monospace, monospace"
                    }}>
                      {c.timeZoneLabel || c.timeZone || "ET"}
                    </span>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{
                    fontFamily: "ui-monospace, monospace",
                    fontWeight: 700,
                    fontSize: "14px",
                    color: isTier1 ? "#fbbf24" : "#38bdf8"
                  }}>
                    {c.bookSize || "$2.5M"}
                  </div>
                  <div style={{ fontSize: "10px", color: "var(--text-muted)" }}>Book</div>
                </div>
              </div>

              {/* Monitored Clients on Mobile */}
              <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                {c.representedClients?.slice(0, 3).map((cl, i) => (
                  <div key={i} className="client-pill-card" style={{ fontSize: "10px" }}>
                    <span className={`market-badge ${getMarketBadgeClass(cl.market)}`} style={{ fontSize: "9px" }}>
                      {cl.market || "OTC"}
                    </span>
                    <span style={{ fontWeight: 700, color: "#f8fafc" }}>${cl.ticker}</span>
                    <span className="stock-price-tag">{cl.stockPriceDisplay}</span>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: "8px", alignItems: "center", marginTop: "4px" }}>
                <a
                  href={`mailto:${c.email}`}
                  onClick={(e) => e.stopPropagation()}
                  className="btn btn-secondary"
                  style={{ flex: 1, justifyContent: "center", fontSize: "12px", height: "36px" }}
                >
                  <Mail size={13} />
                  Email
                </a>
                <a
                  href={`tel:${c.phone}`}
                  onClick={(e) => e.stopPropagation()}
                  className="btn btn-secondary"
                  style={{ flex: 1, justifyContent: "center", fontSize: "12px", height: "36px" }}
                >
                  <Phone size={13} />
                  Call
                </a>
                <button
                  onClick={() => onSelectCandidate(c)}
                  className="btn btn-primary"
                  style={{ flex: 1, justifyContent: "center", fontSize: "12px", height: "36px" }}
                >
                  Dossier
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}