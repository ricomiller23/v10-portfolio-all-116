import Link from "next/link";
import { notFound } from "next/navigation";
import { FALLBACK_FIRES } from "@/lib/fallback-data";
import { ArrowLeft, ExternalLink } from "lucide-react";

export default function FireDetailPage({ params }: { params: { id: string } }) {
  const fire = FALLBACK_FIRES.find((f) => f.id === params.id || f.slug === params.id);
  if (!fire) notFound();

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center text-xs font-mono text-brand hover:underline">
        <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Fireline Board
      </Link>

      <div className="bg-white border border-border rounded-lg p-6">
        <div className="flex flex-wrap items-center gap-2 mb-2">
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-amber-50 text-amber-800 border border-amber-200">
            Seed
          </span>
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 text-slate-800 border border-slate-200">
            {fire.country} • {fire.admin1}
          </span>
          <span className="px-2 py-0.5 rounded text-xs font-mono bg-blue-50 text-brand border border-blue-200">
            {fire.agency}
          </span>
        </div>
        <h1 className="text-2xl font-display font-extrabold text-text">{fire.name}</h1>
        <p className="text-xs text-text-muted mt-1 font-mono">
          Status: {fire.status.toUpperCase()} • Containment: {fire.containmentPercent}% • Cause: {fire.cause}
        </p>
      </div>

      <div className="bg-white border border-border rounded-lg p-6">
        <h2 className="text-base font-display font-bold text-text mb-2">Burned Area Revision History</h2>
        <p className="text-xs text-text-muted mb-4 font-mono">
          Estimates for active fires revise repeatedly as mapping flights and perimeter surveys conclude. Prior estimates are preserved append-only.
        </p>

        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-border text-xs font-mono">
            <thead>
              <tr className="bg-bg-subtle text-left text-text-muted">
                <th className="px-4 py-3">Authority / Source</th>
                <th className="px-4 py-3">As of Date</th>
                <th className="px-4 py-3">Published Area & Unit</th>
                <th className="px-4 py-3">Canonical (Hectares)</th>
                <th className="px-4 py-3">Method</th>
                <th className="px-4 py-3">Provisional?</th>
                <th className="px-4 py-3">Citation</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border bg-white">
              {fire.revisions.map((rev) => (
                <tr key={rev.id} className="hover:bg-bg-subtle/50">
                  <td className="px-4 py-2.5 font-bold text-text">{rev.authorityName}</td>
                  <td className="px-4 py-2.5 text-text-muted">{rev.asOfDate}</td>
                  <td className="px-4 py-2.5 font-semibold text-text num-tabular">
                    {rev.areaPublished.toLocaleString()} {rev.areaUnit}
                  </td>
                  <td className="px-4 py-2.5 font-bold text-brand num-tabular">
                    {rev.areaHectares.toLocaleString()} ha
                  </td>
                  <td className="px-4 py-2.5 uppercase text-text-muted">{rev.method}</td>
                  <td className="px-4 py-2.5">
                    {rev.isProvisional ? (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-orange-100 text-fire font-bold">
                        PROVISIONAL
                      </span>
                    ) : (
                      <span className="px-1.5 py-0.5 rounded text-[10px] bg-emerald-100 text-emerald-800 font-bold">
                        FINAL
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-2.5">
                    <a href={rev.documentUrl} target="_blank" rel="noreferrer" className="text-brand hover:underline">
                      Document
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
