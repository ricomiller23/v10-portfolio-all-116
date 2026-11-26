import Link from "next/link";
import { notFound } from "next/navigation";
import { dealroomStore } from "@/lib/db/store";
import { 
  FolderLock, 
  FileText, 
  Download, 
  ExternalLink, 
  ShieldAlert, 
  Clock, 
  CheckCircle2, 
  ShieldCheck,
  AlertTriangle,
  Lock
} from "lucide-react";

export const dynamic = "force-dynamic";

export default async function TrackedPackagePortalPage({ params }: { params: Promise<{ token: string }> }) {
  const { token } = await params;
  const send = dealroomStore.getSendByToken(token);
  
  if (!send) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-red-100 text-red-600 flex items-center justify-center mx-auto">
          <ShieldAlert className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-[#1D1D1F]">Invalid or Expired Deal Room Link</h1>
        <p className="text-xs text-[#6E6E73] leading-relaxed">
          The requested package link token does not exist or has expired. Please contact the investment lead for updated access.
        </p>
        <Link
          href="/"
          className="inline-block px-4 py-2 rounded-xl text-xs font-bold bg-[#0071E3] text-white hover:bg-[#0071E3]/90"
        >
          Return to Overview
        </Link>
      </div>
    );
  }

  // Check if revoked
  if (send.revokedAt) {
    return (
      <div className="max-w-md mx-auto my-16 bg-white p-8 rounded-2xl border border-slate-200 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center mx-auto">
          <Lock className="w-6 h-6" />
        </div>
        <h1 className="text-xl font-bold text-[#1D1D1F]">Access Link Revoked</h1>
        <p className="text-xs text-[#6E6E73] leading-relaxed">
          Access to this diligence bundle ({send.packageName}) was revoked by management. If you require refreshed materials, submit a request below.
        </p>
        <form action="/api/access/request" method="POST" className="pt-2 space-y-2">
          <input type="hidden" name="token" value={send.token} />
          <input 
            type="email" 
            name="email" 
            defaultValue={send.contactEmail} 
            placeholder="Your Email"
            className="w-full px-3 py-2 border rounded-lg text-xs" 
            required 
          />
          <button type="submit" className="w-full py-2 bg-[#1D1D1F] text-white text-xs font-bold rounded-lg hover:bg-slate-800">
            Request Updated Access Package
          </button>
        </form>
      </div>
    );
  }

  // Log open event
  dealroomStore.logAccessEvent(send.id, "open", `/p/${send.token}`);

  const allDocs = dealroomStore.getDocuments();
  const packageDocs = allDocs.filter(d => send.documentCodes.includes(d.code));

  return (
    <div className="space-y-8 max-w-4xl mx-auto animate-in fade-in duration-300">
      {/* Recipient Security Watermark Banner */}
      {send.watermark && (
        <div className="bg-slate-900 text-slate-300 px-4 py-2.5 rounded-xl border border-slate-800 text-[11px] flex flex-col sm:flex-row items-center justify-between gap-2 shadow-xs">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Confidential Diligence Bundle Prepared For: <strong>{send.contactEmail}</strong></span>
          </div>
          <span className="mono-nums text-[10px] text-slate-400">
            Expires: {new Date(send.expiresAt).toLocaleDateString()} &bull; Token Verified
          </span>
        </div>
      )}

      {/* Package Header */}
      <div className="bg-white rounded-2xl border border-[#D2D2D7]/70 p-6 sm:p-8 shadow-xs space-y-4">
        <div>
          <span className="text-xs uppercase font-bold tracking-widest text-[#0071E3]">
            AUTHORIZED DILIGENCE PACKAGE
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-[#1D1D1F] tracking-tight mt-1">
            {send.packageName}
          </h1>
          <p className="text-xs text-[#6E6E73] mt-1">
            Issued by {send.sentBy} on {new Date(send.sentAt).toLocaleDateString()}. Access permissions include {send.documentCodes.length} certified diligence documents.
          </p>
        </div>

        {/* Included Artifacts List */}
        <div className="border-t border-slate-100 pt-4 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-[#6E6E73]">
            Included Diligence Documents ({packageDocs.length})
          </div>

          <div className="divide-y divide-slate-100 text-xs">
            {packageDocs.map((doc) => {
              const currentVer = doc.versions.find(v => v.isCurrent) || doc.versions[0];
              return (
                <div key={doc.code} className="py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 px-2 rounded-xl">
                  <div className="flex items-start gap-3">
                    <span className="mono-nums font-bold text-[#0071E3] bg-blue-50 px-2 py-0.5 rounded border border-blue-200">
                      {doc.code}
                    </span>
                    <div>
                      <div className="font-bold text-[#1D1D1F]">{doc.title}</div>
                      <div className="text-[11px] text-[#6E6E73]">{doc.description}</div>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <Link
                      href={`/documents/${doc.code}`}
                      className="px-3 py-1.5 rounded-lg text-xs font-bold bg-[#0071E3] text-white hover:bg-[#0071E3]/90 flex items-center gap-1 shadow-xs"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      View
                    </Link>
                    {send.allowDownloads && currentVer && (
                      <a
                        href={`/api/docs/${doc.code}?download=true`}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 hover:bg-slate-200 text-[#1D1D1F] flex items-center gap-1"
                      >
                        <Download className="w-3.5 h-3.5" />
                        PDF
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Quick Action Links to Core Pages */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <Link
          href="/executive-summary"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0071E3] transition-colors shadow-xs"
        >
          <div className="font-bold text-[#1D1D1F]">Executive Summary &rarr;</div>
          <div className="text-[#6E6E73] text-[11px] mt-0.5">Full corporate opportunity briefing</div>
        </Link>
        <Link
          href="/product"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0071E3] transition-colors shadow-xs"
        >
          <div className="font-bold text-[#1D1D1F]">InstaMed Clinical Trial &rarr;</div>
          <div className="text-[#6E6E73] text-[11px] mt-0.5">2025 double-blind Tmax data</div>
        </Link>
        <Link
          href="/raise"
          className="p-4 rounded-xl bg-white border border-slate-200 hover:border-[#0071E3] transition-colors shadow-xs"
        >
          <div className="font-bold text-[#1D1D1F]">Convertible Note Terms &rarr;</div>
          <div className="text-[#6E6E73] text-[11px] mt-0.5">Use of proceeds & calculator</div>
        </Link>
      </div>
    </div>
  );
}
