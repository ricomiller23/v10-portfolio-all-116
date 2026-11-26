"use client";

import { useState } from "react";
import { FALLBACK_ENTITIES } from "@/lib/fallback-data";
import Link from "next/link";
import { AlertCircle, Search, ExternalLink } from "lucide-react";

export default function SearchPage() {
  const [query, setQuery] = useState("");
  const filtered = query
    ? FALLBACK_ENTITIES.filter(e => e.primaryName.toLowerCase().includes(query.toLowerCase()) || e.aliases.some(a => a.name.toLowerCase().includes(query.toLowerCase())))
    : FALLBACK_ENTITIES;

  return (
    <div className="space-y-6 font-mono text-xs">
      <div className="bg-bg-subtle border border-border rounded-lg p-5">
        <h1 className="text-xl font-display font-bold text-text">Restricted-Party Identity Search</h1>
        <p className="text-text-muted mt-1">Search entities, individuals, and vessels across international sanctions lists.</p>
      </div>

      {/* Mandatory Possible Match Caveat */}
      <div className="border-l-4 border-amber-600 bg-amber-50/50 p-4 rounded-r-md text-amber-950 leading-relaxed flex items-start gap-2">
        <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
        <div>
          <strong>Mandatory Search Match Caveat:</strong> Possible name match — verify against the authority's own official list. Transliterations, alternate spellings, and common names produce false positive matches.
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 absolute left-3 top-3 text-text-muted" />
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by party name, alias, transliteration, IMO, or tax ID..."
          className="w-full pl-9 pr-4 py-2.5 bg-white border border-border rounded-md text-text focus:outline-none focus:border-brand"
        />
      </div>

      <div className="space-y-4">
        {filtered.map((ent) => (
          <div key={ent.id} className="p-5 bg-white border border-border rounded-lg space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <div className="flex items-center space-x-2 mb-1">
                  <span className="px-2 py-0.5 rounded text-[10px] bg-slate-100 text-slate-800 uppercase font-bold">
                    {ent.entityType}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] bg-blue-50 text-brand">
                    {ent.nationalities.join(", ")}
                  </span>
                </div>
                <h3 className="text-base font-bold text-text">
                  <Link href={`/entity/${ent.id}`} className="hover:text-brand">{ent.primaryName}</Link>
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-200">
                Possible Match
              </span>
            </div>

            {/* Aliases & Scripts */}
            <div className="p-3 bg-bg-subtle rounded border border-border text-[11px] text-text-muted space-y-1">
              <strong className="text-text block">Published Aliases & Native Scripts:</strong>
              {ent.aliases.map((a) => (
                <div key={a.id} className="flex items-center space-x-2">
                  <span className="font-semibold text-text">{a.name}</span>
                  <span className="text-[10px] text-text-faint">({a.script} • {a.aliasType})</span>
                </div>
              ))}
            </div>

            {/* Listings & Programmes */}
            <div className="space-y-1 text-[11px]">
              <strong className="text-text block">Authoritative Designations:</strong>
              {ent.listings.map((l) => (
                <div key={l.id} className="flex justify-between items-center text-text-muted">
                  <span>{l.authority} ({l.list}) • Programme: <strong>{l.programme}</strong></span>
                  <span className="text-[10px] text-text-faint">Effective {l.effectiveDate}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
