"use client";

import React, { useState } from "react";
import { 
  X, 
  FileText, 
  Copy, 
  Check, 
  Download, 
  ShieldCheck, 
  Scale, 
  Briefcase,
  Printer
} from "lucide-react";

interface RecruitingCollateralModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function RecruitingCollateralModal({
  isOpen,
  onClose,
}: RecruitingCollateralModalProps) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<"lpq" | "ethics" | "pitch">("lpq");
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const copyToClipboard = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const handleDownloadText = (content: string, filename: string) => {
    const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const lpqTemplateText = `================================================================================
CONFIDENTIAL LATERAL PARTNER QUESTIONNAIRE (LPQ)
================================================================================
FIRM EXECUTIVE COMMITTEE & LATERAL RECRUITING DILIGENCE
STRICTLY PRIVILEGED & CONFIDENTIAL

SECTION 1: CANDIDATE IDENTIFICATION & ADMISSIONS
1.1 Full Legal Name: _____________________________________________
1.2 Current Law Firm / Organization: __________________________________
1.3 Current Office Location: _________________________________________
1.4 Current Title / Status (Equity Partner / Non-Equity / Counsel): ______
1.5 State Bar Admissions & Dates:
    - State: ____________  Bar ID: ____________ Date Admitted: ________
    - State: ____________  Bar ID: ____________ Date Admitted: ________

SECTION 2: HISTORICAL PRACTICE METRICS (3-YEAR AUDIT)
Metric                         Year 1 (2023)    Year 2 (2024)    Year 3 (2025)
Personal Billable Hours:       ___________      ___________      ___________
Standard Billing Rate ($/hr):  ___________      ___________      ___________
Effective Realized Rate ($/hr):___________      ___________      ___________
Total Client Billings ($):     ___________      ___________      ___________
Cash Collected ($):            ___________      ___________      ___________
Overall Collection Realization %: _________     ___________      ___________
Origination Credit ($):        ___________      ___________      ___________

SECTION 3: PORTABLE BOOK OF BUSINESS PROJECTIONS
3.1 Estimated Total Portable Collections (Next 12 Months): $ _______________
3.2 Top 10 Portable Corporate / Institutional Clients:
    Client Name | Ticker / Entity Type | Primary Matter Type | Projected Collections ($)
    1. _________________________________________________________________________
    2. _________________________________________________________________________
    3. _________________________________________________________________________

SECTION 4: CONFLICTS OF INTEREST & ADVERSE PARTIES
4.1 Please list all active corporate clients, parent entities, subsidiaries, and key adverse parties.
4.2 Disclose any pending SEC inquiries, FINRA matters, or material litigation.

SECTION 5: INTEGRATION & TEAM REQUIREMENTS
5.1 Sponsored associates, counsel, or paralegals for lateral transition.

CANDIDATE ATTESTATION & SIGNATURE:
I hereby certify that the factual representations set forth in this Lateral Partner Questionnaire are true and correct to the best of my knowledge.

Signature: _______________________________________ Date: ___________________
================================================================================`;

  const ethicsGuideText = `================================================================================
MEMORANDUM: ETHICAL PROTOCOLS FOR LATERAL PARTNER TRANSITIONS
GOVERNING LAW: ABA MODEL RULES OF PROFESSIONAL CONDUCT (RULES 5.6 & 1.4)
================================================================================
CONFIDENTIAL LEGAL BRIEFING FOR LATERAL PARTNER CANDIDATES

1. THE FUNDAMENTAL DOCTRINE OF LAWYER MOBILITY (ABA MODEL RULE 5.6)
Under ABA Model Rule 5.6(a), a lawyer shall not participate in offering or making:
"a partnership, shareholders, operating, employment, or other similar-type agreement that restricts the right of a lawyer to practice after termination of the relationship..."

CORE TAKEAWAYS FOR CANDIDATES:
• Clients are not the property of the law firm. A client possesses the unqualified, absolute right to choose legal counsel at any time.
• Non-compete clauses, forfeiture-for-competition covenants, and unreasonable notice penalties in law firm partnership agreements have repeatedly been held UNENFORCEABLE as void against public policy.

2. CLIENT NOTIFICATION PROTOCOL (ABA FORMAL OPINION 99-414)
Under ABA Formal Opinion 99-414, when a lawyer leaves a firm to join another:
a. Joint Notice Preferred: Departing partner and firm inform active clients of departure.
b. Unilateral Notice Permitted: If firm refuses cooperation, departing partner may ethically issue prompt, balanced notice.
================================================================================`;

  const pitchDeckText = `================================================================================
LATERAL PARTNER PLATFORM VALUE PROPOSITION
NATIONAL REACH • RATE AUTONOMY • TRANSPARENT FORMULA COMP
================================================================================
EXECUTIVE BRIEFING FOR CORPORATE & SECURITIES PARTNERS

1. RATE AUTONOMY & 88%+ REALIZATION
• Our partners set rates tailored to their client profile ($650 - $950/hr), offering Alternative Fee Arrangements (AFAs), fixed-fee corporate retainers, and public-filer compliance subscriptions.

2. TRANSPARENT FORMULAIC COMPENSATION (NO BLACK BOX)
• 40% to 50% Direct Collections Credit on working lawyer billings.
• 15% to 20% Perpetual Origination Credit on cross-sold work (tax, IP, litigation, labor).
• Monthly transparent distributions with no subjective year-end clawbacks.

3. CONFLICT-FREE NATIONAL EXPANSION
• Agile, conflict-free runway for emerging growth companies, OTC/NASDAQ/NYSE public filers, and entrepreneurial M&A transactions.

4. 90-180 DAY GUARANTEED BRIDGE DRAW
• Guaranteed monthly draw benchmarked to prior earnings for 90 to 180 days while files and retainer agreements transition.
================================================================================`;

  const getActiveContent = () => {
    if (activeTab === "lpq") return { text: lpqTemplateText, file: "LATERAL_PARTNER_QUESTIONNAIRE_LPQ.txt", title: "Lateral Partner Questionnaire (LPQ)" };
    if (activeTab === "ethics") return { text: ethicsGuideText, file: "ABA_MODEL_RULE_5_6_TRANSITION_GUIDE.txt", title: "ABA Model Rule 5.6 Transition Protocol" };
    return { text: pitchDeckText, file: "LATERAL_PARTNER_VALUE_PROPOSITION_PITCH.txt", title: "Platform Value Proposition & Economics" };
  };

  const current = getActiveContent();

  return (
    <div 
      className="modal-overlay" 
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.85)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 100,
        padding: "16px",
        boxSizing: "border-box"
      }}
    >
      <div 
        className="modal-content"
        style={{
          backgroundColor: "var(--bg-secondary)",
          border: "1px solid var(--border-subtle)",
          borderRadius: "10px",
          width: "100%",
          maxWidth: "960px",
          maxHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          boxShadow: "var(--shadow-lg)",
          boxSizing: "border-box",
          overflow: "hidden"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div style={{
          backgroundColor: "#0b1120",
          borderBottom: "1px solid var(--border-subtle)",
          padding: "16px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          boxSizing: "border-box",
          width: "100%"
        }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", minWidth: 0 }}>
            <span className="brand-badge" style={{ whiteSpace: "nowrap" }}>DILIGENCE VAULT</span>
            <span style={{ fontSize: "15px", fontWeight: 700, color: "#f8fafc", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>
              Recruitment Collateral & Due Diligence Repository
            </span>
          </div>
          <button
            id="close-collateral-modal-btn"
            onClick={onClose}
            className="icon-btn"
            style={{ minWidth: "44px", minHeight: "44px", borderRadius: "10px", flexShrink: 0, marginLeft: "12px" }}
            title="Close Vault"
          >
            <X size={16} />
          </button>
        </div>

        {/* Tab Switcher & Action Toolbar */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid var(--border-subtle)",
          backgroundColor: "var(--bg-card)",
          padding: "8px 20px",
          flexWrap: "wrap",
          gap: "8px",
          boxSizing: "border-box",
          width: "100%"
        }}>
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {[
              { id: "lpq", label: "LPQ Template", icon: FileText },
              { id: "ethics", label: "ABA Rule 5.6 Guide", icon: Scale },
              { id: "pitch", label: "Platform Pitch Deck", icon: Briefcase },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`collateral-tab-${tab.id}-btn`}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`btn ${isActive ? "btn-primary" : "btn-secondary"}`}
                  style={{ fontSize: "11px", padding: "5px 12px", height: "30px" }}
                >
                  <Icon size={13} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
            <button
              id="copy-collateral-doc-btn"
              onClick={() => copyToClipboard(current.text, activeTab)}
              className="btn btn-secondary"
              style={{ fontSize: "11px", padding: "5px 12px", height: "30px" }}
            >
              {copiedKey === activeTab ? <Check size={13} color="#10b981" /> : <Copy size={13} />}
              <span>{copiedKey === activeTab ? "Copied" : "Copy Document"}</span>
            </button>

            <button
              id="download-collateral-doc-btn"
              onClick={() => handleDownloadText(current.text, current.file)}
              className="btn btn-primary"
              style={{ fontSize: "11px", padding: "5px 14px", height: "30px" }}
            >
              <Download size={13} />
              <span>Download .TXT</span>
            </button>
          </div>
        </div>

        {/* Scrollable Document Content Area */}
        <div style={{
          padding: "20px",
          overflowY: "auto",
          overflowX: "hidden",
          flex: 1,
          boxSizing: "border-box",
          display: "flex",
          flexDirection: "column",
          gap: "12px",
          width: "100%"
        }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12px", color: "var(--text-muted)" }}>
            <span style={{ fontWeight: 600, color: "#f8fafc" }}>{current.title}</span>
            <span style={{ fontFamily: "ui-monospace, monospace" }}>File: {current.file}</span>
          </div>

          <pre style={{
            backgroundColor: "var(--bg-primary)",
            border: "1px solid var(--border-subtle)",
            borderRadius: "6px",
            padding: "16px",
            fontSize: "12px",
            fontFamily: "ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace",
            color: "#cbd5e1",
            lineHeight: 1.6,
            maxHeight: "52vh",
            overflowY: "auto",
            overflowX: "auto",
            whiteSpace: "pre-wrap",
            wordBreak: "break-word",
            boxSizing: "border-box",
            width: "100%",
            margin: 0
          }}>
            {current.text}
          </pre>
        </div>

        {/* Modal Footer */}
        <div style={{
          backgroundColor: "#0b1120",
          borderTop: "1px solid var(--border-subtle)",
          padding: "12px 20px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontSize: "11px",
          color: "var(--text-muted)",
          boxSizing: "border-box",
          width: "100%"
        }}>
          <span>ABA Model Rule 5.6 Privileged Diligence Protocol</span>
          <button
            id="collateral-modal-footer-close-btn"
            onClick={onClose}
            className="btn btn-secondary"
            style={{ fontSize: "12.5px", minHeight: "44px", padding: "0 18px" }}
          >
            Close Vault
          </button>
        </div>
      </div>
    </div>
  );
}
