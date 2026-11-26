import { AlertCircle } from "lucide-react";
import { MoratoriumState } from "@/lib/types";

export function MoratoriumBanner({ moratorium }: { moratorium?: MoratoriumState }) {
  const status = moratorium?.status || "claimed_mutual";

  return (
    <div className="mb-4 rounded-xl border border-medium-bd bg-medium-bg p-3.5 text-xs text-[#6B4C00] shadow-xs">
      <div className="flex items-start gap-2.5">
        <AlertCircle size={16} className="text-medium flex-shrink-0 mt-0.5" />
        <div className="leading-relaxed">
          <span className="font-bold uppercase tracking-wider text-[10px] mr-1.5 px-1.5 py-0.5 bg-white/70 rounded border border-medium-bd">
            Moratorium Status: {status.replace(/_/g, " ")} — not independently verified
          </span>
          <span>
            On 14 Sep, US presidential statements indicated Ukraine and Russia had agreed to pause strikes on energy infrastructure. Ukraine stated it would halt strikes on Russian energy only if international partners verify Russian reciprocity; the Kremlin welcomed diesel talks but strikes continue.
          </span>
          <span className="font-mono font-bold ml-1.5">
            {moratorium?.break_evidence || "3 energy-facility strikes recorded since the claim."}
          </span>
        </div>
      </div>
    </div>
  );
}
