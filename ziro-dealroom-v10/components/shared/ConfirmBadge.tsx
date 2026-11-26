export default function ConfirmBadge({ termKey, status }: { termKey?: string; status?: string }) {
  if (status !== "open") return null;
  return (
    <span 
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 border border-amber-300 shadow-xs"
      title={`Open Term requiring legal or executive confirmation: ${termKey || ""}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-pulse" />
      Confirm
    </span>
  );
}
