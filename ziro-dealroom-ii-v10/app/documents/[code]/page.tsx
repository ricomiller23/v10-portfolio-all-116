import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { dealroomStore } from "@/lib/db/store";
import { 
  ArrowLeft, 
  Download, 
  ExternalLink, 
  FileText, 
  CheckCircle2, 
  ShieldCheck, 
  History, 
  Mail,
  FileSpreadsheet,
  FileCheck,
  Presentation
} from "lucide-react";
import fs from "fs";
import path from "path";

export default async function DocumentDetailPage({
  params
}: {
  params: Promise<{ code: string }>;
}) {
  const { code } = await params;
  const doc = dealroomStore.getDocumentByCode(code.toUpperCase());
  if (!doc) notFound();

  const currentVer = doc.versions.find(v => v.isCurrent) || doc.versions[0];
  const fileName = currentVer?.fileName || "";
  const ext = path.extname(fileName).toLowerCase();

  let mdContent = "";
  if (ext === ".md") {
    try {
      const p = path.join(process.cwd(), "public", "docs", fileName);
      if (fs.existsSync(p)) {
        mdContent = fs.readFileSync(p, "utf-8");
      }
    } catch {}
  }

  const encodedFileUrl = `/docs/${encodeURIComponent(fileName)}`;

  return (
    <div className="space-y-8 max-w-5xl mx-auto animate-in fade-in duration-300 pb-16">
      {/* Back button */}
      <div>
        <Link
          href="/documents"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0071E3] hover:underline"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Documents Hub
        </Link>
      </div>

      {/* Header */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <span className="mono-nums text-lg font-black text-[#0071E3] bg-blue-50 px-3 py-1.5 rounded-lg border border-blue-200">
              {doc.code}
            </span>
            <div>
              <h1 className="text-xl sm:text-2xl font-black text-[#1D1D1F] tracking-tight">
                {doc.title}
              </h1>
              <div className="text-xs text-[#6E6E73] mt-0.5">
                Topic: <span className="font-semibold text-[#1D1D1F]">{doc.topic}</span> &bull; {doc.description}
              </div>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full text-xs font-bold uppercase shrink-0 bg-emerald-100 text-emerald-800 border border-emerald-200">
            {doc.status.replace("_", " ")}
          </span>
        </div>

        {/* Current Version Card */}
        {currentVer && (
          <div className="p-5 rounded-xl bg-slate-50 border border-slate-200 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-wider text-[#6E6E73] flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-600" />
                  Certified Master Release &bull; Version {currentVer.version}.0
                </div>
                <div className="font-bold text-sm text-[#1D1D1F] mt-1">
                  {currentVer.fileName}
                </div>
                <div className="text-[11px] text-[#6E6E73] mt-0.5">
                  {(currentVer.size / 1024).toFixed(0)} KB &bull; Uploaded {new Date(currentVer.uploadedAt).toLocaleDateString()} by {currentVer.uploadedBy}
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={encodedFileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-2 rounded-lg text-xs font-bold bg-[#0071E3] text-white hover:bg-blue-600 transition-all flex items-center gap-1.5 shadow-xs"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open in New Tab
                </a>
                <a
                  href={encodedFileUrl}
                  download={currentVer.fileName}
                  className="px-3 py-2 rounded-lg text-xs font-bold bg-white text-[#1D1D1F] border border-slate-300 hover:bg-slate-50 transition-all flex items-center gap-1.5 shadow-xs"
                >
                  <Download className="w-3.5 h-3.5" />
                  Download File
                </a>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-200 text-[11px] text-[#6E6E73] flex flex-col sm:flex-row sm:items-center justify-between gap-1">
              <div>
                <strong>Change Note:</strong> {currentVer.changeNote}
              </div>
              <div className="mono-nums text-slate-400 truncate max-w-sm">
                SHA-256: {currentVer.sha256}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Embedded Viewer by File Type */}
      {ext === ".pdf" && (
        <section className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs space-y-0">
          <div className="p-4 bg-slate-900 text-white flex items-center justify-between text-xs">
            <span className="font-bold flex items-center gap-2">
              <FileText className="w-4 h-4 text-blue-400" />
              Interactive PDF Document Viewer &bull; {currentVer?.fileName}
            </span>
            <div className="flex items-center gap-3">
              <a 
                href={encodedFileUrl} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="text-xs text-blue-300 hover:text-white underline font-medium"
              >
                Fullscreen View &rarr;
              </a>
            </div>
          </div>
          <div className="w-full h-[850px] bg-slate-100">
            <iframe
              src={encodedFileUrl}
              className="w-full h-full border-0"
              title={doc.title}
            />
          </div>
        </section>
      )}

      {ext === ".md" && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0071E3]" />
              Markdown Transcript & Document Content
            </h2>
            <span className="text-[10px] uppercase font-bold text-slate-400">
              Verified Transcript
            </span>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200 font-mono text-xs text-[#1E293B] space-y-3 leading-relaxed whitespace-pre-wrap">
            {mdContent || `# ${doc.title} (${doc.code})

Official document artifact for ZIRO Health deal room.
Topic: ${doc.topic}
Description: ${doc.description}`}
          </div>
        </section>
      )}

      {(ext === ".xlsx" || ext === ".xls") && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-emerald-600" />
              Financial Model & Sensitivity Analysis Workbook
            </h2>
            <span className="text-[10px] uppercase font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
              Microsoft Excel (.xlsx)
            </span>
          </div>

          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs text-slate-700">
            <div className="font-bold text-sm text-[#1D1D1F]">
              Workbook Overview: {currentVer?.fileName}
            </div>
            <p className="leading-relaxed">
              This master financial workbook models the 5-year subscriber ramp for the UK and Ireland home blood testing and sublingual peptide delivery subscription business, cash-flow projections, gross margin dynamics, and capital runway.
            </p>
            <div className="pt-3">
              <a
                href={encodedFileUrl}
                download={currentVer?.fileName}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl text-xs shadow-xs"
              >
                <Download className="w-4 h-4" />
                Download Complete Workbook (.xlsx)
              </a>
            </div>
          </div>
        </section>
      )}

      {ext === ".docx" && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
              <FileCheck className="w-5 h-5 text-blue-600" />
              Definitive Legal Agreement Document
            </h2>
            <span className="text-[10px] uppercase font-bold text-blue-700 bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
              Microsoft Word (.docx)
            </span>
          </div>

          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs text-slate-700">
            <div className="font-bold text-sm text-[#1D1D1F]">
              Definitive Document: {currentVer?.fileName}
            </div>
            <p className="leading-relaxed">
              This document contains the execution version of the Convertible Promissory Note form governing the $1,000,000 convertible note bridge offering, including conversion discounts, maturity provisions, and corporate restructuring guarantees.
            </p>
            <div className="pt-3">
              <a
                href={encodedFileUrl}
                download={currentVer?.fileName}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0071E3] hover:bg-blue-600 text-white font-bold rounded-xl text-xs shadow-xs"
              >
                <Download className="w-4 h-4" />
                Download Agreement (.docx)
              </a>
            </div>
          </div>
        </section>
      )}

      {ext === ".pptx" && (
        <section className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-xs space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
              <Presentation className="w-5 h-5 text-amber-600" />
              Executive Slide Master & Keynote Deck
            </h2>
            <span className="text-[10px] uppercase font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
              PowerPoint (.pptx)
            </span>
          </div>

          <div className="p-6 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs text-slate-700">
            <div className="font-bold text-sm text-[#1D1D1F]">
              Presentation Slides: {currentVer?.fileName}
            </div>
            <p className="leading-relaxed">
              Fully editable presentation deck containing corporate restructuring roadmap, team bios, clinical absorption diagrams, and financial highlights.
            </p>
            <div className="pt-3">
              <a
                href={encodedFileUrl}
                download={currentVer?.fileName}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl text-xs shadow-xs"
              >
                <Download className="w-4 h-4" />
                Download Presentation (.pptx)
              </a>
            </div>
          </div>
        </section>
      )}

      {/* Version History */}
      <section className="bg-white rounded-2xl border border-slate-200 p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3">
          <h2 className="text-base font-bold text-[#1D1D1F] flex items-center gap-2">
            <History className="w-4 h-4 text-[#6E6E73]" />
            Version History & Audit Log
          </h2>
          <span className="text-[10px] text-slate-400">
            Certified Chain of Custody
          </span>
        </div>

        <div className="divide-y divide-slate-100 text-xs">
          {doc.versions.map((ver) => (
            <div key={ver.id} className="py-2.5 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="font-bold text-[#1D1D1F] flex items-center gap-2">
                  <span>Version {ver.version}.0</span>
                  {ver.isCurrent && (
                    <span className="text-[9px] font-bold px-1.5 py-0.2 rounded bg-emerald-100 text-emerald-800">
                      CURRENT
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-[#6E6E73]">
                  {ver.changeNote} &bull; {new Date(ver.uploadedAt).toLocaleString()} by {ver.uploadedBy}
                </div>
              </div>
              <div className="text-right">
                <span className="mono-nums text-[10px] text-slate-400">
                  {ver.sha256.slice(0, 16)}...
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Question Router Contact */}
      <div className="p-4 rounded-xl bg-slate-900 text-white flex items-center justify-between text-xs">
        <div>
          <span className="font-bold text-amber-400 block">Questions regarding {doc.code}?</span>
          <span className="text-slate-300 text-[11px]">Direct questions to executive lead: Kelly Kirchhoff (kelly@zirohealth.com) or Chairman Gareth Sheridan</span>
        </div>
        <a
          href="mailto:kelly@zirohealth.com"
          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold flex items-center gap-1.5"
        >
          <Mail className="w-3.5 h-3.5 text-blue-400" />
          Email Lead
        </a>
      </div>
    </div>
  );
}
