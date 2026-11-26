"use client";

import React, { useState, useMemo, useEffect } from "react";
import useSWR from "swr";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Search, Sparkles, Send, Eye, ShieldAlert, CheckCircle, RefreshCw } from "lucide-react";
import { toast } from "sonner";

const fetcher = (url: string) => fetch(url).then((res) => res.json());

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.08 } },
};

const item = {
  hidden: { opacity: 0, y: 12 },
  show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } },
};

export default function OutreachPage() {
  // SWR hook to fetch leads
  const { data: leadsData, error: leadsError, isLoading: leadsLoading, mutate: reloadLeads } = useSWR(
    "/api/outreach/leads",
    fetcher
  );

  const leads = useMemo(() => leadsData?.data || [], [leadsData]);

  // Search & selection states
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedEmails, setSelectedEmails] = useState<string[]>([]);
  const [selectedLeadIndex, setSelectedLeadIndex] = useState<number>(0);

  // Template states
  const [newsUpdate, setNewsUpdate] = useState(
    "the SEC's recently published Spring 2026 Regulatory Flexibility Agenda has officially targeted October 2026 for reproposing amendments to the Rule 144 Safe Harbor. While these proposed changes aim to modernize public resales, the practical reality today is that clearing firms and brokerages are tightening their compliance and deposit reviews in anticipation of these shifts. Easing restriction legends is becoming more complex, not less."
  );

  const [subjectTemplate, setSubjectTemplate] = useState(
    "Liquidity options for your position in {Company Name} ({Ticker})"
  );

  const [bodyTemplate, setBodyTemplate] = useState(
`Dear {Contact Name},

The doldrums of summer will be coming to an end, and as the market shifts back into high gear for the fall, I wanted to reach out regarding your position in {Company Name} ({Ticker}) following the {Filing Type} filed on {Filing Date}. 

A Key Regulatory Update on Rule 144:
As you look to navigate the monetization of these shares, it's worth noting that {News Update}

The Challenges You May Be Facing:
*   Volume limitations under Rule 144 that prevent meaningful, timely sales.
*   Deposit roadblocks at standard retail brokerage firms that refuse to clear micro-cap or OTC certificates.
*   Thin trading volume making block liquidations on the open market highly difficult without deflating the share price.
*   Overhanging positions that tie up capital you want to deploy elsewhere as the summer ends.

The Solution We Offer:
I specialize in facilitating block trades that take restricted and thinly traded securities off holders' books—quickly, efficiently, and with total certainty of execution. We purchase:
*   Rule 144 shares with volume limitations
*   Section 4(a)(1) control positions
*   Section 3(a)(10) shares from debt-settlement transactions
*   Convertible debentures that are difficult to monetize

Instead of fighting the market's thin daily volume, we can evaluate your position quickly and buy the entire block directly from you in a single transaction.

My Background:
I have been active in the restricted securities space since the late 1980s, specializing in sourcing, evaluating, and closing transactions involving thinly traded and restricted positions. I understand the specific legal, clearing, and operational hurdles that come with these structures, and I prioritize speed and certainty of execution.

Next Step:
If you have a position you would like to monetize before the fall market rush, I would welcome a brief, confidential call to explore whether a block trade makes sense. 

Would you be available for a call this week or next? You can reach me directly at 480.287.2227 or simply reply to this email.

Best regards,

Eric Miller
480.287.2227
ricomiller@gmail.com`
  );

  // Sending status states
  const [isSending, setIsSending] = useState(false);
  const [sendResult, setSendResult] = useState<{
    success: boolean;
    sentCount: number;
    failedCount: number;
    isDryRun: boolean;
  } | null>(null);

  // Auto-select all leads once loaded
  useEffect(() => {
    if (leads.length > 0) {
      setSelectedEmails(leads.map((l: any) => l.email));
    }
  }, [leads]);

  // Filter leads by search query
  const filteredLeads = useMemo(() => {
    return leads.filter((lead: any) => {
      const q = searchQuery.toLowerCase();
      return (
        lead.contact_person?.toLowerCase().includes(q) ||
        lead.email?.toLowerCase().includes(q) ||
        lead.issuer_name?.toLowerCase().includes(q) ||
        (lead.ticker || "").toLowerCase().includes(q)
      );
    });
  }, [leads, searchQuery]);

  const selectedLead = filteredLeads[selectedLeadIndex] || filteredLeads[0] || null;

  // Toggle single lead selection
  const handleToggleSelect = (email: string) => {
    setSelectedEmails((prev) =>
      prev.includes(email) ? prev.filter((e) => e !== email) : [...prev, email]
    );
  };

  // Toggle select all
  const handleToggleSelectAll = () => {
    if (selectedEmails.length === filteredLeads.length) {
      setSelectedEmails([]);
    } else {
      setSelectedEmails(filteredLeads.map((l: any) => l.email));
    }
  };

  // Clean contact name helper
  const cleanContactName = (name: string): string => {
    if (!name) return "there";
    return name.split(/\s*[\/\-]\s*/)[0].trim();
  };

  // Format date helper
  const formatDate = (dateStr: string): string => {
    if (!dateStr) return "recently";
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return "recently";
    return date.toLocaleDateString("en-US", {
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  };

  // Personalization mapping
  const personalizedPreview = useMemo(() => {
    if (!selectedLead) return { subject: "", body: "" };

    const tickerText = selectedLead.ticker || "N/A";
    const cleanName = cleanContactName(selectedLead.contact_person);
    const formattedFilingDate = formatDate(selectedLead.filing_date);

    const subject = subjectTemplate
      .replace(/{Company Name}/g, selectedLead.issuer_name)
      .replace(/{Ticker}/g, tickerText);

    const body = bodyTemplate
      .replace(/{Contact Name}/g, cleanName)
      .replace(/{Company Name}/g, selectedLead.issuer_name)
      .replace(/{Ticker}/g, tickerText)
      .replace(/{Filing Type}/g, selectedLead.form_type)
      .replace(/{Filing Date}/g, formattedFilingDate)
      .replace(/{News Update}/g, newsUpdate);

    return { subject, body };
  }, [selectedLead, subjectTemplate, bodyTemplate, newsUpdate]);

  // Handle Campaign Send (both dry run & live)
  const handleSendCampaign = async (isDryRun: boolean) => {
    if (selectedEmails.length === 0) {
      toast.error("Please select at least one lead to email.");
      return;
    }

    setIsSending(true);
    setSendResult(null);

    const activeLeads = leads.filter((l: any) => selectedEmails.includes(l.email));

    try {
      const response = await fetch("/api/outreach/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          templateSubject: subjectTemplate,
          templateBody: bodyTemplate.replace(/{News Update}/g, newsUpdate),
          leads: activeLeads,
          isDryRun
        })
      });

      const resData = await response.json();

      if (resData.success) {
        setSendResult({
          success: true,
          sentCount: resData.sentCount,
          failedCount: resData.failedCount,
          isDryRun
        });
        toast.success(
          isDryRun
            ? `Dry run simulation completed for ${resData.sentCount} leads!`
            : `Successfully launched campaign! Sent: ${resData.sentCount}, Failed: ${resData.failedCount}`
        );
        if (!isDryRun) {
          reloadLeads();
        }
      } else {
        toast.error(`Campaign execution failed: ${resData.error}`);
      }
    } catch (err: any) {
      console.error(err);
      toast.error("An unexpected error occurred while executing the campaign.");
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="p-8 text-[#E8ECF4]">
      {/* Header */}
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#E8ECF4] flex items-center gap-2">
            <Mail className="h-6 w-6 text-cyan-400" />
            Outreach Campaigns
          </h1>
          <p className="mt-1 text-sm text-[#8892A6]">
            Configure and dispatch bulk personalized email follow-ups to historical leads.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={() => handleSendCampaign(true)}
            disabled={isSending || leadsLoading}
            className="flex items-center gap-2 rounded-lg border border-[#1B2030] bg-[#0F1218] px-4 py-2 text-sm font-semibold text-[#8892A6] transition-all hover:bg-[#1B2030] hover:text-[#E8ECF4] disabled:opacity-50"
          >
            <Eye className="h-4 w-4" />
            Dry Run
          </button>
          <button
            onClick={() => handleSendCampaign(false)}
            disabled={isSending || leadsLoading}
            className="flex items-center gap-2 rounded-lg bg-cyan-400 px-4 py-2 text-sm font-semibold text-[#070a10] transition-all hover:bg-cyan-300 hover:shadow-lg hover:shadow-cyan-400/20 disabled:opacity-50"
          >
            <Send className="h-4 w-4" />
            {isSending ? "Sending..." : "Launch Live"}
          </button>
        </div>
      </div>

      {/* Main Grid */}
      <motion.div
        initial="hidden"
        animate="show"
        variants={{
          hidden: { opacity: 0 },
          show: { opacity: 1, transition: { staggerChildren: 0.1 } },
        }}
        className="grid grid-cols-1 gap-6 lg:grid-cols-3"
      >
        {/* Left Column: Template Editors */}
        <div className="space-y-6 lg:col-span-2">
          {/* Section: News & Updates */}
          <motion.div variants={item} className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-6">
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400/10 ring-1 ring-cyan-400/20">
                <Sparkles className="h-4 w-4 text-cyan-400" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#E8ECF4]">Rule 144 News & Updates</h3>
                <p className="text-xs text-[#8892A6]">Enter recent regulatory or market news to insert into the email body.</p>
              </div>
            </div>
            <textarea
              value={newsUpdate}
              onChange={(e) => setNewsUpdate(e.target.value)}
              placeholder="e.g. the SEC has proposed amendments to the Rule 144 safe harbor..."
              rows={4}
              className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] p-3 text-sm text-[#E8ECF4] placeholder-[#8892A6]/30 outline-none transition-colors focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/20"
            />
            <div className="mt-2 text-[10px] text-cyan-400/70 font-mono">
              Use variable {"{News Update}"} in the body template to inject this block.
            </div>
          </motion.div>

          {/* Section: Template Editing */}
          <motion.div variants={item} className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-6">
            <h3 className="text-sm font-semibold text-[#E8ECF4] mb-4">Email Templates</h3>
            <div className="space-y-4">
              <div>
                <label className="text-xs font-medium text-[#8892A6] block mb-1.5">Subject Template</label>
                <input
                  type="text"
                  value={subjectTemplate}
                  onChange={(e) => setSubjectTemplate(e.target.value)}
                  className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] px-3 py-2 text-sm text-[#E8ECF4] outline-none focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/20"
                />
              </div>
              <div>
                <label className="text-xs font-medium text-[#8892A6] block mb-1.5">Body Template</label>
                <textarea
                  value={bodyTemplate}
                  onChange={(e) => setBodyTemplate(e.target.value)}
                  rows={14}
                  className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] p-3 text-xs font-mono text-[#E8ECF4] outline-none focus:border-cyan-400/40 focus:ring-1 focus:ring-cyan-400/20"
                />
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2 text-[10px] text-[#8892A6] bg-[#070a10] p-3 rounded-lg border border-[#1B2030]">
              <span className="font-semibold uppercase tracking-wider text-cyan-400">Available Placeholders:</span>
              <code className="bg-[#1B2030] px-1 rounded text-[#E8ECF4]">{"{Contact Name}"}</code>
              <code className="bg-[#1B2030] px-1 rounded text-[#E8ECF4]">{"{Company Name}"}</code>
              <code className="bg-[#1B2030] px-1 rounded text-[#E8ECF4]">{"{Ticker}"}</code>
              <code className="bg-[#1B2030] px-1 rounded text-[#E8ECF4]">{"{Filing Type}"}</code>
              <code className="bg-[#1B2030] px-1 rounded text-[#E8ECF4]">{"{Filing Date}"}</code>
              <code className="bg-[#1B2030] px-1 rounded text-[#E8ECF4]">{"{News Update}"}</code>
            </div>
          </motion.div>
        </div>

        {/* Right Column: Leads List & Live Preview */}
        <div className="space-y-6">
          {/* Section: Leads Selection */}
          <motion.div variants={item} className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-6 max-h-[380px] flex flex-col">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-sm font-semibold text-[#E8ECF4]">Select Leads ({selectedEmails.length}/{filteredLeads.length})</h3>
              <button
                onClick={handleToggleSelectAll}
                className="text-xs text-cyan-400 hover:text-cyan-300 font-semibold cursor-pointer"
              >
                {selectedEmails.length === filteredLeads.length ? "Deselect All" : "Select All"}
              </button>
            </div>

            {/* Search Input */}
            <div className="mb-3 relative">
              <input
                type="text"
                placeholder="Search leads..."
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setSelectedLeadIndex(0);
                }}
                className="w-full rounded-lg border border-[#1B2030] bg-[#070a10] pl-9 pr-3 py-1.5 text-xs text-[#E8ECF4] placeholder-[#8892A6]/50 outline-none focus:border-cyan-400/40"
              />
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[#8892A6]/50" />
            </div>

            {/* Leads List Box */}
            <div className="flex-1 overflow-y-auto space-y-1.5 pr-1">
              {leadsLoading ? (
                <div className="flex items-center justify-center py-10 text-xs text-[#8892A6]">
                  <RefreshCw className="h-4 w-4 animate-spin text-cyan-400 mr-2" />
                  Loading leads database...
                </div>
              ) : filteredLeads.length === 0 ? (
                <div className="text-center py-10 text-xs text-[#8892A6]">No leads found matching query.</div>
              ) : (
                filteredLeads.map((lead: any, index: number) => {
                  const isChecked = selectedEmails.includes(lead.email);
                  const isSelectedForPreview = selectedLeadIndex === index;
                  return (
                    <div
                      key={lead.outreach_id}
                      onClick={() => setSelectedLeadIndex(index)}
                      className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer transition-all ${
                        isSelectedForPreview
                          ? "border-cyan-400 bg-cyan-400/5"
                          : "border-[#1B2030] bg-[#070a10] hover:border-[#2A3050]"
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => handleToggleSelect(lead.email)}
                        onClick={(e) => e.stopPropagation()}
                        className="rounded border-[#1B2030] bg-[#070a10] text-cyan-400 focus:ring-0 cursor-pointer h-3.5 w-3.5"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-[#E8ECF4] truncate">{cleanContactName(lead.contact_person)}</p>
                        <p className="text-[10px] text-[#8892A6] truncate">{lead.issuer_name}</p>
                      </div>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-[#1B2030] text-[#8892A6]">
                        {lead.ticker || "OTC"}
                      </span>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>

          {/* Section: Live Preview */}
          <motion.div variants={item} className="rounded-xl border border-[#1B2030] bg-[#0F1218] p-6 flex flex-col h-[400px]">
            <h3 className="text-sm font-semibold text-[#E8ECF4] mb-3 flex items-center gap-1.5">
              <Eye className="h-4 w-4 text-cyan-400" />
              Live Personalization Preview
            </h3>

            {selectedLead ? (
              <div className="flex-1 flex flex-col bg-[#070a10] p-4 rounded-lg border border-[#1B2030] overflow-hidden text-xs">
                <div className="border-b border-[#1B2030] pb-2 mb-3">
                  <div className="text-[10px] text-[#8892A6] font-semibold uppercase tracking-wider">Recipient:</div>
                  <div className="text-[#E8ECF4] font-medium">{selectedLead.email}</div>
                  <div className="text-[10px] text-[#8892A6] mt-1 font-semibold uppercase tracking-wider">Subject:</div>
                  <div className="text-cyan-400 font-semibold">{personalizedPreview.subject}</div>
                </div>
                <div className="flex-1 overflow-y-auto font-mono text-[10px] text-[#8892A6] leading-relaxed whitespace-pre-wrap">
                  {personalizedPreview.body}
                </div>
              </div>
            ) : (
              <div className="flex-1 flex items-center justify-center border border-[#1B2030] bg-[#070a10] rounded-lg text-xs text-[#8892A6]">
                Select a lead to see a personalized preview.
              </div>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* Sending Dialog Status Callout */}
      <AnimatePresence>
        {sendResult && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-6 right-6 z-50 max-w-sm rounded-xl border border-emerald-500 bg-[#0F1218] p-5 shadow-2xl shadow-emerald-500/10"
          >
            <div className="flex items-start gap-3">
              <CheckCircle className="h-5 w-5 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-[#E8ECF4]">
                  {sendResult.isDryRun ? "Dry Run Completed" : "Campaign Dispatched!"}
                </h4>
                <p className="text-xs text-[#8892A6] mt-1">
                  Emails processed: <strong className="text-emerald-400">{sendResult.sentCount}</strong>.
                  {sendResult.failedCount > 0 && (
                    <> Failures: <strong className="text-rose-400">{sendResult.failedCount}</strong>.</>
                  )}
                </p>
                <div className="mt-3 flex gap-2">
                  <button
                    onClick={() => setSendResult(null)}
                    className="text-[10px] font-semibold uppercase tracking-wider text-emerald-400 hover:text-emerald-300 cursor-pointer"
                  >
                    Dismiss
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
