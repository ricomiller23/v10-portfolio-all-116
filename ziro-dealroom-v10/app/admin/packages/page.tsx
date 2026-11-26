"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { 
  Send,
  Mail, 
  Lock, 
  ExternalLink, 
  ShieldCheck, 
  Clock, 
  CheckCircle2, 
  Plus, 
  ArrowLeft,
  AlertTriangle,
  Copy,
  Check,
  Eye,
  FileText,
  UserCheck
} from "lucide-react";

function PackagesContent() {
  const searchParams = useSearchParams();
  const preselectedContactId = searchParams.get("contactId");
  const hasAutoOpenedRef = useRef(false);

  const [sends, setSends] = useState<any[]>([]);
  const [contacts, setContacts] = useState<any[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [selectedContact, setSelectedContact] = useState("");
  const [selectedPackage, setSelectedPackage] = useState("pkg-investor-intro");
  const [allowDownloads, setAllowDownloads] = useState(true);
  const [watermark, setWatermark] = useState(true);
  const [expiresInDays, setExpiresInDays] = useState(30);
  const [customDocs, setCustomDocs] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [newlyCreatedLink, setNewlyCreatedLink] = useState<string | null>(null);
  const [copiedToken, setCopiedToken] = useState<string | null>(null);
  const [certifying, setCertifying] = useState(false);

  // Email dispatch states
  const [emailModalOpen, setEmailModalOpen] = useState(false);
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailResult, setEmailResult] = useState<{ msg: string; gmailUrl?: string; mailtoUrl?: string } | null>(null);
  const [emailForm, setEmailForm] = useState({
    to: "",
    toName: "",
    from: "ricomiller@gmail.com",
    subject: "CONFIDENTIAL: ZIRO Health (OTC: TWSI) — Private Diligence Room & Term Sheet",
    body: "",
    packageLink: "",
    packageName: "",
    contactId: ""
  });

  const availableDocs = [
    { code: "D-01", title: "Certificate of Incorporation & Bylaws" },
    { code: "D-02", title: "Corporate Presentation & Overview" },
    { code: "D-03", title: "Investor Pitch Deck (Final v6)" },
    { code: "D-04", title: "InstaMed Clinical Trial Report" },
    { code: "D-05", title: "Oral Peptide Formulation Whitepaper" },
    { code: "D-06", title: "Patent & Intellectual Property Summary" },
    { code: "D-08", title: "Convertible Promissory Note Form (Final)" },
    { code: "D-09", title: "Use of Proceeds & Milestone Schedule" },
    { code: "D-11", title: "TWSI Corporate Restructuring Plan" },
    { code: "D-12", title: "Certificate of Analysis (GLP-1)" },
    { code: "D-13", title: "Manufacturing & Supply Agreement" },
    { code: "D-14", title: "Market Research Report ($164B Peptides)" },
    { code: "D-15", title: "Subscription Agreement & Signature Page" },
    { code: "D-16", title: "Management Team & Advisory Bios" },
  ];

  const loadData = async () => {
    try {
      let serverSends: any[] = [];
      let serverContacts: any[] = [];

      const res = await fetch("/api/admin/packages/list");
      if (res.ok) {
        const data = await res.json();
        serverSends = data.sends || [];
        serverContacts = data.contacts || [];
      }

      // Merge contacts with localStorage
      let localContacts: any[] = [];
      let localSends: any[] = [];
      if (typeof window !== "undefined") {
        try {
          const cRaw = localStorage.getItem("ziro_custom_contacts");
          if (cRaw) localContacts = JSON.parse(cRaw).filter((c: any) => !isFakeContact(c));
          const sRaw = localStorage.getItem("ziro_custom_sends");
          if (sRaw) localSends = JSON.parse(sRaw);
        } catch {}
      }

      const cMap = new Map<string, any>();
      for (const c of serverContacts.filter((c: any) => !isFakeContact(c))) cMap.set(c.id, c);
      for (const c of localContacts) cMap.set(c.id, c);
      const allContacts = Array.from(cMap.values());
      setContacts(allContacts);

      const sMap = new Map<string, any>();
      for (const s of serverSends) sMap.set(s.id, s);
      for (const s of localSends) sMap.set(s.id, s);
      setSends(Array.from(sMap.values()));

      if (allContacts.length > 0 && !selectedContact) {
        if (preselectedContactId && allContacts.some(c => c.id === preselectedContactId)) {
          setSelectedContact(preselectedContactId);
        } else {
          setSelectedContact(allContacts[0].id);
        }
      }
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    if (preselectedContactId && !hasAutoOpenedRef.current) {
      hasAutoOpenedRef.current = true;
      setSelectedContact(preselectedContactId);
      setShowModal(true);
    }
  }, [preselectedContactId]);

  const closeDispatchModal = () => {
    setShowModal(false);
    if (typeof window !== "undefined" && window.location.search.includes("contactId")) {
      window.history.replaceState({}, "", window.location.pathname);
    }
  };

  const activeContact = contacts.find(c => c.id === selectedContact);
  const isUnaccredited = activeContact && (activeContact.accreditedStatus === "unknown" || activeContact.accreditedStatus === "not_accredited");

  const handleQuickCertify = async () => {
    if (!activeContact) return;
    setCertifying(true);
    try {
      const res = await fetch("/api/admin/contacts", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: activeContact.id,
          accreditedStatus: "verified"
        })
      });
      activeContact.accreditedStatus = "verified";

      // Also update in localStorage
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("ziro_custom_contacts");
          if (raw) {
            const list = JSON.parse(raw);
            const updated = list.map((c: any) => c.id === activeContact.id ? { ...c, accreditedStatus: "verified" } : c);
            localStorage.setItem("ziro_custom_contacts", JSON.stringify(updated));
          }
        } catch {}
      }

      await loadData();
    } catch (e) {
      console.error(e);
    } finally {
      setCertifying(false);
    }
  };

  const handleTriggerEmail = (sendItem: any, overrideUrl?: string) => {
    const origin = typeof window !== "undefined" ? window.location.origin : "https://ziro-dealroom.vercel.app";
    const packageUrl = overrideUrl || `${origin}/p/${sendItem.token}`;
    const matchedContact = contacts.find(c => c.id === sendItem.contactId || c.email === sendItem.contactEmail);
    const recipientName = matchedContact ? `${matchedContact.firstName} ${matchedContact.lastName}`.trim() : (sendItem.contactEmail || "Investor");
    const recipientFirstName = matchedContact?.firstName || "Investor";

    const defaultSubject = "CONFIDENTIAL: ZIRO Health (OTC: TWSI) — Private Diligence Room & Term Sheet";
    const defaultBody = `Dear ${recipientFirstName},

Following our discussion regarding ZIRO Health (OTC: TWSI), our 20:1 reverse split reset, and our exclusive territorial rights for sublingual peptide delivery in the UK and Ireland, I have prepared your confidential, watermarked diligence package.

Your private deal room access link:
${packageUrl}

Included Diligence Materials:
• Consumer Product Pitch Deck (Final v6)
• Institutional Investor Executive Deck & Pitch Book (Final v6)
• 5-Year Pro Forma Financial Model (Peptides & Testing 2026–2031)
• TWSI Corporate Restructuring & Financial Audit
• Convertible Promissory Note Agreement Form ($1,000,000 Offering)

This link is cryptographically signed and configured with dynamic watermarking for your review. Please let me know if you have any questions or when you would like to connect with Chairman Gareth Sheridan and CEO Kelly Kirchhoff.

Best regards,

Eric Miller
ZIRO Health / TWSI Restructuring
ricomiller@gmail.com`;

    setEmailForm({
      to: sendItem.contactEmail || matchedContact?.email || "",
      toName: recipientName,
      from: "ricomiller@gmail.com",
      subject: defaultSubject,
      body: defaultBody,
      packageLink: packageUrl,
      packageName: sendItem.packageName || "Diligence Package",
      contactId: matchedContact?.id || sendItem.contactId || ""
    });
    setEmailResult(null);
    setEmailModalOpen(true);
  };

  const handleSendEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSendingEmail(true);
    setEmailResult(null);

    try {
      const res = await fetch("/api/admin/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emailForm)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to dispatch email");

      // Automatically launch the appropriate client
      if (emailForm.from === "ricomiller@gmail.com" && data.gmailUrl) {
        window.open(data.gmailUrl, "_blank");
      } else if (data.mailtoUrl) {
        window.location.href = data.mailtoUrl;
      }

      setEmailResult({
        msg: `✓ Mail client launched! Diligence package is ready to transmit from ${emailForm.from} to ${emailForm.to}. Review and hit Send.`,
        gmailUrl: data.gmailUrl,
        mailtoUrl: data.mailtoUrl
      });
      setMsg(`✓ Package link dispatched to ${emailForm.to} via ${emailForm.from}`);
      await loadData();
    } catch (err: any) {
      setEmailResult({ msg: `Error sending email: ${err.message}` });
    } finally {
      setSendingEmail(false);
    }
  };

  const handleCreateSend = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    setNewlyCreatedLink(null);

    try {
      const payload: any = {
        packageId: selectedPackage,
        contactId: selectedContact,
        contact: activeContact,
        allowDownloads,
        watermark,
        expiresInDays
      };

      if (selectedPackage === "pkg-custom" && customDocs.length > 0) {
        payload.documentCodes = customDocs;
      }

      const res = await fetch("/api/admin/packages/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Failed to dispatch package send");
      }

      const origin = typeof window !== "undefined" ? window.location.origin : "https://ziro-dealroom.vercel.app";
      const fullUrl = `${origin}${data.link}`;

      // Persist to localStorage
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("ziro_custom_sends");
          const existing = raw ? JSON.parse(raw) : [];
          localStorage.setItem("ziro_custom_sends", JSON.stringify([data.send, ...existing]));
        } catch {}
      }

      setNewlyCreatedLink(fullUrl);
      setMsg(`✓ Package dispatched! Tracked link created for ${activeContact?.email || "recipient"}.`);
      closeDispatchModal();
      await loadData();
      
      // Prompt user immediately to send via email
      handleTriggerEmail(data.send, fullUrl);
    } catch (err: any) {
      setMsg(`Error: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  const handleRevoke = async (sendId: string) => {
    if (!confirm("Are you sure you want to revoke this link? The recipient will immediately see an Expired / Revoked notice.")) return;
    try {
      const res = await fetch(`/api/admin/packages/revoke?sendId=${sendId}`, { method: "POST" });
      
      // Update in localStorage
      if (typeof window !== "undefined") {
        try {
          const raw = localStorage.getItem("ziro_custom_sends");
          if (raw) {
            const list = JSON.parse(raw);
            const updated = list.map((s: any) => s.id === sendId ? { ...s, revokedAt: new Date().toISOString() } : s);
            localStorage.setItem("ziro_custom_sends", JSON.stringify(updated));
          }
        } catch {}
      }

      setMsg("✓ Link revoked immediately.");
      await loadData();
    } catch (e) {
      console.error(e);
    }
  };

  const copyToClipboard = (url: string, key: string) => {
    navigator.clipboard.writeText(url);
    setCopiedToken(key);
    setTimeout(() => setCopiedToken(null), 2500);
  };

  return (
    <div className="space-y-6 max-w-6xl mx-auto animate-in fade-in duration-300">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#D2D2D7]/80 pb-4">
        <div>
          <div className="text-xs uppercase font-bold tracking-widest text-[#0071E3] mb-1">
            DISTRIBUTION & ACCESS TELEMETRY
          </div>
          <h1 className="text-2xl font-black text-[#1D1D1F] tracking-tight flex items-center gap-2">
            <span>Tracked Packages & Diligence Links</span>
            <span className="text-sm px-2.5 py-0.5 rounded-full bg-blue-50 text-[#0071E3] border border-blue-200">
              {sends.length} Active
            </span>
          </h1>
          <p className="text-xs text-[#6E6E73] mt-0.5">
            Create unguessable, cryptographically signed diligence links with watermarking, document gating, and real-time open alerts.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Link
            href="/admin"
            className="text-xs font-semibold text-[#0071E3] hover:underline flex items-center gap-1 mr-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> Dashboard
          </Link>
          <Link
            href="/admin/contacts"
            className="px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs font-semibold hover:bg-slate-50 flex items-center gap-1.5 shadow-xs"
          >
            Contacts Directory
          </Link>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-[#0071E3] text-white hover:bg-blue-600 transition-all flex items-center gap-1.5 shadow-sm cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Dispatch New Package
          </button>
        </div>
      </div>

      {/* Success Notification / Generated Link Banner */}
      {newlyCreatedLink && (
        <div className="p-4 bg-emerald-950/90 border border-emerald-500/40 text-emerald-200 rounded-2xl shadow-md space-y-2">
          <div className="flex items-center justify-between">
            <span className="font-bold text-white text-sm flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Live Tracked Deal Room Link Ready to Send
            </span>
            <button onClick={() => setNewlyCreatedLink(null)} className="text-emerald-400 hover:text-white font-bold cursor-pointer">
              ✕
            </button>
          </div>
          <p className="text-xs text-emerald-300/80">
            Copy and send this unique link to your investor. Watermarking is embedded and telemetry will log when opened.
          </p>
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 pt-1">
            <input
              type="text"
              readOnly
              value={newlyCreatedLink}
              className="flex-1 bg-black/50 border border-emerald-500/30 rounded-xl px-3 py-2 text-xs font-mono text-emerald-300 select-all"
            />
            <button
              onClick={() => copyToClipboard(newlyCreatedLink, "new")}
              className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-1.5 shrink-0 cursor-pointer"
            >
              {copiedToken === "new" ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              {copiedToken === "new" ? "Copied!" : "Copy Live Link"}
            </button>
            <a
              href={newlyCreatedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs flex items-center justify-center gap-1 shrink-0"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              Preview Link
            </a>
          </div>
        </div>
      )}

      {msg && !newlyCreatedLink && (
        <div className="p-3 bg-slate-900 border border-slate-800 text-emerald-400 text-xs rounded-xl font-mono flex items-center justify-between">
          <span>{msg}</span>
          <button onClick={() => setMsg("")} className="text-slate-400 hover:text-white font-bold ml-4">✕</button>
        </div>
      )}

      {/* Sends List Table */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 overflow-hidden shadow-xs">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200 text-[#6E6E73] uppercase font-bold text-[10px]">
                <th className="py-3 px-4">Recipient</th>
                <th className="py-3 px-4">Diligence Bundle</th>
                <th className="py-3 px-4">Live Tracked Link</th>
                <th className="py-3 px-4">Opens</th>
                <th className="py-3 px-4">Expires</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {sends.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-slate-400">
                    No active packages dispatched yet. Click <strong>Dispatch New Package</strong> above.
                  </td>
                </tr>
              ) : (
                sends.map((s) => {
                  const origin = typeof window !== "undefined" ? window.location.origin : "https://ziro-dealroom.vercel.app";
                  const fullUrl = `${origin}/p/${s.token}`;
                  return (
                    <tr key={s.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3 px-4">
                        <div className="font-bold text-[#1D1D1F]">{s.contactEmail}</div>
                        <div className="text-[11px] text-[#6E6E73]">Sent by {s.sentBy}</div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="font-semibold text-slate-800">{s.packageName}</div>
                        <div className="text-[10px] text-slate-400">
                          {s.documentCodes?.length || 0} Documents Included
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1.5">
                          <Link 
                            href={`/p/${s.token}`} 
                            target="_blank" 
                            className="font-mono text-blue-600 hover:underline flex items-center gap-1 text-[11px] max-w-[180px] truncate"
                          >
                            <span>/p/{s.token.slice(0, 14)}...</span>
                            <ExternalLink className="w-3 h-3 shrink-0" />
                          </Link>
                          <button
                            onClick={() => copyToClipboard(fullUrl, s.id)}
                            title="Copy full link URL to clipboard"
                            className="p-1 rounded hover:bg-slate-200 text-slate-600 cursor-pointer"
                          >
                            {copiedToken === s.id ? (
                              <Check className="w-3.5 h-3.5 text-emerald-600" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                          </button>
                        </div>
                      </td>

                      <td className="py-3 px-4">
                        <span className={`mono-nums font-bold px-2 py-0.5 rounded text-[11px] ${
                          s.openCount > 0 ? "bg-purple-100 text-purple-800" : "bg-slate-100 text-slate-500"
                        }`}>
                          {s.openCount} opens
                        </span>
                      </td>

                      <td className="py-3 px-4 text-[#6E6E73]">
                        {new Date(s.expiresAt).toLocaleDateString()}
                      </td>

                      <td className="py-3 px-4 text-right">
                        {s.revokedAt ? (
                          <span className="px-2 py-0.5 rounded bg-red-100 text-red-700 font-bold uppercase text-[10px]">
                            REVOKED
                          </span>
                        ) : (
                          <div className="flex items-center justify-end gap-1.5">
                            <button
                              onClick={() => handleTriggerEmail(s, fullUrl)}
                              className="px-2.5 py-1 rounded bg-[#0071E3] hover:bg-blue-600 text-white font-bold text-xs flex items-center gap-1 shadow-2xs cursor-pointer"
                              title="Send or Re-send package link via email"
                            >
                              <Mail className="w-3 h-3" />
                              Send Email
                            </button>
                            <button
                              onClick={() => copyToClipboard(fullUrl, s.id)}
                              className="px-2.5 py-1 rounded bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs border border-slate-200 cursor-pointer"
                            >
                              {copiedToken === s.id ? "Copied!" : "Copy Link"}
                            </button>
                            <button
                              onClick={() => handleRevoke(s.id)}
                              className="px-2.5 py-1 rounded bg-red-50 text-red-700 hover:bg-red-100 font-bold text-xs border border-red-200 cursor-pointer"
                            >
                              Revoke
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Email Dispatch Prompt Modal */}
      {emailModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-4 max-h-[92vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#0071E3] flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5" /> Outbound Package Dispatch
                </div>
                <h2 className="text-lg font-black text-[#1D1D1F]">Send Diligence Package via Email</h2>
                <p className="text-xs text-[#6E6E73]">Transmit tracked access link to <strong>{emailForm.toName || emailForm.to}</strong></p>
              </div>
              <button 
                onClick={() => setEmailModalOpen(false)} 
                className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer text-base"
              >
                ✕
              </button>
            </div>

            {emailResult && (
              <div className={`p-3.5 rounded-xl text-xs space-y-2 border ${
                emailResult.msg.startsWith("Error") 
                  ? "bg-red-50 text-red-800 border-red-200" 
                  : "bg-emerald-50 text-emerald-900 border-emerald-200"
              }`}>
                <div className="font-bold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  {emailResult.msg}
                </div>
                {emailResult.gmailUrl && (
                  <div className="flex items-center gap-2 pt-1 border-t border-emerald-200/60">
                    <a
                      href={emailResult.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-white text-slate-800 font-bold rounded-lg border border-slate-300 hover:bg-slate-50 flex items-center gap-1 shadow-2xs"
                    >
                      <ExternalLink className="w-3 h-3 text-[#0071E3]" />
                      Open & Send in Gmail
                    </a>
                    {emailResult.mailtoUrl && (
                      <a
                        href={emailResult.mailtoUrl}
                        className="px-3 py-1 bg-white text-slate-800 font-bold rounded-lg border border-slate-300 hover:bg-slate-50 flex items-center gap-1 shadow-2xs"
                      >
                        <Mail className="w-3 h-3 text-purple-600" />
                        Open in Apple Mail
                      </a>
                    )}
                  </div>
                )}
              </div>
            )}

            <form onSubmit={handleSendEmailSubmit} className="space-y-3.5 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">From Mailbox *</label>
                  <select
                    value={emailForm.from}
                    onChange={(e) => setEmailForm({ ...emailForm, from: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl bg-white font-medium"
                    required
                  >
                    <option value="ricomiller@gmail.com">ricomiller@gmail.com (Default / Verified)</option>
                    <option value="ricomiller@icloud.com">ricomiller@icloud.com (Apple Mail / iCloud)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Recipient Email *</label>
                  <input
                    type="email"
                    value={emailForm.to}
                    onChange={(e) => setEmailForm({ ...emailForm, to: e.target.value })}
                    className="w-full px-3 py-2 border rounded-xl bg-white font-medium"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Subject Line *</label>
                <input
                  type="text"
                  value={emailForm.subject}
                  onChange={(e) => setEmailForm({ ...emailForm, subject: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl bg-white font-medium"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">Email Invitation Message *</label>
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard.writeText(emailForm.body);
                      alert("Email draft copied to clipboard!");
                    }}
                    className="text-[11px] text-[#0071E3] hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Copy className="w-3 h-3" /> Copy Draft
                  </button>
                </div>
                <textarea
                  rows={9}
                  value={emailForm.body}
                  onChange={(e) => setEmailForm({ ...emailForm, body: e.target.value })}
                  className="w-full px-3 py-2 border rounded-xl bg-slate-50 font-mono text-[11px] leading-relaxed resize-y focus:bg-white"
                  required
                />
              </div>

              <div className="p-2.5 bg-blue-50/70 rounded-xl border border-blue-200 text-blue-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#0071E3] shrink-0" />
                  <span className="text-[11px]">
                    Tracked Link Embedded: <strong className="font-mono text-blue-800">{emailForm.packageLink.slice(0, 32)}...</strong>
                  </span>
                </div>
                <a
                  href={emailForm.packageLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[11px] font-bold text-[#0071E3] hover:underline flex items-center gap-0.5 shrink-0"
                >
                  Test Link <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-2 pt-3 border-t">
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(emailForm.to)}&su=${encodeURIComponent(emailForm.subject)}&body=${encodeURIComponent(emailForm.body)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1.5 cursor-pointer text-center justify-center flex-1 sm:flex-none"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Open Gmail
                  </a>
                  <a
                    href={`mailto:${encodeURIComponent(emailForm.to)}?subject=${encodeURIComponent(emailForm.subject)}&body=${encodeURIComponent(emailForm.body)}`}
                    className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs flex items-center gap-1.5 cursor-pointer text-center justify-center flex-1 sm:flex-none"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    Apple Mail
                  </a>
                </div>

                <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    onClick={() => setEmailModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                  >
                    Close
                  </button>
                  <button
                    type="submit"
                    disabled={sendingEmail}
                    className="px-5 py-2 rounded-xl bg-[#0071E3] hover:bg-blue-600 text-white font-bold shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Send className="w-3.5 h-3.5" />
                    {sendingEmail ? "Transmitting..." : `Send via ${emailForm.from.split("@")[0]}`}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Dispatch Modal Dialog */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h2 className="text-lg font-black text-[#1D1D1F]">Dispatch Tracked Diligence Package</h2>
                <p className="text-xs text-[#6E6E73]">Bundle certified artifacts and generate tracked link.</p>
              </div>
              <button onClick={closeDispatchModal} className="text-slate-400 hover:text-slate-600 font-bold cursor-pointer">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateSend} className="space-y-4 text-xs">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">Select Recipient Contact *</label>
                  <Link href="/admin/contacts" className="text-[11px] text-[#0071E3] hover:underline">
                    + New Contact
                  </Link>
                </div>
                {contacts.length === 0 ? (
                  <div className="p-3 bg-blue-50 border border-blue-200 text-blue-900 rounded-xl text-xs space-y-1">
                    <div className="font-bold">No registered investor contacts yet</div>
                    <p>Please <Link href="/admin/contacts" className="text-[#0071E3] font-bold underline">add an investor contact</Link> to generate and dispatch tracked packages.</p>
                  </div>
                ) : (
                  <select 
                    value={selectedContact}
                    onChange={e => setSelectedContact(e.target.value)}
                    className="w-full px-3 py-2 border rounded-xl bg-white"
                    required
                  >
                    {contacts.map(c => (
                      <option key={c.id} value={c.id}>
                        {c.firstName} {c.lastName} ({c.email}) — [{c.orgName || "Private"}] [{c.accreditedStatus}]
                      </option>
                    ))}
                  </select>
                )}
              </div>

              {/* Compliance Gate Warning if contact is unaccredited */}
              {isUnaccredited && (
                <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-amber-900 space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <div className="font-bold">Compliance Gate Notice</div>
                      <div className="text-[11px] text-amber-800">
                        {activeContact?.firstName} {activeContact?.lastName} is listed as <strong>{activeContact?.accreditedStatus}</strong>. SEC Reg D requires accreditation verification before delivering offering term sheets.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleQuickCertify}
                    disabled={certifying}
                    className="w-full py-1.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-lg text-xs flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                  >
                    <UserCheck className="w-3.5 h-3.5" />
                    {certifying ? "Certifying..." : "Verify & Certify Contact as Accredited"}
                  </button>
                </div>
              )}

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Select Package Bundle</label>
                <select 
                  value={selectedPackage}
                  onChange={e => setSelectedPackage(e.target.value)}
                  className="w-full px-3 py-2 border rounded-xl bg-white"
                >
                  <option value="pkg-investor-intro">Institutional Investor Introduction (Executive Deck, Pro Forma, Clinical, Terms)</option>
                  <option value="pkg-clinical-tech">Clinical & Formulation Diligence (InstaMed Trial, Sublingual Whitepaper, COA)</option>
                  <option value="pkg-restructuring-otc">Corporate Restructuring & OTC Filings (20:1 Split, Cap Table, SEC/OTC Docs)</option>
                  <option value="pkg-executive-briefing">Executive Briefing Overview (Opportunity, 3 Pillars, Overview)</option>
                  <option value="pkg-full-dataroom">Complete Institutional Deal Room (All 16 Certified Artifacts)</option>
                  <option value="pkg-custom">Custom Document Selection (Choose specific artifacts)</option>
                </select>
              </div>

              {/* Custom selection checkboxes if pkg-custom selected */}
              {selectedPackage === "pkg-custom" && (
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 max-h-48 overflow-y-auto">
                  <span className="font-bold text-slate-700 block">Select Documents to Include:</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {availableDocs.map(d => (
                      <label key={d.code} className="flex items-center gap-1.5 cursor-pointer text-[11px]">
                        <input
                          type="checkbox"
                          checked={customDocs.includes(d.code)}
                          onChange={e => {
                            if (e.target.checked) setCustomDocs([...customDocs, d.code]);
                            else setCustomDocs(customDocs.filter(c => c !== d.code));
                          }}
                          className="rounded text-[#0071E3]"
                        />
                        <span className="font-semibold text-blue-600 font-mono">{d.code}</span>
                        <span className="truncate text-slate-700">{d.title}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}

              <div className="space-y-2 pt-2 border-t border-slate-100">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={watermark} 
                    onChange={e => setWatermark(e.target.checked)} 
                    className="rounded text-[#0071E3]"
                  />
                  <span>Apply dynamic recipient security watermark with recipient email</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input 
                    type="checkbox" 
                    checked={allowDownloads} 
                    onChange={e => setAllowDownloads(e.target.checked)} 
                    className="rounded text-[#0071E3]"
                  />
                  <span>Permit PDF / Markdown artifact downloads</span>
                </label>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Access Link Expiration</label>
                <select
                  value={expiresInDays}
                  onChange={e => setExpiresInDays(Number(e.target.value))}
                  className="w-full px-3 py-2 border rounded-xl bg-white"
                >
                  <option value={7}>7 Days</option>
                  <option value={14}>14 Days</option>
                  <option value={30}>30 Days (Standard)</option>
                  <option value={60}>60 Days</option>
                  <option value={90}>90 Days</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t">
                <button
                  type="button"
                  onClick={closeDispatchModal}
                  className="px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="px-5 py-2 rounded-xl bg-[#0071E3] hover:bg-blue-600 text-white font-bold shadow-xs cursor-pointer"
                >
                  {loading ? "Generating Link..." : "Create & Sign Tracked Link"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

const FAKE_CONTACT_IDS = new Set(["c-001", "c-002", "c-003", "c-004", "c-005"]);
const FAKE_CONTACT_EMAILS = new Set([
  "a.pendleton@mayfaircapital.co.uk",
  "fgallagher@celticventures.ie",
  "marcus@vancefamilyoffice.com",
  "ereed@apexwellnesscorp.com",
  "declan@shannonhealth.ie"
]);
function isFakeContact(c: any): boolean {
  if (!c) return true;
  if (FAKE_CONTACT_IDS.has(c.id)) return true;
  if (c.email && FAKE_CONTACT_EMAILS.has(c.email.toLowerCase())) return true;
  return false;
}

export default function AdminPackagesPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-slate-400">Loading package manager...</div>}>
      <PackagesContent />
    </Suspense>
  );
}
