export default function ConfirmBadge({ termKey, status }: { termKey?: string; status?: string }) {
  if (status !== "open") return null;
  return (
    <span 
      className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-amber-950/80 text-amber-300 border border-amber-500/40 shadow-sm"
      title={`Open Term requiring legal or executive confirmation: ${termKey || ""}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse shadow-[0_0_6px_#fbbf24]" />
      Confirm
    </span>
  );
}
