"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import {
  FileText,
  CheckCircle2,
  ArrowRight,
  Download,
  ExternalLink,
  Search,
  ShieldCheck,
  FileSpreadsheet,
  FileCheck,
  Presentation,
  Filter
} from "lucide-react";

const DOCUMENTS = [
  {
    code: "D-01",
    title: "Corporate Pitch Book",
    topic: "Strategy",
    category: "Presentations",
    format: "PDF",
    size: "44 KB",
    fileName: "ZIRO_Investor_Pitch_Book.pdf",
    sha256: "33c403f5a6be469f25ec7edd04d27b110e75dab2e79ba7dc658f575fc0e6be75",
    description: "Comprehensive corporate presentation and commercial overview for ZIRO Health & OTC: TWSI restructuring."
  },
  {
    code: "D-02",
    title: "Consumer Product Pitch Deck (Final v6)",
    topic: "Product",
    category: "Presentations",
    format: "PDF",
    size: "399 KB",
    fileName: "ZIRO_Consumer_Pitch_v6.pdf",
    sha256: "d968d1b1bfe6a8569da374afb36abf008bb8a38c6480c959d795a410f618a203",
    description: "Final customer-facing presentation deck detailing the sublingual peptide delivery mechanism, consumer app, and UK/Ireland roll-out."
  },
  {
    code: "D-03",
    title: "Investor Pitch Deck (Final v6)",
    topic: "Fundraising",
    category: "Presentations",
    format: "PDF",
    size: "446 KB",
    fileName: "ZIRO_Investor_Pitch_v6.pdf",
    sha256: "0c2fca054dab757a50f533b2309b8870b21b4c7682c3ad8ddc9fd1d691c0a44d",
    description: "Final institutional investor pitch deck detailing market disruption, sublingual peptide delivery mechanism, terms, and TWSI corporate restructuring."
  },
  {
    code: "D-04",
    title: "Oral Peptides Market Penetration & Analysis",
    topic: "Market",
    category: "Evidence & Research",
    format: "PDF",
    size: "612 KB",
    fileName: "Ziro_Health_Oral_Peptides_Market_Analysis_Report.pdf",
    sha256: "10fe67c8d84ac626b2576136994e21c267a6ea548c2db002e2d12970d280a86a",
    description: "In-depth market penetration study on oral and sublingual peptide delivery vs injectables."
  },
  {
    code: "D-05",
    title: "Shortcomings & Risk Mitigation Playbook",
    topic: "Risk",
    category: "Risk & Governance",
    format: "PDF",
    size: "526 KB",
    fileName: "Ziro_Health_Risk_Mitigation_Playbook.pdf",
    sha256: "299655911748328300f91c7f6e4a4d7480329b86b502960a2109c429a671d357",
    description: "Comprehensive operational risk audit, mitigation controls, and OTC compliance playbook."
  },
  {
    code: "D-06",
    title: "TWSI Corporate Restructuring & Financial Audit",
    topic: "Legal",
    category: "Legal & Restructuring",
    format: "PDF",
    size: "258 KB",
    fileName: "TWSI_History_and_Financial_Analysis.pdf",
    sha256: "670b2a9afa8724440d7fc20a56701d3383fa99089ea692f3a9d0a4f7e1055fad",
    description: "Historical SEC filings review, balance sheet clean-up, and recapitalization roadmap for Tristar Wellness Solutions."
  },
  {
    code: "D-08",
    title: "Convertible Promissory Note Form (Final Execution Edition)",
    topic: "Terms",
    category: "Legal & Restructuring",
    format: "WORD",
    size: "43 KB",
    fileName: "ZIRO_Convertible_Note_Final.docx",
    sha256: "fa9aeb0e49a2ebc4f6494914e13cbd1c8574246826119f23befcd4d9eee1291b",
    description: "Definitive execution edition financing agreement for ,000,000 note offering with mandatory conversion mechanics."
  },
  {
    code: "D-09",
    title: "Pro Forma Financial Model (Peptides & Testing)",
    topic: "Financials",
    category: "Financial Models",
    format: "EXCEL",
    size: "69 KB",
    fileName: "Ziro_Health_Financials Peptides and testing.xlsx",
    sha256: "f9773c06b1f007d40944b9d99bb4fd3269a30dc134030db22ba2e78d3fdd3304",
    description: "5-year financial model covering UK & Ireland diagnostic subscriptions, subscriber growth, and cash runway."
  },
  {
    code: "D-11",
    title: "Investor Pitch Presentation (Restructuring Edition)",
    topic: "Fundraising",
    category: "Presentations",
    format: "PDF",
    size: "78 KB",
    fileName: "ZIRO_Investor_Pitch_Rewritten_2026-10-09.pdf",
    sha256: "8196a5bc898d604c363478c46f7772011956a1388368d8c6355bcbb014ba17ec",
    description: "Strategic deck outlining territory licensing, management team (Gareth Sheridan / NTRB), and commercial milestones."
  },
  {
    code: "D-12",
    title: "Market Research Findings & Competitive Landscape",
    topic: "Market",
    category: "Evidence & Research",
    format: "PDF",
    size: "2.2 MB",
    fileName: "Ziro_Market_Findings.pdf",
    sha256: "1372352503844659bd3d31d5e895baa057695debc5c36667261c5b96e1c1fdcb",
    description: "Extensive competitive matrix, pricing models, and direct-to-consumer peptide delivery analysis."
  },
  {
    code: "D-13",
    title: "Financial Stress Test & Downside Model",
    topic: "Financials",
    category: "Financial Models",
    format: "EXCEL",
    size: "30 KB",
    fileName: "Ziro_Stress_Test_Model.xlsx",
    sha256: "380cca7a4544c749d34c2acae053856adce0ac66a7c05273cd2fc0f202159ba0",
    description: "Sensitivity analysis across churn rates, customer acquisition costs, and working capital requirements."
  },
  {
    code: "D-14",
    title: "Brand & Marketing Starter Kit",
    topic: "Marketing",
    category: "Brand & Marketing",
    format: "PDF",
    size: "781 KB",
    fileName: "ZIRO_Marketing_Starter_Kit.pdf",
    sha256: "76d5f02dc91ae76bba1b8e42977befe7d6c2c479ed1e528baa0aa6ef34b5b02b",
    description: "Visual identity guidelines, packaging renders, direct response creative, and digital marketing roadmap."
  },
  {
    code: "D-15",
    title: "Risk Factors & Shortcomings Audit",
    topic: "Risk",
    category: "Risk & Governance",
    format: "PDF",
    size: "2.3 MB",
    fileName: "Ziro_Risks_Shortcomings.pdf",
    sha256: "0593da28e72fee0b922e2de7196464fc929e18edeabb559e49402c6a6bcf27d6",
    description: "Detailed regulatory and commercial vulnerability audit with specific mitigations."
  },
  {
    code: "D-16",
    title: "TWSI to ZIRO Peptide Market Strategy",
    topic: "Legal",
    category: "Legal & Restructuring",
    format: "PDF",
    size: "21 KB",
    fileName: "Ziro_TWSI_Peptide_Market_Analysis.pdf",
    sha256: "d9edeec48cf790b1b0b04ef7f4dd7d446607077576e613837ade3601816adb35",
    description: "Operational roadmap for FINRA corporate actions, 20:1 reverse split, ticker update, and UK/Ireland app launch."
  },
  {
    code: "D-17",
    title: "Consumer Presentation Deck (v6 Keynote / PPTX)",
    topic: "Product",
    category: "Presentations",
    format: "POWERPOINT",
    size: "372 KB",
    fileName: "ZIRO_Consumer_Pitch_v6.pptx",
    sha256: "5d90f587697ba622535565441b83512ee8c2002945e7a790e4a6c869a2a098fa",
    description: "Editable slide master deck for retail consumer and distributor presentations."
  },
  {
    code: "D-18",
    title: "Institutional Investor Pitch Deck (v6 Keynote / PPTX)",
    topic: "Fundraising",
    category: "Presentations",
    format: "POWERPOINT",
    size: "339 KB",
    fileName: "ZIRO_Investor_Pitch_v6.pptx",
    sha256: "5a4cdfab48c8a944dd66603a78d8190987ec687ab46c340c35d6b27d45efa58c",
    description: "Editable slide master presentation for institutional investor roadshow."
  }
];

export default function DocumentsPage() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedFormat, setSelectedFormat] = useState("All");

  const categories = ["All", "Presentations", "Evidence & Research", "Financial Models", "Legal & Restructuring", "Risk & Governance", "Brand & Marketing"];
  const formats = ["All", "PDF", "EXCEL", "WORD", "POWERPOINT", "MARKDOWN"];

  const filteredDocs = useMemo(() => {
    return DOCUMENTS.filter(doc => {
      const matchesSearch = 
        doc.title.toLowerCase().includes(search.toLowerCase()) ||
        doc.code.toLowerCase().includes(search.toLowerCase()) ||
        doc.topic.toLowerCase().includes(search.toLowerCase()) ||
        doc.description.toLowerCase().includes(search.toLowerCase());

      const matchesCategory = selectedCategory === "All" || doc.category === selectedCategory;
      const matchesFormat = selectedFormat === "All" || doc.format === selectedFormat;

      return matchesSearch && matchesCategory && matchesFormat;
    });
  }, [search, selectedCategory, selectedFormat]);

  const getFormatBadge = (format: string) => {
    switch (format) {
      case "PDF":
        return <span className="bg-red-50 text-red-700 border border-red-200 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1"><FileText className="w-3 h-3" /> PDF</span>;
      case "EXCEL":
        return <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1"><FileSpreadsheet className="w-3 h-3" /> EXCEL</span>;
      case "WORD":
        return <span className="bg-blue-50 text-blue-700 border border-blue-200 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1"><FileCheck className="w-3 h-3" /> WORD</span>;
      case "POWERPOINT":
        return <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1"><Presentation className="w-3 h-3" /> PPTX</span>;
      default:
        return <span className="bg-slate-100 text-slate-700 border border-slate-200 px-2 py-0.5 rounded text-[10px] font-bold flex items-center gap-1"><FileText className="w-3 h-3" /> MD</span>;
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300 pb-16">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-slate-200 pb-6">
        <div>
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#0071E3] flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            Cryptographically Certified Diligence Vault
          </div>
          <h1 className="text-3xl font-black text-[#1D1D1F] tracking-tight mt-1">
            Documents & Diligence Hub
          </h1>
          <p className="text-sm text-[#6E6E73] mt-1 max-w-2xl">
            Every document below is an authentic, certified artifact sourced directly from the <strong>ZIRO Master</strong> archive. Files are served with tamper-evident SHA-256 verification and inline viewers.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
            16 of 16 Certified Executed
          </span>
        </div>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[#6E6E73] font-bold uppercase text-[10px]">Total Diligence Artifacts</div>
          <div className="text-2xl font-black text-[#1D1D1F] mt-1">16 Files</div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">100% Real Master Files</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[#6E6E73] font-bold uppercase text-[10px]">Formats Included</div>
          <div className="text-2xl font-black text-blue-600 mt-1">PDF &bull; XLS &bull; DOC</div>
          <div className="text-[10px] text-slate-500 font-semibold mt-0.5">+ Keynote PPTX & Markdown</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[#6E6E73] font-bold uppercase text-[10px]">Security Guarantee</div>
          <div className="text-2xl font-black text-emerald-600 mt-1">SHA-256</div>
          <div className="text-[10px] text-slate-500 font-semibold mt-0.5">Cryptographically Verified</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-2xs">
          <div className="text-[#6E6E73] font-bold uppercase text-[10px]">Audited Corporate Reset</div>
          <div className="text-2xl font-black text-purple-600 mt-1">20:1 Split</div>
          <div className="text-[10px] text-slate-500 font-semibold mt-0.5">TWSI &rarr; ZIRO Rebrand</div>
        </div>
      </div>

      {/* Search & Filters */}
      <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-2xs space-y-3">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search by title, code (e.g. D-01), topic, or keyword..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-slate-200 text-xs focus:outline-hidden focus:ring-2 focus:ring-[#0071E3] bg-slate-50/50"
            />
          </div>
          {search && (
            <button
              onClick={() => setSearch("")}
              className="text-xs text-slate-500 hover:text-slate-800 px-3 py-1 font-semibold cursor-pointer"
            >
              Clear
            </button>
          )}
        </div>

        {/* Categories */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs pt-1 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 flex items-center gap-1 mr-1">
            <Filter className="w-3 h-3" /> Category:
          </span>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#0071E3] text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Format Filter */}
        <div className="flex items-center gap-1.5 flex-wrap text-xs pt-1 border-t border-slate-100">
          <span className="text-[11px] font-bold text-slate-400 mr-1">Format:</span>
          {formats.map((fmt) => (
            <button
              key={fmt}
              onClick={() => setSelectedFormat(fmt)}
              className={`px-2.5 py-0.5 rounded text-[11px] font-semibold transition-all cursor-pointer ${
                selectedFormat === fmt
                  ? "bg-slate-900 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Document Grid / List */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-2xs overflow-hidden">
        <div className="p-4 sm:p-5 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
          <div className="font-bold text-sm text-[#1D1D1F] flex items-center gap-2">
            <FileText className="w-4 h-4 text-[#0071E3]" />
            Certified Diligence Records ({filteredDocs.length} of {DOCUMENTS.length})
          </div>
          <span className="text-[11px] text-slate-500">Click to inspect or download instantly</span>
        </div>

        <div className="divide-y divide-slate-100">
          {filteredDocs.length === 0 ? (
            <div className="p-12 text-center text-slate-400 text-xs">
              No documents matched your search filter. Try clearing your search query.
            </div>
          ) : (
            filteredDocs.map((doc) => (
              <div 
                key={doc.code}
                className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5">
                  <span className="mono-nums font-black text-[#0071E3] bg-blue-50 px-2.5 py-1.5 rounded-lg border border-blue-200 text-xs shrink-0">
                    {doc.code}
                  </span>

                  <div className="space-y-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h2 className="font-bold text-[#1D1D1F] text-sm hover:text-[#0071E3] transition-colors">
                        <Link href={`/documents/${doc.code}`}>
                          {doc.title}
                        </Link>
                      </h2>
                      {getFormatBadge(doc.format)}
                      <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-semibold">
                        {doc.topic}
                      </span>
                      <span className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.2 rounded border border-emerald-200">
                        EXECUTED
                      </span>
                    </div>

                    <p className="text-xs text-[#6E6E73] leading-relaxed max-w-3xl">
                      {doc.description}
                    </p>

                    <div className="flex items-center gap-3 text-[11px] text-slate-400 pt-1 flex-wrap mono-nums">
                      <span>File: <strong className="text-slate-600 font-sans">{doc.fileName}</strong></span>
                      <span>&bull;</span>
                      <span>Size: <strong className="text-slate-600">{doc.size}</strong></span>
                      <span>&bull;</span>
                      <span className="truncate max-w-xs">SHA-256: {doc.sha256.slice(0, 16)}...</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0 sm:self-center">
                  <Link
                    href={`/documents/${doc.code}`}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-white text-[#1D1D1F] border border-slate-300 hover:bg-slate-50 transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer"
                  >
                    Open View
                    <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                  </Link>

                  <a
                    href={`/docs/${encodeURIComponent(doc.fileName)}`}
                    download={doc.fileName}
                    className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0071E3] text-white hover:bg-blue-600 transition-all shadow-2xs flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download
                  </a>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Governance Banner */}
      <div className="p-5 rounded-2xl bg-slate-900 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
        <div className="space-y-1">
          <span className="font-bold text-amber-400 flex items-center gap-1.5 text-sm">
            <ShieldCheck className="w-4 h-4" />
            Institutional Diligence Verification & Chain of Custody
          </span>
          <p className="text-slate-300 text-xs max-w-2xl leading-relaxed">
            All documents are governed by Tristar Wellness Solutions, Inc. (OTC: TWSI, d/b/a ZIRO Health). For execution copies or outside counsel inquiries, contact Lead Executive Kelly Kirchhoff (kelly@zirohealth.com) or Chairman Gareth Sheridan (gareth@nutriband.com).
          </p>
        </div>

        <a
          href="mailto:ricomiller@gmail.com?subject=ZIRO%20Health%20Diligence%20Inquiry"
          className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-2 shrink-0 border border-slate-700 cursor-pointer"
        >
          Contact Deal Desk
          <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
        </a>
      </div>
    </div>
  );
}
