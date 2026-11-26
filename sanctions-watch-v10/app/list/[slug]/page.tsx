import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LEGAL_EFFECT_REGISTRY } from "@/lib/legal-effects";

export default function ListDetailPage({ params }: { params: { slug: string } }) {
  const effect = LEGAL_EFFECT_REGISTRY[params.slug] ?? LEGAL_EFFECT_REGISTRY["ofac-sdn"];

  return (
    <div className="space-y-6 font-mono text-xs">
      <Link href="/" className="inline-flex items-center text-brand hover:underline">
        <ArrowLeft className="w-3.5 h-3.5 mr-1" /> Back to What Changed
      </Link>
      <div className="bg-white border border-border rounded-lg p-6 space-y-2">
        <h1 className="text-xl font-display font-bold text-text">{effect.list}</h1>
        <p className="text-text-muted">Authority: {effect.authority}</p>
        <div className="p-4 bg-bg-subtle rounded border border-border text-text-muted leading-relaxed">
          <strong className="text-text block mb-1">Statutory Legal Consequence:</strong>
          {effect.summary}
        </div>
      </div>
    </div>
  );
}
