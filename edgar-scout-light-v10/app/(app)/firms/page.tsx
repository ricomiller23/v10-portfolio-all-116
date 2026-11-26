"use client";

import React, { useState, useEffect } from "react";
import useSWR from "swr";
import { useRouter } from "next/navigation";
import {
  Search,
  Loader2,
  Scale,
  Briefcase,
  X,
  Phone,
  Mail,
  Building,
  FileText,
  Users,
  ArrowUpRight,
  MapPin,
  CheckCircle,
  Globe,
  ExternalLink
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

interface Contact {
  contact_id: string;
  contact_name: string;
  issuer_name?: string;
  ticker?: string;
  cik?: string;
  legal_counsel?: string;
  accounting_firm?: string;
  security_type?: string;
}

export default function FirmsPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFirm, setSelectedFirm] = useState<{ name: string; type: "law" | "accounting" } | null>(null);
  const [selectedClient, setSelectedClient] = useState<string | null>(null);

  const { data, error, isLoading } = useSWR("/api/contacts?limit=1000", fetcher);

  const contacts: Contact[] = data?.data || [];

  // Extract unique law firms and accounting firms with their client lists
  const lawFirmsMap: Record<string, Array<{ name: string; ticker: string; id: string; cik: string }>> = {};
  const accountingFirmsMap: Record<string, Array<{ name: string; ticker: string; id: string; cik: string }>> = {};

  contacts.forEach((c) => {
    const clientName = c.issuer_name || "Unknown";
    const ticker = c.ticker || "N/A";
    const Cik = c.cik || "";

    if (c.legal_counsel && c.legal_counsel.trim() !== "" && c.legal_counsel !== "Not Disclosed") {
      const firm = c.legal_counsel.trim();
      if (!lawFirmsMap[firm]) lawFirmsMap[firm] = [];
      if (!lawFirmsMap[firm].some((x) => x.name === clientName)) {
        lawFirmsMap[firm].push({ name: clientName, ticker, id: c.contact_id, cik: Cik });
      }
    }

    if (c.accounting_firm && c.accounting_firm.trim() !== "" && c.accounting_firm !== "Not Disclosed") {
      const firm = c.accounting_firm.trim();
      if (!accountingFirmsMap[firm]) accountingFirmsMap[firm] = [];
      if (!accountingFirmsMap[firm].some((x) => x.name === clientName)) {
        accountingFirmsMap[firm].push({ name: clientName, ticker, id: c.contact_id, cik: Cik });
      }
    }
  });

  // Filter lists based on search query
  const filteredLawFirms = Object.entries(lawFirmsMap).filter(([firmName, clients]) => {
    const query = searchQuery.toLowerCase();
    const matchesFirm = firmName.toLowerCase().includes(query);
    const matchesClients = clients.some(
      (cl) => cl.name.toLowerCase().includes(query) || cl.ticker.toLowerCase().includes(query)
    );
    return matchesFirm || matchesClients;
  });

  const filteredAccountingFirms = Object.entries(accountingFirmsMap).filter(([firmName, clients]) => {
    const query = searchQuery.toLowerCase();
    const matchesFirm = firmName.toLowerCase().includes(query);
    const matchesClients = clients.some(
      (cl) => cl.name.toLowerCase().includes(query) || cl.ticker.toLowerCase().includes(query)
    );
    return matchesFirm || matchesClients;
  });

  // Find the selected client contact basic details from initial contacts list
  const selectedContact = selectedClient
    ? contacts.find((c) => c.issuer_name === selectedClient)
    : null;

  // Fetch full details of client contact from /api/contacts/[contactId]
  const [clientDetails, setClientDetails] = useState<any>(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [detailsError, setDetailsError] = useState(false);

  useEffect(() => {
    if (!selectedContact?.contact_id) {
      setClientDetails(null);
      return;
    }
    setLoadingDetails(true);
    setDetailsError(false);
    fetch(`/api/contacts/${selectedContact.contact_id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch");
        return res.json();
      })
      .then((json) => {
        setClientDetails(json.data);
        setLoadingDetails(false);
      })
      .catch((err) => {
        console.error(err);
        setDetailsError(true);
        setLoadingDetails(false);
      });
  }, [selectedContact]);

  // Fetch advisor specific details from /api/signals/fallen-angels/contact-info
  const [advisorDetails, setAdvisorDetails] = useState<any>(null);
  const [loadingAdvisor, setLoadingAdvisor] = useState(false);

  useEffect(() => {
    if (!selectedContact) {
      setAdvisorDetails(null);
      return;
    }
    setLoadingAdvisor(true);
    fetch(
      `/api/signals/fallen-angels/contact-info?cik=${selectedContact.cik || ""}&ticker=${
        selectedContact.ticker || ""
      }&companyName=${encodeURIComponent(selectedContact.issuer_name || "")}`
    )
      .then((res) => res.json())
      .then((data) => {
        setAdvisorDetails(data);
        setLoadingAdvisor(false);
      })
      .catch((err) => {
        console.error(err);
        setLoadingAdvisor(false);
      });
  }, [selectedContact]);

  // Fetch selected firm contact details
  const [firmDetails, setFirmDetails] = useState<any>(null);
  const [loadingFirm, setLoadingFirm] = useState(false);

  useEffect(() => {
    if (!selectedFirm || selectedClient) {
      setFirmDetails(null);
      return;
    }
    setLoadingFirm(true);
    fetch(`/api/firms/contact-info?name=${encodeURIComponent(selectedFirm.name)}&type=${selectedFirm.type}`)
      .then((res) => res.json())
      .then((json) => {
        if (json.success) {
          setFirmDetails(json.data);
        } else {
          setFirmDetails(null);
        }
        setLoadingFirm(false);
      })
      .catch((err) => {
        console.error(err);
        setFirmDetails(null);
        setLoadingFirm(false);
      });
  }, [selectedFirm, selectedClient]);

  // Handle resets
  const handleResetFilters = () => {
    setSelectedClient(null);
    setSelectedFirm(null);
    setFirmDetails(null);
  };


  return (
    <div className="flex flex-col h-screen bg-[#070a10] text-[#E8ECF4] overflow-hidden">
      {/* Header */}
      <div className="p-6 border-b border-[#1B2030] flex items-center justify-between bg-[#0A0C10] z-20">
        <div>
          <h1 className="text-2xl font-black text-[#E8ECF4] flex items-center gap-3 tracking-tighter">
            Advisors &amp; Service Providers
            <Badge variant="outline" className="text-[10px] border-cyan-500/20 text-cyan-400 uppercase font-black">
              Directory
            </Badge>
          </h1>
          <p className="text-sm text-[#8892A6] mt-1 font-medium">
            Cross-referencing legal counsel and independent auditors for OTC transactions
          </p>
        </div>
      </div>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Main scrollable list area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6 custom-scrollbar">
          {/* Search & Reset Filters */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#1B2030]/50 pb-4">
            <div className="relative flex-1 max-w-lg">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#8892A6]/50" />
              <input
                type="text"
                placeholder="Search firms, client issuers, or tickers..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-4 py-2 bg-[#070a10] border border-[#1B2030] rounded-lg text-xs text-[#E8ECF4] placeholder-[#8892A6]/50 outline-none focus:border-cyan-400/40"
              />
            </div>
            {(selectedClient || selectedFirm) && (
              <button
                onClick={handleResetFilters}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-bold bg-cyan-950/20 border border-cyan-800/45 px-4 py-2 rounded-lg flex items-center gap-1.5 transition-colors self-start md:self-auto"
              >
                Reset Selection Filter
                <X className="h-3 w-3" />
              </button>
            )}
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 text-[#8892A6]">
              <Loader2 className="h-8 w-8 animate-spin text-cyan-400 mb-4" />
              <p className="text-xs font-bold uppercase tracking-widest animate-pulse">Loading directory data...</p>
            </div>
          ) : error ? (
            <p className="text-sm text-rose-400 font-medium">Failed to load professional advisers. Please try again.</p>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Left Column: Law Firms */}
              <div className="bg-[#0F1218]/40 border border-[#1B2030]/80 rounded-xl p-5">
                <h3 className="text-sm font-black text-white uppercase tracking-wider mb-4 border-b border-[#1B2030]/55 pb-2 flex items-center gap-2">
                  <Scale className="h-4 w-4 text-violet-400" />
                  ⚖️ Law Firms &amp; Legal Counsel
                </h3>
                {filteredLawFirms.length === 0 ? (
                  <p className="text-xs text-zinc-500 italic py-4">No law firms matching search.</p>
                ) : (
                  <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    {filteredLawFirms.map(([firmName, clients]) => {
                      const isSelected = selectedFirm?.name === firmName && selectedFirm?.type === "law";
                      const isHighlighted = selectedClient && clients.some((cl) => cl.name === selectedClient);
                      return (
                        <div
                          key={firmName}
                          className={`border rounded-xl p-4 transition-all duration-200 ${
                            isSelected
                              ? "bg-violet-950/20 border-violet-500/50 shadow-md shadow-violet-500/5"
                              : isHighlighted
                              ? "bg-cyan-950/10 border-cyan-500/40"
                              : "bg-[#070a10] border-[#1B2030] hover:border-[#2A3050]"
                          }`}
                        >
                          <div
                            onClick={() => {
                              setSelectedFirm({ name: firmName, type: "law" });
                              setSelectedClient(null);
                            }}
                            className="flex items-center justify-between mb-3 cursor-pointer group"
                          >
                            <h4 className="text-xs font-black text-cyan-400 group-hover:text-cyan-300 tracking-wider truncate max-w-[280px] flex items-center gap-1">
                              {firmName}
                              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                            </h4>
                            <span className="text-[9px] font-bold bg-[#1B2030] text-zinc-400 px-2 py-0.5 rounded-md flex-shrink-0">
                              {clients.length} Client{clients.length > 1 ? "s" : ""}
                            </span>
                          </div>
                          <div className="space-y-2">
                            {clients.map((cl) => {
                              const isClientSelected = selectedClient === cl.name;
                              return (
                                <div
                                  key={cl.name}
                                  onClick={() => {
                                    setSelectedClient(cl.name);
                                    setSelectedFirm({ name: firmName, type: "law" });
                                  }}
                                  className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition-all duration-200 ${
                                    isClientSelected
                                      ? "bg-cyan-950/30 border border-cyan-500/50 text-[#E8ECF4]"
                                      : "bg-[#0F1218]/50 border border-transparent hover:border-[#1B2030]/80 text-zinc-400 hover:text-white"
                                  }`}
                                >
                                  <div className="font-semibold truncate max-w-[200px]">
                                    {cl.name}
                                  </div>
                                  <span className="bg-zinc-800 text-zinc-300 text-[9px] font-bold px-1.5 py-0.5 rounded flex-shrink-0">
                                    {cl.ticker}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              {/* Right Column: Accounting Firms */}
              <div className="bg-[#0F1218]/40 border border-[#1B2030]/80 rounded-xl p-5">
                <h3 className="text-sm font-black text-white uppercase tracking-wider mb-4 border-b border-[#1B2030]/55 pb-2 flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-emerald-400" />
                  📊 Auditors &amp; Accounting Firms
                </h3>
                {filteredAccountingFirms.length === 0 ? (
                  <p className="text-xs text-zinc-500 italic py-4">No accounting firms matching search.</p>
                ) : (
                  <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                    {filteredAccountingFirms.map(([firmName, clients]) => {
                      const isSelected = selectedFirm?.name === firmName && selectedFirm?.type === "accounting";
                      const isHighlighted = selectedClient && clients.some((cl) => cl.name === selectedClient);
                      return (
                        <div
                          key={firmName}
                          className={`border rounded-xl p-4 transition-all duration-200 ${
                            isSelected
                              ? "bg-violet-950/20 border-violet-500/50 shadow-md shadow-violet-500/5"
                              : isHighlighted
                              ? "bg-cyan-950/10 border-cyan-500/40"
                              : "bg-[#070a10] border-[#1B2030] hover:border-[#2A3050]"
                          }`}
                        >
                          <div
                            onClick={() => {
                              setSelectedFirm({ name: firmName, type: "accounting" });
                              setSelectedClient(null);
                            }}
                            className="flex items-center justify-between mb-3 cursor-pointer group"
                          >
                            <h4 className="text-xs font-black text-cyan-400 group-hover:text-cyan-300 tracking-wider truncate max-w-[280px] flex items-center gap-1">
                              {firmName}
                              <ArrowUpRight className="h-3.5 w-3.5 opacity-0 group-hover:opacity-100 transition-opacity text-cyan-400" />
                            </h4>
                            <span className="text-[9px] font-bold bg-[#1B2030] text-zinc-400 px-2 py-0.5 rounded-md flex-shrink-0">
                              {clients.length} Client{clients.length > 1 ? "s" : ""}
                            </span>
                          </div>
                          <div className="space-y-2">
                            {clients.map((cl) => {
                              const isClientSelected = selectedClient === cl.name;
                              return (
                                <div
                                  key={cl.name}
                                  onClick={() => {
                                    setSelectedClient(cl.name);
                                    setSelectedFirm({ name: firmName, type: "accounting" });
                                  }}
                                  className={`flex items-center justify-between p-2 rounded-lg text-xs cursor-pointer transition-all duration-200 ${
                                    isClientSelected
                                      ? "bg-cyan-950/30 border border-cyan-500/50 text-[#E8ECF4]"
                                      : "bg-[#0F1218]/50 border border-transparent hover:border-[#1B2030]/80 text-zinc-400 hover:text-white"
                                  }`}
                                >
                                  <div className="font-semibold truncate max-w-[200px]">
                                    {cl.name}
                                  </div>
                                  <span className="bg-zinc-800 text-zinc-300 text-[9px] font-bold px-1.5 py-0.5 rounded flex-shrink-0">
                                    {cl.ticker}
                                  </span>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right side Detail Panel */}
        {(selectedClient || selectedFirm) && (
          <div className="w-full lg:w-96 border-t lg:border-t-0 lg:border-l border-[#1B2030] bg-[#0A0C10] flex flex-col h-full overflow-hidden transition-all duration-300">
            {/* Panel Header */}
            <div className="p-4 border-b border-[#1B2030] flex items-center justify-between bg-[#0F1218]">
              <div className="flex items-center gap-2 overflow-hidden">
                {selectedClient ? (
                  <>
                    <Building className="h-4 w-4 text-cyan-400 flex-shrink-0" />
                    <h3 className="font-black text-xs uppercase tracking-wider text-white truncate max-w-[220px]">
                      {selectedClient}
                    </h3>
                  </>
                ) : (
                  <>
                    {selectedFirm?.type === "law" ? (
                      <Scale className="h-4 w-4 text-violet-400 flex-shrink-0" />
                    ) : (
                      <Briefcase className="h-4 w-4 text-emerald-400 flex-shrink-0" />
                    )}
                    <h3 className="font-black text-xs uppercase tracking-wider text-white truncate max-w-[220px]">
                      {selectedFirm?.name}
                    </h3>
                  </>
                )}
              </div>
              <button
                onClick={handleResetFilters}
                className="text-[#8892A6] hover:text-white transition-colors p-1"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Panel Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-5 custom-scrollbar">
              {selectedClient ? (
                <>
                  {/* Client Metadata */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#8892A6] font-semibold uppercase tracking-wider">Company Profile</span>
                    <div className="bg-[#070a10] border border-[#1B2030] rounded-lg p-3 space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-[#8892A6]">Ticker</span>
                        <strong className="text-cyan-400 font-mono">{selectedContact?.ticker || "N/A"}</strong>
                      </div>
                      <div className="flex justify-between text-xs">
                        <span className="text-[#8892A6]">CIK</span>
                        <strong className="text-zinc-300 font-mono">{selectedContact?.cik || "N/A"}</strong>
                      </div>
                    </div>
                  </div>

                  {/* Client's Primary Contact details */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#8892A6] font-semibold uppercase tracking-wider">Primary CRM Contact</span>
                    <div className="bg-[#070a10] border border-[#1B2030] rounded-lg p-3 space-y-3">
                      {loadingDetails ? (
                        <div className="flex items-center justify-center py-4">
                          <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
                        </div>
                      ) : detailsError ? (
                        <p className="text-[11px] text-zinc-500 italic">Failed to load CRM contact details</p>
                      ) : clientDetails ? (
                        <div className="space-y-2.5 text-xs">
                          <div>
                            <div className="font-bold text-white text-xs">{clientDetails.contact_name || "No Contact Name"}</div>
                            {clientDetails.role_title && (
                              <div className="text-[10px] text-[#8892A6] font-medium">{clientDetails.role_title}</div>
                            )}
                          </div>
                          <div className="space-y-1.5 pt-1.5 border-t border-[#1B2030]/50 text-[11px]">
                            {clientDetails.phone ? (
                              <a href={`tel:${clientDetails.phone}`} className="flex items-center gap-2 text-cyan-400 hover:underline">
                                <Phone className="h-3 w-3" />
                                {clientDetails.phone}
                              </a>
                            ) : (
                              <div className="text-zinc-500 italic flex items-center gap-2">
                                <Phone className="h-3 w-3" />
                                No phone number
                              </div>
                            )}
                            {clientDetails.email ? (
                              <a href={`mailto:${clientDetails.email}`} className="flex items-center gap-2 text-cyan-400 hover:underline">
                                <Mail className="h-3 w-3" />
                                {clientDetails.email}
                              </a>
                            ) : (
                              <div className="text-zinc-500 italic flex items-center gap-2">
                                <Mail className="h-3 w-3" />
                                No email address
                              </div>
                            )}
                            {(clientDetails.city || clientDetails.state) && (
                              <div className="flex items-start gap-2 text-zinc-400 pt-1">
                                <span>📍 {clientDetails.city || ""}{clientDetails.city && clientDetails.state ? ", " : ""}{clientDetails.state || ""} {clientDetails.zip || ""}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ) : (
                        <p className="text-[11px] text-zinc-500 italic">No contact information available</p>
                      )}
                    </div>
                  </div>

                  {/* Representing Firm details */}
                  <div className="space-y-1">
                    <span className="text-[10px] text-[#8892A6] font-semibold uppercase tracking-wider">Assigned Advisors</span>
                    <div className="bg-[#070a10] border border-[#1B2030] rounded-lg p-3 space-y-4">
                      {/* Legal counsel */}
                      <div className="space-y-1">
                        <div className="text-[9px] text-[#8892A6] font-bold uppercase tracking-widest flex items-center gap-1">
                          <Scale className="h-3 w-3 text-violet-400" />
                          Legal Representation
                        </div>
                        <div className="font-bold text-white text-xs">{selectedContact?.legal_counsel || "Not Disclosed"}</div>

                        {loadingAdvisor ? (
                          <div className="flex items-center justify-center py-2">
                            <Loader2 className="h-3 w-3 animate-spin text-violet-400" />
                          </div>
                        ) : advisorDetails?.attorneyName && advisorDetails.attorneyName !== "Not Disclosed" ? (
                          <div className="text-[11px] text-[#8892A6] pl-4 border-l border-[#1B2030] mt-1 space-y-1">
                            <div>
                              Attorney: <span className="text-[#E8ECF4] font-semibold">{advisorDetails.attorneyName}</span>
                            </div>
                            {advisorDetails.attorneyPhone && advisorDetails.attorneyPhone !== "Not Disclosed" && (
                              <a href={`tel:${advisorDetails.attorneyPhone}`} className="block text-cyan-400 hover:underline">
                                📞 {advisorDetails.attorneyPhone}
                              </a>
                            )}
                            {advisorDetails.attorneyEmail && advisorDetails.attorneyEmail !== "Not Disclosed" && (
                              <a href={`mailto:${advisorDetails.attorneyEmail}`} className="block text-cyan-400 hover:underline">
                                ✉️ {advisorDetails.attorneyEmail}
                              </a>
                            )}
                          </div>
                        ) : null}
                      </div>

                      {/* Accounting counsel */}
                      <div className="space-y-1 pt-2 border-t border-[#1B2030]/50">
                        <div className="text-[9px] text-[#8892A6] font-bold uppercase tracking-widest flex items-center gap-1">
                          <Briefcase className="h-3 w-3 text-emerald-400" />
                          Accounting / Auditor
                        </div>
                        <div className="font-bold text-white text-xs">{selectedContact?.accounting_firm || "Not Disclosed"}</div>
                      </div>
                    </div>
                  </div>

                  {/* Quick Actions (Direct Navigation links) */}
                  <div className="space-y-1 pt-2">
                    <span className="text-[10px] text-[#8892A6] font-semibold uppercase tracking-wider">Quick Actions</span>
                    <div className="space-y-2">
                      <button
                        onClick={() => router.push(`/filings?cik=${selectedContact?.cik || ""}`)}
                        className="w-full py-2.5 px-3 bg-violet-950/20 hover:bg-violet-900/35 border border-violet-800/40 rounded-lg text-xs font-bold text-violet-300 hover:text-white flex items-center justify-between transition-all"
                        disabled={!selectedContact?.cik}
                      >
                        <span className="flex items-center gap-1.5">
                          <FileText className="h-3.5 w-3.5" />
                          View SEC Filings
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        onClick={() => router.push(`/contacts?q=${selectedContact?.ticker || ""}`)}
                        className="w-full py-2.5 px-3 bg-cyan-950/20 hover:bg-cyan-900/35 border border-cyan-800/40 rounded-lg text-xs font-bold text-cyan-300 hover:text-white flex items-center justify-between transition-all"
                        disabled={!selectedContact?.ticker}
                      >
                        <span className="flex items-center gap-1.5">
                          <Users className="h-3.5 w-3.5" />
                          View CRM Contacts
                        </span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  {/* General Firm details */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] text-[#8892A6] font-semibold uppercase tracking-wider">Firm Profile</span>
                      {firmDetails?.isGoodStanding && (
                        <span className="flex items-center gap-1 text-[10px] text-emerald-400 font-bold">
                          <CheckCircle className="h-3 w-3" />
                          Good Standing
                        </span>
                      )}
                    </div>
                    <div className="bg-[#070a10] border border-[#1B2030] rounded-lg p-3 space-y-3">
                      {loadingFirm ? (
                        <div className="flex flex-col items-center justify-center py-6 gap-2">
                          <Loader2 className="h-5 w-5 animate-spin text-cyan-400" />
                          <span className="text-[11px] text-zinc-500">Fetching from OTCMarkets…</span>
                        </div>
                      ) : firmDetails ? (
                        <div className="space-y-3 text-xs">
                          {/* Address — primary data from OTCMarkets */}
                          {firmDetails.address_display && firmDetails.address_display !== "Not Listed" ? (
                            <div className="flex items-start gap-2.5 p-2.5 bg-[#0D1117] rounded-lg border border-[#1B2030]">
                              <MapPin className="h-4 w-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                              <div>
                                <div className="text-zinc-300 text-[11px] font-semibold leading-relaxed">
                                  {firmDetails.address_display}
                                </div>
                                {firmDetails.sourceIssuer && (
                                  <div className="text-[10px] text-zinc-600 mt-1">
                                    via OTCMarkets / {firmDetails.sourceIssuer}
                                  </div>
                                )}
                              </div>
                            </div>
                          ) : (
                            <div className="flex items-center gap-2 text-zinc-500 italic text-[11px]">
                              <MapPin className="h-3.5 w-3.5" />
                              Address not listed on OTCMarkets
                            </div>
                          )}

                          {/* Phone — if available */}
                          {firmDetails.phone && (
                            <div className="flex items-center gap-2">
                              <Phone className="h-3.5 w-3.5 text-[#8892A6]" />
                              <a href={`tel:${firmDetails.phone}`} className="text-cyan-400 hover:underline font-semibold text-[11px]">
                                {firmDetails.phone}
                              </a>
                            </div>
                          )}

                          {/* Email — if available */}
                          {firmDetails.email && (
                            <div className="flex items-center gap-2">
                              <Mail className="h-3.5 w-3.5 text-[#8892A6]" />
                              <a href={`mailto:${firmDetails.email}`} className="text-cyan-400 hover:underline font-semibold text-[11px] break-all">
                                {firmDetails.email}
                              </a>
                            </div>
                          )}

                          {/* Website — if available */}
                          {firmDetails.website && (
                            <div className="flex items-center gap-2">
                              <Globe className="h-3.5 w-3.5 text-[#8892A6]" />
                              <a
                                href={firmDetails.website.startsWith("http") ? firmDetails.website : `https://${firmDetails.website}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-cyan-400 hover:underline font-semibold text-[11px] flex items-center gap-1"
                              >
                                {firmDetails.website}
                                <ExternalLink className="h-3 w-3" />
                              </a>
                            </div>
                          )}

                          {/* OTCMarkets source link for first represented issuer */}
                          {selectedFirm && (() => {
                            const clients = selectedFirm.type === "law"
                              ? lawFirmsMap[selectedFirm.name] || []
                              : accountingFirmsMap[selectedFirm.name] || [];
                            const firstTicker = clients[0]?.ticker;
                            return firstTicker && firstTicker !== "N/A" ? (
                              <a
                                href={`https://www.otcmarkets.com/stock/${firstTicker}/profile`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 text-[10px] text-zinc-500 hover:text-cyan-400 transition-colors pt-1 border-t border-[#1B2030]/30"
                              >
                                <ExternalLink className="h-3 w-3" />
                                View on OTCMarkets ({firstTicker})
                              </a>
                            ) : null;
                          })()}
                        </div>
                      ) : (
                        <div className="space-y-2">
                          <p className="text-[11px] text-zinc-500 italic">No contact information found on OTCMarkets</p>
                          {selectedFirm && (() => {
                            const clients = selectedFirm.type === "law"
                              ? lawFirmsMap[selectedFirm.name] || []
                              : accountingFirmsMap[selectedFirm.name] || [];
                            const firstTicker = clients[0]?.ticker;
                            return firstTicker && firstTicker !== "N/A" ? (
                              <a
                                href={`https://www.otcmarkets.com/stock/${firstTicker}/profile`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center gap-1.5 text-[10px] text-zinc-500 hover:text-cyan-400 transition-colors"
                              >
                                <ExternalLink className="h-3 w-3" />
                                View on OTCMarkets ({firstTicker})
                              </a>
                            ) : null;
                          })()}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Represented Companies List */}
                  <div className="space-y-1 pt-2">
                    <span className="text-[10px] text-[#8892A6] font-semibold uppercase tracking-wider">
                      Represented Companies ({selectedFirm ? (selectedFirm.type === "law" ? lawFirmsMap[selectedFirm.name]?.length || 0 : accountingFirmsMap[selectedFirm.name]?.length || 0) : 0})
                    </span>
                    <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
                      {selectedFirm &&
                        (selectedFirm.type === "law"
                          ? lawFirmsMap[selectedFirm.name] || []
                          : accountingFirmsMap[selectedFirm.name] || []
                        ).map((cl) => (
                          <div
                            key={cl.name}
                            onClick={() => {
                              setSelectedClient(cl.name);
                            }}
                            className="p-3 bg-[#070a10] border border-[#1B2030] hover:border-cyan-500/40 rounded-lg text-xs cursor-pointer flex items-center justify-between transition-all"
                          >
                            <div className="overflow-hidden pr-2">
                              <div className="font-bold text-[#E8ECF4] truncate">{cl.name}</div>
                              <div className="text-[10px] text-[#8892A6] font-mono mt-0.5">CIK: {cl.cik || "N/A"}</div>
                            </div>
                            <span className="bg-zinc-800 text-cyan-400 font-bold px-2 py-0.5 rounded text-[10px] flex-shrink-0">
                              {cl.ticker}
                            </span>
                          </div>
                        ))}
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
