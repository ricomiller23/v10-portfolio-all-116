"use client";

import React, { useState } from "react";
import { Candidate } from "./LateralRadarTable";
import { 
  Briefcase, 
  Send, 
  CheckCircle2, 
  Clock, 
  Building2, 
  DollarSign, 
  ChevronRight, 
  Sparkles, 
  FileText, 
  Mail, 
  Phone,
  Search,
  ExternalLink,
  SlidersHorizontal,
  ArrowRight
} from "lucide-react";

interface CrmPipelineViewProps {
  candidates: Candidate[];
  onSelectCandidate: (candidate: Candidate, initialTab?: "clients" | "drip" | "scripts" | "comp" | "notes") => void;
  onUpdateStage: (candidateId: string, newStage: string) => void;
  onOpenEmailOutreach: (candidate: Candidate) => void;
}

interface KanbanStage {
  id: string;
  label: string;
  colorBorder: string;
  colorBg: string;
  badgeBg: string;
  badgeColor: string;
  matcher: (stage: string) => boolean;
}

const STAGES: KanbanStage[] = [
  {
    id: "screened",
    label: "1. Sourced & Screened",
    colorBorder: "rgba(100, 116, 139, 0.4)",
    colorBg: "rgba(15, 23, 42, 0.6)",
    badgeBg: "rgba(100, 116, 139, 0.2)",
    badgeColor: "#94a3b8",
    matcher: (s: string) => s.includes("Sourced") || s.includes("Screened") || s === "screened"
  },
  {
    id: "outreach_ready",
    label: "2. Outreach Ready",
    colorBorder: "rgba(245, 158, 11, 0.4)",
    colorBg: "rgba(69, 26, 3, 0.2)",
    badgeBg: "rgba(245, 158, 11, 0.2)",
    badgeColor: "#fbbf24",
    matcher: (s: string) => s.includes("Ready") || s === "outreach_ready"
  },
  {
    id: "contacted",
    label: "3. Contacted / Pitch Sent",
    colorBorder: "rgba(56, 189, 248, 0.4)",
    colorBg: "rgba(12, 74, 110, 0.2)",
    badgeBg: "rgba(56, 189, 248, 0.2)",
    badgeColor: "#38bdf8",
    matcher: (s: string) => s.includes("Contacted") || s.includes("Pitch") || s === "contacted"
  },
  {
    id: "diligence",
    label: "4. In Dialogue & LPQ",
    colorBorder: "rgba(168, 85, 247, 0.4)",
    colorBg: "rgba(88, 28, 135, 0.2)",
    badgeBg: "rgba(168, 85, 247, 0.2)",
    badgeColor: "#c084fc",
    matcher: (s: string) => s.includes("Discussion") || s.includes("Diligence") || s.includes("Dialogue") || s === "diligence"
  },
  {
    id: "term_sheet",
    label: "5. Lateral Offer / Matrix",
    colorBorder: "rgba(16, 185, 129, 0.4)",
    colorBg: "rgba(6, 78, 59, 0.2)",
    badgeBg: "rgba(16, 185, 129, 0.2)",
    badgeColor: "#34d399",
    matcher: (s: string) => s.includes("Offer") || s.includes("Term Sheet") || s === "term_sheet"
  },
  {
    id: "signed",
    label: "6. Joined / Onboarded",
    colorBorder: "rgba(59, 130, 246, 0.4)",
    colorBg: "rgba(30, 58, 138, 0.2)",
    badgeBg: "rgba(59, 130, 246, 0.2)",
    badgeColor: "#60a5fa",
    matcher: (s: string) => s.includes("Signed") || s.includes("Joined") || s.includes("Onboarded") || s === "signed"
  },
  {
    id: "passed",
    label: "7. Passed / Not Interested",
    colorBorder: "rgba(244, 63, 94, 0.4)",
    colorBg: "rgba(76, 5, 25, 0.25)",
    badgeBg: "rgba(244, 63, 94, 0.2)",
    badgeColor: "#fb7185",
    matcher: (s: string) => s.includes("Passed") || s.includes("Not Interested") || s.includes("Declined") || s === "passed"
  }
];

export default function CrmPipelineView({
  candidates,
  onSelectCandidate,
  onUpdateStage,
  onOpenEmailOutreach
}: CrmPipelineViewProps) {
  const [filterQuery, setFilterQuery] = useState("");

  const filteredCandidates = candidates.filter((c) => {
    if (!filterQuery.trim()) return true;
    const q = filterQuery.toLowerCase().trim();
    return (
      c.name.toLowerCase().includes(q) ||
      c.firm.toLowerCase().includes(q) ||
      c.city?.toLowerCase().includes(q) || (c.timeZone || "").toLowerCase().includes(q) || (c.timeZoneLabel || "").toLowerCase().includes(q) ||
      c.representedClients?.some(cl => cl.ticker.toLowerCase().includes(q) || cl.name.toLowerCase().includes(q)) || (c.notes || "").toLowerCase().includes(q) || (c.pipelineStage || "").toLowerCase().includes(q)
    );
  });

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "20px", width: "100%" }}>
      {/* Header Controls & Context */}
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        flexWrap: "wrap",
        gap: "14px",
        background: "var(--bg-card)",
        backdropFilter: "blur(14px)",
        border: "1px solid var(--border-gold-subtle)",
        borderRadius: "14px",
        padding: "18px 24px",
        boxShadow: "var(--shadow-md)"
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
            <Briefcase size={18} color="#38bdf8" />
            <h2 style={{ fontSize: "16px", fontWeight: 700, color: "#f8fafc", margin: 0 }}>
              Partner Recruitment Outreach Pipeline & Kanban CRM
            </h2>
          </div>
          <p style={{ fontSize: "12px", color: "var(--text-secondary)", margin: 0 }}>
            Track confidential lateral candidate progression across 6 stages from initial EDGAR ingestion to executed partner offer.
          </p>
        </div>

        {/* Quick Search in Kanban */}
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          backgroundColor: "var(--bg-secondary)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "6px",
          padding: "6px 12px",
          minWidth: "280px"
        }}>
          <Search size={14} color="#94a3b8" />
          <input
            id="kanban-filter-input"
            type="text"
            placeholder="Filter partners in pipeline..."
            value={filterQuery}
            onChange={(e) => setFilterQuery(e.target.value)}
            style={{
              background: "transparent",
              border: "none",
              color: "#f8fafc",
              fontSize: "12px",
              outline: "none",
              width: "100%"
            }}
          />
        </div>
      </div>

      {/* Kanban Board Columns Grid */}
      <div style={{
        display: "grid",
        gridTemplateColumns: "repeat(7, minmax(280px, 1fr))",
        gap: "14px",
        overflowX: "auto",
        paddingBottom: "16px"
      }}>
        {STAGES.map((col) => {
          const colCandidates = filteredCandidates.filter((c) => col.matcher(c.pipelineStage || ""));
          const totalBookInCol = colCandidates.reduce((acc, c) => acc + (c.portableRevenueEstimate || c.estimatedBookRaw || 0), 0);

          return (
            <div
              key={col.id}
              style={{
                backgroundColor: col.colorBg,
                border: `1px solid ${col.colorBorder}`,
                borderRadius: "10px",
                display: "flex",
                flexDirection: "column",
                minWidth: "280px",
                maxHeight: "calc(100vh - 220px)",
                overflow: "hidden"
              }}
            >
              {/* Column Header */}
              <div style={{
                padding: "12px 14px",
                borderBottom: `1px solid ${col.colorBorder}`,
                backgroundColor: "rgba(11, 17, 32, 0.8)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center"
              }}>
                <div>
                  <div style={{ fontSize: "12px", fontWeight: 700, color: col.badgeColor }}>
                    {col.label}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", fontFamily: "ui-monospace, monospace" }}>
                    ${(totalBookInCol / 1e6).toFixed(1)}M Pipeline
                  </div>
                </div>
                <span style={{
                  backgroundColor: col.badgeBg,
                  color: col.badgeColor,
                  fontSize: "11px",
                  fontWeight: 700,
                  padding: "2px 8px",
                  borderRadius: "12px",
                  fontFamily: "ui-monospace, monospace"
                }}>
                  {colCandidates.length}
                </span>
              </div>

              {/* Candidates Cards List */}
              <div style={{
                padding: "12px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
                overflowY: "auto",
                flex: 1
              }}>
                {colCandidates.map((c) => {
                  const hasEmailSent = c.emailOutreachHistory && c.emailOutreachHistory.length > 0;
                  const latestEmail = (hasEmailSent && c.emailOutreachHistory) ? c.emailOutreachHistory[0] : null;
                  const isTier1 = c.bookTier?.includes("Tier 1");

                  return (
                    <div
                      key={c.id}
                      style={{
                        backgroundColor: "var(--bg-card)",
                        border: "1px solid var(--border-subtle)",
                        borderRadius: "8px",
                        padding: "12px",
                        boxShadow: "var(--shadow-sm)",
                        display: "flex",
                        flexDirection: "column",
                        gap: "8px",
                        transition: "all 0.15s ease",
                        position: "relative"
                      }}
                    >
                      {/* Top Row: Name, Tier & Book */}
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "6px" }}>
                        <div>
                          <div 
                            onClick={() => onSelectCandidate(c)}
                            style={{ 
                              fontSize: "13px", 
                              fontWeight: 700, 
                              color: "#f8fafc", 
                              cursor: "pointer",
                              display: "flex",
                              alignItems: "center",
                              gap: "4px"
                            }}
                            title="Open candidate dossier"
                          >
                            <span>{c.name}</span>
                            <ChevronRight size={13} color="#94a3b8" />
                          </div>
                          <div style={{ fontSize: "11px", color: "var(--text-secondary)" }}>
                            {c.firm} {c.city ? `• ${c.city}` : ""} {c.timeZone ? `(${c.timeZone})` : ""}
                          </div>
                        </div>

                        <span style={{
                          backgroundColor: isTier1 ? "rgba(245, 158, 11, 0.15)" : "rgba(56, 189, 248, 0.15)",
                          color: isTier1 ? "#fbbf24" : "#38bdf8",
                          border: isTier1 ? "1px solid rgba(245, 158, 11, 0.3)" : "1px solid rgba(56, 189, 248, 0.3)",
                          fontSize: "11px",
                          fontWeight: 700,
                          padding: "2px 6px",
                          borderRadius: "4px",
                          fontFamily: "ui-monospace, monospace",
                          whiteSpace: "nowrap"
                        }}>
                          {c.bookSize || `$${((c.portableRevenueEstimate || 0) / 1e6).toFixed(1)}M`}
                        </span>
                      </div>

                      {/* Primary Represented Public Client */}
                      {c.primaryClient && (
                        <div style={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          backgroundColor: "var(--bg-secondary)",
                          border: "1px solid var(--border-subtle)",
                          borderRadius: "4px",
                          padding: "4px 8px",
                          fontSize: "11px"
                        }}>
                          <div style={{ display: "flex", alignItems: "center", gap: "6px", overflow: "hidden" }}>
                            <span className="index-code">${c.primaryClient.ticker}</span>
                            <span style={{ color: "#cbd5e1", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                              {c.primaryClient.name}
                            </span>
                          </div>
                          <span style={{ color: "#34d399", fontWeight: 700, fontFamily: "ui-monospace, monospace", flexShrink: 0 }}>
                            {c.primaryStockPriceDisplay || (c.primaryStockPrice ? `$${c.primaryStockPrice}` : "$1.00")}
                          </span>
                        </div>
                      )}

                      {/* EMAIL STATUS BADGE (Integration showing emails have gone out) */}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "10px", marginTop: "2px" }}>
                        {(c.pipelineStage?.includes("Not Interested") || c.pipelineStage?.includes("Passed")) ? (
                          <div style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            backgroundColor: "rgba(244, 63, 94, 0.15)",
                            color: "#fb7185",
                            border: "1px solid rgba(244, 63, 94, 0.4)",
                            padding: "2px 6px",
                            borderRadius: "4px",
                            fontWeight: 700
                          }}>
                            <span>NOT INTERESTED / DECLINED</span>
                          </div>
                        ) : hasEmailSent ? (
                          <div style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            backgroundColor: "rgba(16, 185, 129, 0.15)",
                            color: "#34d399",
                            border: "1px solid rgba(16, 185, 129, 0.35)",
                            padding: "2px 6px",
                            borderRadius: "4px",
                            fontWeight: 600
                          }}>
                            <CheckCircle2 size={11} color="#10b981" />
                            <span>OUTREACH SENT: Stage {latestEmail?.stage || c.dripStage || 1}</span>
                          </div>
                        ) : (
                          <div style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "4px",
                            backgroundColor: "rgba(100, 116, 139, 0.15)",
                            color: "#94a3b8",
                            border: "1px solid rgba(100, 116, 139, 0.3)",
                            padding: "2px 6px",
                            borderRadius: "4px"
                          }}>
                            <Clock size={11} />
                            <span>{c.pipelineStage?.includes("Ready") ? "Outreach Ready" : "Uncontacted"}</span>
                          </div>
                        )}

                        {c.lastContactedAt && (
                          <span style={{ color: "var(--text-muted)", fontFamily: "ui-monospace, monospace" }}>
                            {c.lastContactedAt}
                          </span>
                        )}
                      </div>

                      {c.notes && (
                        <div
                          onClick={() => onSelectCandidate(c, "notes")}
                          style={{
                            fontSize: "10px",
                            backgroundColor: "rgba(76, 5, 25, 0.35)",
                            border: "1px solid rgba(244, 63, 94, 0.35)",
                            color: "#fecdd3",
                            padding: "6px 8px",
                            borderRadius: "6px",
                            cursor: "pointer",
                            maxHeight: "68px",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "pre-line"
                          }}
                          title="Click to view full verbatim reply in Notes tab"
                        >
                          {c.notes.slice(0, 180)}...
                        </div>
                      )}

                      {/* Card Action Strip: One-click Send Email & Stage Mover */}
                      <div style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        paddingTop: "6px",
                        borderTop: "1px solid var(--border-subtle)",
                        marginTop: "2px",
                        gap: "6px"
                      }}>
                        <button
                          id={`kanban-email-btn-${c.id}`}
                          onClick={() => {
                            onSelectCandidate(c, "drip");
                            onOpenEmailOutreach(c);
                          }}
                          className="btn btn-primary"
                          style={{
                            padding: "3px 8px",
                            fontSize: "11px",
                            height: "26px",
                            gap: "4px",
                            flex: 1
                          }}
                          title="Open email outreach cockpit"
                        >
                          <Send size={11} />
                          <span>{hasEmailSent ? "Follow-Up (Drip)" : "Send Pitch"}</span>
                        </button>

                        <select
                          value={c.pipelineStage || "Sourced & Screened"}
                          onChange={(e) => onUpdateStage(c.id, e.target.value)}
                          style={{
                            backgroundColor: "var(--bg-secondary)",
                            color: "#cbd5e1",
                            border: "1px solid var(--border-subtle)",
                            borderRadius: "4px",
                            fontSize: "10px",
                            padding: "2px 6px",
                            height: "26px",
                            cursor: "pointer",
                            outline: "none",
                            maxWidth: "110px"
                          }}
                          title="Move candidate stage"
                        >
                          <option value="Sourced & Screened">1. Screened</option>
                          <option value="Outreach Ready">2. Ready</option>
                          <option value="Contacted / Pitch Sent">3. Contacted</option>
                          <option value="In Diligence / Discussion">4. Diligence</option>
                          <option value="Lateral Offer / Term Sheet">5. Offer</option>
                          <option value="Signed / Joined">6. Signed</option>
                          <option value="Passed / Not Interested">7. Not Interested</option>
                        </select>
                      </div>
                    </div>
                  );
                })}

                {colCandidates.length === 0 && (
                  <div style={{
                    textAlign: "center",
                    padding: "32px 12px",
                    color: "var(--text-muted)",
                    fontSize: "12px",
                    fontFamily: "ui-monospace, monospace"
                  }}>
                    Empty Stage
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
