import Link from "next/link";
import { notFound } from "next/navigation";
import { PATHOGEN_REGISTRY } from "@/lib/taxonomy";
import { FALLBACK_OUTBREAK_EVENTS } from "@/lib/fallback-data";
import { ArrowLeft } from "lucide-react";

export default function PathogenViewPage({ params }: { params: { id: string } }) {
  const pathogen = PATHOGEN_REGISTRY[params.id];
  if (!pathogen) {
    notFound();
  }

  const linkedEvents = FALLBACK_OUTBREAK_EVENTS.filter((e) => e.pathogenId === pathogen.id);

  return (
    <div className="space-y-6">
      <Link href="/" className="inline-flex items-center text-xs font-mono text-brand hover:underline">
        <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to Live Board
      </Link>

      <div className="bg-white border border-border rounded-lg p-6">
        <span className="text-xs font-mono text-purple-700 bg-purple-50 px-2 py-0.5 rounded border border-purple-200">
          Species Precision Profile
        </span>
        <h1 className="text-2xl font-display font-extrabold text-text mt-2 italic">{pathogen.species}</h1>
        <p className="text-sm text-text-muted mt-1 font-mono">
          Common Name: {pathogen.commonName} • Genus: {pathogen.genus} • Family: {pathogen.family}
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6 text-xs font-mono">
          <div className="p-3 bg-bg-subtle rounded border border-border">
            <strong className="text-text block mb-1">Transmission Modes:</strong>
            <ul className="list-disc list-inside text-text-muted space-y-1">
              {pathogen.transmission.map((t, idx) => (
                <li key={idx}>{t}</li>
              ))}
            </ul>
          </div>
          <div className="p-3 bg-bg-subtle rounded border border-border">
            <strong className="text-text block mb-1">Incubation & Taxonomic Distinction:</strong>
            <p className="text-text-muted leading-relaxed">{pathogen.incubationNote}</p>
          </div>
        </div>
      </div>

      <div className="bg-white border border-border rounded-lg p-6">
        <h2 className="text-base font-display font-bold text-text mb-3">
          Linked Active Surveillance Outbreak Events
        </h2>
        <div className="space-y-3">
          {linkedEvents.map((evt) => (
            <div key={evt.id} className="p-3 bg-bg-subtle rounded border border-border flex justify-between items-center text-xs font-mono">
              <div>
                <Link href={`/event/${evt.id}`} className="font-bold text-brand hover:underline">
                  {evt.title}
                </Link>
                <span className="text-text-muted ml-2">({evt.jurisdiction})</span>
              </div>
              <span className="text-text-muted">Updated {evt.lastUpdatedAt.slice(0, 10)}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
