"use client";

import { useEffect } from "react";
import { AlertTriangle, RefreshCcw } from "lucide-react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App Crash:", error);
  }, [error]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center bg-[#070a10]">
      <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/10 ring-1 ring-rose-500/20">
        <AlertTriangle className="h-8 w-8 text-rose-500" />
      </div>
      <h2 className="text-xl font-bold text-[#E8ECF4] mb-2">Something went wrong</h2>
      <p className="text-sm text-[#8892A6] mb-8 max-w-md">
        An unexpected error occurred while processing this page. This has been logged and we are investigating.
      </p>
      <div className="flex gap-4">
        <button
          onClick={() => reset()}
          className="flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-bold text-[#070a10] hover:bg-cyan-400 transition-all"
        >
          <RefreshCcw className="h-4 w-4" />
          Try Again
        </button>
        <button
          onClick={() => window.location.href = "/dashboard"}
          className="px-6 py-3 rounded-xl border border-[#1B2030] bg-[#0F1218] text-sm font-bold text-[#8892A6] hover:bg-[#12151D] transition-all"
        >
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}
