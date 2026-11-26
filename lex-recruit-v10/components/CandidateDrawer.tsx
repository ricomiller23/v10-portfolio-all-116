"use client";

import React, { useState, useEffect } from "react";
import { 
  X, 
  Mail, 
  Phone, 
  Copy, 
  Check, 
  ExternalLink, 
  Building2, 
  Briefcase, 
  MapPin, 
  TrendingUp, 
  DollarSign, 
  FileText, 
  Send, 
  MessageSquare, 
  ShieldCheck, 
  CheckCircle2, 
  Clock, 
  AlertTriangle,
  ChevronRight,
  Calculator,
  UserCheck
} from "lucide-react";
import { Candidate } from "./LateralRadarTable";

interface CandidateDrawerProps {
  candidate: Candidate | null;
  initialTab?: "clients" | "drip" | "scripts" | "comp" | "notes";
  onClose: () => void;
  onUpdateCandidate: (updated: Partial<Candidate>) => void;
}

export default function CandidateDrawer({
  candidate,
  initialTab = "clients",
  onClose,
  onUpdateCandidate,
}: CandidateDrawerProps) {
  if (!candidate) return null;

  const [activeTab, setActiveTab] = useState<"clients" | "drip" | "scripts" | "comp" | "notes">(initialTab);
  const [isDispatching, setIsDispatching] = useState(false);
  const [dispatchSuccessMessage, setDispatchSuccessMessage] = useState<string | null>(null);
  const [selectedDripStage, setSelectedDripStage] = useState<number>(candidate.dripStage || 1);
  const [notesText, setNotesText] = useState(candidate.notes || "");
  const [pipelineStage, setPipelineStage] = useState(candidate.pipelineStage || "Sourced & Screened");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [collectionsAmount, setCollectionsAmount] = useState<number>(
    candidate.portableRevenueEstimate || 2500000
  );

  useEffect(() => {
    if (candidate) {
      setNotesText(candidate.notes || "");
      setPipelineStage(candidate.pipelineStage || "Sourced & Screened");
      setSelectedDripStage(candidate.dripStage || 1);
      setCollectionsAmount(candidate.portableRevenueEstimate || 2500000);
      if (initialTab) setActiveTab(initialTab);
    }
  }, [candidate, initialTab]);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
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

  const handleSaveNotesAndStage = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/candidates", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: candidate.id,
          pipelineStage,
          notes: notesText,
          dripStage: selectedDripStage,
          lastContactedAt: new Date().toISOString().split("T")[0]
        })
      });
      if (res.ok) {
        onUpdateCandidate({
          pipelineStage,
          notes: notesText,
          dripStage: selectedDripStage,
          lastContactedAt: new Date().toISOString().split("T")[0]
        });
        setSaveSuccess(true);
        setTimeout(() => setSaveSuccess(false), 2000);
      }
    } catch (err) {
      console.error("Failed to save changes:", err);
    } finally {
      setIsSaving(false);
    }
  };

  
  const handleDispatchNative = async () => {
    setIsDispatching(true);
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateId: candidate.id,
          contactEmail: candidate.email,
          contactName: candidate.name,
          stage: selectedDripStage,
          subject: currentDrip.subject,
          bodyText: currentDrip.preview || currentDrip.body,
          channel: "Direct Email (Native Server)"
        })
      });
      const data = await res.json();
      if (data.success) {
        setDispatchSuccessMessage(`✓ Email Stage ${selectedDripStage} successfully dispatched & logged in CRM.`);
        setTimeout(() => setDispatchSuccessMessage(null), 4000);
        onUpdateCandidate({
          pipelineStage: "Contacted / Pitch Sent",
          dripStage: selectedDripStage,
          lastContactedAt: new Date().toISOString().split("T")[0],
          emailOutreachHistory: data.candidate.emailOutreachHistory
        });
      }
    } catch (err) {
      console.error("Dispatch error:", err);
    } finally {
      setIsDispatching(false);
    }
  };

  const handleOpenAppleMail = async () => {
    const url = `mailto:${encodeURIComponent(candidate.email)}?subject=${encodeURIComponent(currentDrip.subject)}&body=${encodeURIComponent(currentDrip.preview || currentDrip.body || "")}`;
    window.location.href = url;
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateId: candidate.id,
          contactEmail: candidate.email,
          contactName: candidate.name,
          stage: selectedDripStage,
          subject: currentDrip.subject,
          bodyText: currentDrip.preview || currentDrip.body,
          channel: "Apple Mail Client"
        })
      });
      const data = await res.json();
      if (data.success) {
        setDispatchSuccessMessage(`✓ Opened in Apple Mail & logged to CRM.`);
        setTimeout(() => setDispatchSuccessMessage(null), 4000);
        onUpdateCandidate({
          pipelineStage: "Contacted / Pitch Sent",
          dripStage: selectedDripStage,
          lastContactedAt: new Date().toISOString().split("T")[0],
          emailOutreachHistory: data.candidate.emailOutreachHistory
        });
      }
    } catch (err) {
      console.error("Apple Mail log error:", err);
    }
  };

  const handleOpenGmail = async () => {
    const url = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(candidate.email)}&su=${encodeURIComponent(currentDrip.subject)}&body=${encodeURIComponent(currentDrip.preview || currentDrip.body || "")}`;
    window.open(url, "_blank");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          candidateId: candidate.id,
          contactEmail: candidate.email,
          contactName: candidate.name,
          stage: selectedDripStage,
          subject: currentDrip.subject,
          bodyText: currentDrip.preview || currentDrip.body,
          channel: "Gmail Web Client"
        })
      });
      const data = await res.json();
      if (data.success) {
        setDispatchSuccessMessage(`✓ Opened in Gmail & logged to CRM.`);
        setTimeout(() => setDispatchSuccessMessage(null), 4000);
        onUpdateCandidate({
          pipelineStage: "Contacted / Pitch Sent",
          dripStage: selectedDripStage,
          lastContactedAt: new Date().toISOString().split("T")[0],
          emailOutreachHistory: data.candidate.emailOutreachHistory
        });
      }
    } catch (err) {
      console.error("Gmail log error:", err);
    }
  };

  const currentDrip = candidate.dripCampaign?.[selectedDripStage - 1] || {
    subject: `Confidential Strategic Inquiry: ${candidate.name}`,
    preview: `Dear ${candidate.name},\n\nI am reaching out regarding a strategic partner opportunity with our national corporate and securities team.\n\nBest regards,\nEric Miller\nricomiller@icloud.com • (480) 287-2227`
  };

  const traditionalTakeHome = Math.round(collectionsAmount * 0.28);
  const platformTakeHome = Math.round(collectionsAmount * 0.45);
  const netAdvantage = platformTakeHome - traditionalTakeHome;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="modal-content" 
        style={{ maxWidth: "920px", width: "95%", height: "90vh", padding: 0 }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div style={{
          background: "linear-gradient(180deg, rgba(13, 20, 32, 0.98) 0%, rgba(13, 20, 32, 0.85) 100%)",
          borderBottom: "1px solid var(--border-gold-subtle)",
          padding: "20px 24px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start"
        }}>
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
              <span className="brand-badge">PARTNER DOSSIER</span>
              <h2 style={{ fontSize: "18px", fontWeight: 700, color: "#f8fafc" }}>{candidate.name}</h2>
              <span className={`badge ${candidate.bookTier?.includes("Tier 1") ? "badge-bad" : "badge-good"}`}>
                {candidate.bookSize || "$2.5M"} Book
              </span>
            </div>

            <div style={{ fontSize: "12px", color: "var(--text-secondary)", marginTop: "4px", display: "flex", alignItems: "center", gap: "8px" }}>
              <span>{candidate.title}</span>
              <span>•</span>
              <span style={{ color: "#f1f5f9" }}>{candidate.firm}</span>
              <span>•</span>
              <span>{candidate.city}</span>
              <span>•</span>
              <span className="badge" style={{ backgroundColor: "rgba(56, 189, 248, 0.14)", color: "#38bdf8", border: "1px solid rgba(56, 189, 248, 0.35)", fontFamily: "ui-monospace, monospace" }}>{candidate.timeZoneLabel || candidate.timeZone || "ET"}</span>
              <span>•</span>
              <span className="badge" style={{ backgroundColor: "var(--bg-tertiary)", color: "#cbd5e1" }}>
                {candidate.firmTier}
              </span>
            </div>

            {/* Direct Contact Bar */}
            <div style={{ display: "flex", gap: "10px", marginTop: "10px", flexWrap: "wrap" }}>
              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "4px",
                padding: "3px 8px",
                fontSize: "11px",
                fontFamily: "ui-monospace, monospace",
                color: "#38bdf8"
              }}>
                <Mail size={12} />
                <a href={`mailto:${candidate.email}?subject=${encodeURIComponent(currentDrip.subject)}`} style={{ color: "inherit" }}>
                  {candidate.email}
                </a>
                <button 
                  onClick={() => copyToClipboard(candidate.email, "hdr-email")}
                  style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
                  title="Copy email"
                >
                  {copiedKey === "hdr-email" ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                </button>
              </div>

              <div style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "4px",
                padding: "3px 8px",
                fontSize: "11px",
                fontFamily: "ui-monospace, monospace",
                color: "#f8fafc"
              }}>
                <Phone size={12} color="#34d399" />
                <a href={`tel:${candidate.phone}`} style={{ color: "inherit" }}>{candidate.phone}</a>
                <button 
                  onClick={() => copyToClipboard(candidate.phone, "hdr-phone")}
                  style={{ background: "transparent", border: "none", color: "var(--text-muted)", cursor: "pointer" }}
                  title="Copy phone"
                >
                  {copiedKey === "hdr-phone" ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                </button>
              </div>
            </div>
          </div>

          <button 
            id="close-drawer-btn"
            onClick={onClose}
            className="icon-btn"
            style={{ minWidth: "44px", minHeight: "44px", borderRadius: "50%" }}
            aria-label="Close dossier"
          >
            <X size={18} />
          </button>
        </div>

        {/* Tab Navigation */}
        <div style={{
          display: "flex",
          borderBottom: "1px solid var(--border-subtle)",
          backgroundColor: "var(--bg-card)",
          padding: "0 24px",
          gap: "8px",
          overflowX: "auto"
        }}>
          {[
            { id: "clients", label: `Public Clients & Portability (${candidate.representedClients?.length || 0})`, icon: Building2 },
            { id: "drip", label: "5-Stage Drip Campaign", icon: Send },
            { id: "scripts", label: "Cold Call & Scripts", icon: MessageSquare },
            { id: "comp", label: "Comp Formula Matrix", icon: Calculator },
            { id: "notes", label: "Pipeline & Notes", icon: FileText },
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`drawer-tab-${tab.id}-btn`}
                onClick={() => setActiveTab(tab.id as any)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "12px 16px",
                  minHeight: "44px",
                  fontSize: "12.5px",
                  fontWeight: 700,
                  color: isActive ? "var(--gold-bright)" : "var(--text-secondary)",
                  borderBottom: isActive ? "2px solid var(--gold-bright)" : "2px solid transparent",
                  background: isActive ? "rgba(212, 164, 65, 0.08)" : "transparent",
                  borderTop: "none",
                  borderLeft: "none",
                  borderRight: "none",
                  cursor: "pointer",
                  transition: "all 0.16s ease"
                }}
              >
                <Icon size={14} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div style={{ flex: 1, overflowY: "auto", padding: "24px", display: "flex", flexDirection: "column", gap: "20px" }}>
          
          {/* TAB 1: CLIENTS & PORTABILITY */}
          {activeTab === "clients" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{
                backgroundColor: "rgba(56, 189, 248, 0.08)",
                border: "1px solid rgba(56, 189, 248, 0.25)",
                borderRadius: "8px",
                padding: "14px 18px"
              }}>
                <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "#38bdf8", marginBottom: "6px", display: "flex", alignItems: "center", gap: "6px" }}>
                  <ShieldCheck size={14} />
                  <span>Strategic Practice Area & Portability Thesis</span>
                </div>
                <p style={{ fontSize: "13px", color: "#e2e8f0", lineHeight: 1.6 }}>
                  Primary Practice: <strong>{candidate.primaryPractice}</strong>. Portable origination estimated at <strong>{candidate.bookSize || "$2.5M"}</strong>. Highly portable client book across public filings, S-1 registrations, and SEC reporting. Non-lockstep formula payout (+45% to +60%) yields substantial immediate net comp uplift.
                </p>
              </div>

              <div>
                <h3 style={{ fontSize: "14px", fontWeight: 700, color: "#f8fafc", marginBottom: "10px" }}>
                  Monitored Corporate Issuers & Public Company Representations ({candidate.representedClients?.length || 0})
                </h3>
                <table className="data-table">
                  <thead>
                    <tr>
                      <th>Ticker / Public Issuer</th>
                      <th>Market / Exchange</th>
                      <th>Current Stock Price</th>
                      <th>SEC Filing Form</th>
                      <th style={{ textAlign: "right" }}>SEC EDGAR</th>
                    </tr>
                  </thead>
                  <tbody>
                    {candidate.representedClients?.map((cl, i) => (
                      <tr key={i}>
                        <td>
                          <span className="index-code" style={{ marginRight: "6px" }}>${cl.ticker}</span>
                          <span style={{ color: "#f1f5f9", fontWeight: 600 }}>{cl.name}</span>
                        </td>
                        <td>
                          <span className={`market-badge ${getMarketBadgeClass(cl.market)}`}>
                            {cl.market || "OTC"}
                          </span>
                        </td>
                        <td>
                          <span className="stock-price-tag" style={{ fontSize: "13px" }}>
                            {cl.stockPriceDisplay || (cl.stockPrice ? `$${cl.stockPrice.toFixed(2)}` : "$1.00")}
                          </span>
                        </td>
                        <td style={{ fontFamily: "ui-monospace, monospace", color: "#cbd5e1", fontSize: "11px" }}>
                          {cl.filingForm || "Form 10-K"}
                        </td>
                        <td style={{ textAlign: "right" }}>
                          <a
                            href={cl.secUrl || `https://www.sec.gov/edgar/browse/?CIK=${cl.cik || cl.ticker}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn btn-secondary"
                            style={{ padding: "3px 8px", fontSize: "11px", height: "26px", display: "inline-flex", gap: "4px" }}
                          >
                            <span>Receipt</span>
                            <ExternalLink size={11} />
                          </a>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 2: 5-STAGE DRIP CAMPAIGN */}
          {activeTab === "drip" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {[1, 2, 3, 4, 5].map((st) => (
                  <button
                    key={st}
                    id={`drip-stage-pill-${st}`}
                    onClick={() => setSelectedDripStage(st)}
                    className={`btn ${selectedDripStage === st ? "btn-primary" : "btn-secondary"}`}
                    style={{ fontSize: "11px", padding: "5px 10px" }}
                  >
                    Stage {st} {st === 1 ? "(Day 1)" : st === 2 ? "(Day 4)" : st === 3 ? "(Day 8)" : st === 4 ? "(Day 14)" : "(Day 21)"}
                  </button>
                ))}
              </div>

              <div style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "8px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontSize: "13px", fontWeight: 700, color: "#f8fafc" }}>
                    Subject: {currentDrip.subject}
                  </div>
                  <button
                    onClick={() => copyToClipboard(currentDrip.preview || currentDrip.body || "", `drip-${selectedDripStage}`)}
                    className="btn btn-secondary"
                    style={{ fontSize: "11px", padding: "4px 8px" }}
                  >
                    {copiedKey === `drip-${selectedDripStage}` ? <Check size={12} color="#10b981" /> : <Copy size={12} />}
                    <span>Copy Email Body</span>
                  </button>
                </div>

                <div style={{
                  backgroundColor: "var(--bg-primary)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "6px",
                  padding: "14px",
                  fontSize: "12px",
                  color: "#cbd5e1",
                  lineHeight: 1.6,
                  whiteSpace: "pre-wrap",
                  fontFamily: "var(--font-sans)"
                }}>
                  {currentDrip.preview || currentDrip.body}
                </div>

                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px" }}>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                    Recipient: <strong style={{ color: "#f8fafc" }}>{candidate.email}</strong> • Lead: Eric Miller (ricomiller@icloud.com)
                  </div>
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                    <button
                      id="drawer-dispatch-native-btn"
                      onClick={handleDispatchNative}
                      disabled={isDispatching}
                      className="btn btn-primary"
                      style={{ fontSize: "12px", padding: "6px 14px", height: "32px" }}
                    >
                      <Send size={13} />
                      <span>{isDispatching ? "Dispatching..." : "Dispatch Email (Native Server)"}</span>
                    </button>
                    <button
                      id="drawer-open-applemail-btn"
                      onClick={handleOpenAppleMail}
                      className="btn btn-secondary"
                      style={{ fontSize: "12px", padding: "6px 12px", height: "32px" }}
                      title="Open draft in native Apple Mail"
                    >
                      <Mail size={13} color="#38bdf8" />
                      <span>Apple Mail</span>
                    </button>
                    <button
                      id="drawer-open-gmail-btn"
                      onClick={handleOpenGmail}
                      className="btn btn-secondary"
                      style={{ fontSize: "12px", padding: "6px 12px", height: "32px" }}
                      title="Open draft in Google Webmail"
                    >
                      <ExternalLink size={13} color="#fbbf24" />
                      <span>Gmail</span>
                    </button>
                  </div>
                </div>

                {dispatchSuccessMessage && (
                  <div style={{
                    backgroundColor: "rgba(16, 185, 129, 0.15)",
                    border: "1px solid rgba(16, 185, 129, 0.35)",
                    color: "#34d399",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    fontSize: "12px",
                    display: "flex",
                    alignItems: "center",
                    gap: "6px",
                    fontWeight: 600
                  }}>
                    <CheckCircle2 size={14} color="#10b981" />
                    <span>{dispatchSuccessMessage}</span>
                  </div>
                )}
              </div>

              {/* Immutable Outreach Log & Timeline */}
              <div style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "8px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px"
              }}>
                <div style={{ fontSize: "12px", fontWeight: 700, color: "#f8fafc", display: "flex", alignItems: "center", gap: "6px" }}>
                  <Clock size={13} color="#38bdf8" />
                  <span>Immutable Email Outreach History ({candidate.emailOutreachHistory?.length || 0})</span>
                </div>
                {candidate.emailOutreachHistory && candidate.emailOutreachHistory.length > 0 ? (
                  <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                    {candidate.emailOutreachHistory.map((item: any, idx: number) => (
                      <div key={idx} style={{ backgroundColor: "var(--bg-secondary)", border: "1px solid var(--border-subtle)", borderRadius: "6px", padding: "10px 12px", fontSize: "12px" }}>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                          <span style={{ fontWeight: 600, color: "#34d399", display: "flex", alignItems: "center", gap: "4px" }}>
                            <CheckCircle2 size={12} color="#10b981" />
                            Stage {item.stage}: {item.channel || "Direct Email"}
                          </span>
                          <span style={{ color: "var(--text-muted)", fontSize: "11px", fontFamily: "ui-monospace, monospace" }}>
                            {item.timestamp ? new Date(item.timestamp).toLocaleString() : candidate.lastContactedAt}
                          </span>
                        </div>
                        <div style={{ color: "#cbd5e1", fontSize: "11px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
                          Subject: {item.subject}
                        </div>
                        <div style={{ color: "var(--text-muted)", fontSize: "10px", marginTop: "4px" }}>
                          Recipient: {item.recipient} • Operator: {item.operator}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div style={{ fontSize: "12px", color: "var(--text-muted)", padding: "8px 0" }}>
                    No outreach emails dispatched yet. Click "Dispatch Email (Native Server)" above to initiate Stage 1 contact and record delivery in the CRM.
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 3: SCRIPTS */}
          {activeTab === "scripts" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "8px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#38bdf8" }}>
                  Direct Cold Call Script (Desk-to-Desk)
                </div>
                <div style={{
                  backgroundColor: "var(--bg-primary)",
                  border: "1px solid var(--border-subtle)",
                  borderRadius: "6px",
                  padding: "14px",
                  fontSize: "13px",
                  color: "#e2e8f0",
                  lineHeight: 1.6,
                  whiteSpace: "pre-wrap"
                }}>
                  {candidate.callScript?.coldCallScript || `Hello ${candidate.name}, my name is Eric Miller calling confidentially. I am reaching out to select senior capital markets partners regarding a targeted lateral expansion with our national corporate practice. We offer a transparent 50%+ formula origination model, dedicated public company associates, and active institutional capital deal flow. Are you open to a brief 10-minute confidential discussion this Thursday?`}
                </div>
              </div>

              <div style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "8px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "12px"
              }}>
                <div style={{ fontSize: "13px", fontWeight: 700, color: "#fbbf24" }}>
                  Objection Handlers
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  <div style={{ backgroundColor: "var(--bg-primary)", padding: "12px", borderRadius: "6px", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase" }}>Objection: "I am happy where I am / Not looking to move"</div>
                    <div style={{ fontSize: "12px", color: "#e2e8f0", marginTop: "4px" }}>
                      {candidate.callScript?.objectionHandlers?.notMoving || "Understood—most high-performing partners aren't actively searching until they see the net distribution delta. Under our formula model, an attorney originating a book of your scale retains substantially higher realizations than traditional lockstep firms. May I send our confidential 2-page lateral term sheet?"}
                    </div>
                  </div>
                  <div style={{ backgroundColor: "var(--bg-primary)", padding: "12px", borderRadius: "6px", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ fontSize: "11px", fontWeight: 700, color: "#94a3b8", textTransform: "uppercase" }}>Objection: "Client Portability & Restrictive Covenants"</div>
                    <div style={{ fontSize: "12px", color: "#e2e8f0", marginTop: "4px" }}>
                      {candidate.callScript?.objectionHandlers?.clientPortability || "Our partnership agreement strictly adheres to ABA Model Rule 5.6, ensuring prompt transition onboarding, clean conflicts clearance within 48 hours, and dedicated onboarding staff for SEC EDGAR filer codes and corporate minute books."}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: COMP CALCULATOR */}
          {activeTab === "comp" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{
                backgroundColor: "var(--bg-card)",
                border: "1px solid var(--border-subtle)",
                borderRadius: "8px",
                padding: "18px",
                display: "flex",
                flexDirection: "column",
                gap: "14px"
              }}>
                <div style={{ fontSize: "14px", fontWeight: 700, color: "#f8fafc" }}>
                  Lateral Compensation Realization Model
                </div>
                <div>
                  <label style={{ fontSize: "12px", color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
                    Annual Originating Collections: <strong>${(collectionsAmount / 1000000).toFixed(2)}M</strong>
                  </label>
                  <input
                    type="range"
                    min={1000000}
                    max={15000000}
                    step={250000}
                    value={collectionsAmount}
                    onChange={(e) => setCollectionsAmount(Number(e.target.value))}
                    style={{ width: "100%", accentColor: "#38bdf8" }}
                  />
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "12px", marginTop: "8px" }}>
                  <div style={{ backgroundColor: "var(--bg-primary)", padding: "14px", borderRadius: "6px", border: "1px solid var(--border-subtle)" }}>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", textTransform: "uppercase" }}>Traditional Lockstep (28%)</div>
                    <div style={{ fontSize: "18px", fontWeight: 700, color: "#94a3b8", fontFamily: "ui-monospace, monospace" }}>
                      ${(traditionalTakeHome / 1000).toLocaleString()}k
                    </div>
                  </div>
                  <div style={{ backgroundColor: "var(--bg-primary)", padding: "14px", borderRadius: "6px", border: "1px solid rgba(56, 189, 248, 0.4)" }}>
                    <div style={{ fontSize: "11px", color: "#38bdf8", textTransform: "uppercase" }}>Platform Formula (45%)</div>
                    <div style={{ fontSize: "18px", fontWeight: 700, color: "#38bdf8", fontFamily: "ui-monospace, monospace" }}>
                      ${(platformTakeHome / 1000).toLocaleString()}k
                    </div>
                  </div>
                  <div style={{ backgroundColor: "rgba(16, 185, 129, 0.1)", padding: "14px", borderRadius: "6px", border: "1px solid rgba(16, 185, 129, 0.3)" }}>
                    <div style={{ fontSize: "11px", color: "#34d399", textTransform: "uppercase" }}>Net Annual Delta</div>
                    <div style={{ fontSize: "18px", fontWeight: 700, color: "#34d399", fontFamily: "ui-monospace, monospace" }}>
                      +${(netAdvantage / 1000).toLocaleString()}k
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {candidate.notes && candidate.notes.includes("NOT INTERESTED") && (
            <div style={{
              marginBottom: "16px",
              padding: "14px 16px",
              borderRadius: "8px",
              backgroundColor: "rgba(76, 5, 25, 0.35)",
              border: "1px solid rgba(244, 63, 94, 0.45)",
              color: "#ffe4e6"
            }}>
              <div style={{ fontSize: "11px", fontWeight: 700, textTransform: "uppercase", color: "#fb7185", marginBottom: "6px" }}>
                STATUS: NOT INTERESTED — VERBATIM REPLY RECEIVED (DO NOT CONTACT)
              </div>
              <pre style={{
                margin: 0,
                fontSize: "11.5px",
                fontFamily: "ui-monospace, monospace",
                whiteSpace: "pre-wrap",
                lineHeight: 1.5,
                color: "#f8fafc"
              }}>
                {candidate.notes}
              </pre>
            </div>
          )}

          {/* TAB 5: PIPELINE & NOTES */}
          {activeTab === "notes" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
                  Recruitment Pipeline Stage
                </label>
                <select
                  value={pipelineStage}
                  onChange={(e) => setPipelineStage(e.target.value)}
                  style={{
                    width: "100%",
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    color: "#f8fafc",
                    padding: "8px 12px",
                    borderRadius: "6px",
                    fontSize: "13px"
                  }}
                >
                  <option value="Sourced & Screened">Sourced & Screened</option>
                  <option value="Initial Outreach">Initial Outreach</option>
                  <option value="Meeting Scheduled">Meeting Scheduled</option>
                  <option value="LPQ Review">LPQ Review</option>
                  <option value="Partner Offer">Partner Offer</option>
                  <option value="Won / Joined">Won / Joined</option>
                  <option value="Passed">Passed</option>
                  <option value="Passed / Not Interested">Passed / Not Interested</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: "12px", fontWeight: 600, color: "var(--text-secondary)", display: "block", marginBottom: "6px" }}>
                  Partner Intelligence & Interaction Notes
                </label>
                <textarea
                  value={notesText}
                  onChange={(e) => setNotesText(e.target.value)}
                  placeholder="Record call notes, compensation requirements, portable staff desires, client conflict checks..."
                  rows={6}
                  style={{
                    width: "100%",
                    backgroundColor: "var(--bg-card)",
                    border: "1px solid var(--border-subtle)",
                    color: "#f8fafc",
                    padding: "12px",
                    borderRadius: "6px",
                    fontSize: "13px",
                    fontFamily: "inherit",
                    resize: "vertical"
                  }}
                />
              </div>

              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                {saveSuccess && (
                  <span style={{ fontSize: "12px", color: "#10b981", display: "inline-flex", alignItems: "center", gap: "4px" }}>
                    <CheckCircle2 size={14} />
                    Saved Successfully
                  </span>
                )}
                <button
                  onClick={handleSaveNotesAndStage}
                  disabled={isSaving}
                  className="btn btn-primary"
                  style={{ height: "36px", padding: "0 18px", fontSize: "13px" }}
                >
                  {isSaving ? "Saving..." : "Save Pipeline Record"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
