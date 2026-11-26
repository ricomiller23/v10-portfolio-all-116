import Link from "next/link";
import { notFound } from "next/navigation";
import { FALLBACK_ENTITIES } from "@/lib/fallback-data";
import { LEGAL_EFFECT_REGISTRY } from "@/lib/legal-effects";
import { ArrowLeft, ExternalLink, Check, X } from "lucide-react";

export default function EntityDetailPage({ params }: { params: { id: string } }) {
  const entity = FALLBACK_ENTITIES.find(e => e.id === params.id) ?? FALLBACK_ENTITIES[0];

  const authoritiesList = ["OFAC", "BIS", "UK_OFSI", "EU", "UN"];

  return (
    <div className="space-y-6 font-mono text-xs">
      <Link href="/" className="inline-flex items-center text-brand hover:underline">
        <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to What Changed
      </Link>

      <div className="bg-white border border-border rounded-lg p-6 space-y-2">
        <div className="flex items-center space-x-2">
          <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-200">
            Seed
          </span>
          <span className="px-2 py-0.5 rounded bg-slate-100 text-slate-800 uppercase font-bold">
            {entity.entityType}
          </span>
        </div>
        <h1 className="text-2xl font-display font-extrabold text-text">{entity.primaryName}</h1>
        <p className="text-text-muted">Nationalities: {entity.nationalities.join(", ")}</p>
      </div>

      {/* Coverage Matrix */}
      <div className="bg-white border border-border rounded-lg p-6 space-y-3">
        <h2 className="text-sm font-bold text-text uppercase">Multilateral Coverage Matrix</h2>
        <p className="text-text-muted text-[11px]">
          Direct matrix showing which global regulatory authorities list this specific entity. Distinct designation records are not collapsed.
        </p>

        <div className="grid grid-cols-5 gap-3 text-center">
          {authoritiesList.map((auth) => {
            const isListed = entity.listings.some(l => l.authority === auth);
            return (
              <div key={auth} className={`p-3 rounded border ${isListed ? "bg-red-50 border-red-200 text-danger" : "bg-slate-50 border-border text-text-faint"}`}>
                <strong className="block text-xs">{auth}</strong>
                <span className="text-[10px] font-bold mt-1 inline-block">
                  {isListed ? "LISTED" : "NOT LISTED"}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Authoritative Listings */}
      <div className="bg-white border border-border rounded-lg p-6 space-y-4">
        <h2 className="text-sm font-bold text-text uppercase">Designation Details & Legal Effect</h2>
        <div className="space-y-3">
          {entity.listings.map((l) => (
            <div key={l.id} className="p-4 bg-bg-subtle rounded border border-border space-y-1.5">
              <div className="flex justify-between items-center">
                <strong className="text-text">{l.authority} — {l.list}</strong>
                <span className="text-text-muted text-[11px]">Effective: {l.effectiveDate}</span>
              </div>
              <p className="text-text-muted">Programme: <span className="font-bold text-text">{l.programme}</span></p>
              <p className="text-text-muted">Statutory Basis: {l.legalInstrument}</p>
              <a href={l.documentUrl} target="_blank" rel="noreferrer" className="text-brand hover:underline inline-flex items-center gap-1 font-bold pt-1">
                Official document <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
