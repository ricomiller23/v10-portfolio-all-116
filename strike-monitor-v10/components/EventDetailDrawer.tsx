"use client";

import { StrikeEvent } from "@/lib/types";
import { getVerificationBadgeStyle } from "@/lib/claims";
import { formatNewsTimestamp, formatUtcDateTime } from "@/lib/time";
import { X, ExternalLink, ShieldCheck, AlertTriangle, Copy, Check, Clock } from "lucide-react";
import { useState } from "react";

interface EventDetailDrawerProps {
  event: StrikeEvent | null;
  onClose: () => void;
}

export function EventDetailDrawer({ event, onClose }: EventDetailDrawerProps) {
  const [copied, setCopied] = useState(false);

  if (!event) return null;

  const verStyle = getVerificationBadgeStyle(event.verification);
  const sources = event.sources || [];

  const copyCitation = () => {
    const srcNames = sources.length > 0 ? sources.map(s => s.name).join(", ") : "OSINT Verification Network";
    const citation = `"${event.title}" — STRIKE.MONITOR, recorded ${formatNewsTimestamp(event.published_at)}. Sources: ${srcNames}. Verification: ${verStyle.label}.`;
    navigator.clipboard.writeText(citation);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/40 backdrop-blur-xs flex sm:justify-end items-end sm:items-stretch">
      {/* Backdrop tap to close */}
      <div className="absolute inset-0" onClick={onClose} />

      {/* Drawer Container (Bottom-sheet on mobile, slide-in right on desktop) */}
      <div className="relative z-10 w-full sm:max-w-xl bg-white max-h-[90vh] sm:max-h-full sm:h-full rounded-t-2xl sm:rounded-none shadow-2xl flex flex-col overflow-hidden animate-in slide-in-from-bottom sm:slide-in-from-right duration-200">
        
        {/* Mobile drag handle */}
        <div className="sm:hidden w-12 h-1.5 bg-border-strong rounded-full mx-auto my-2" />

        {/* Header */}
        <div className="px-4 sm:px-5 py-3 sm:py-4 border-b border-border flex items-center justify-between bg-white/95 backdrop-blur-md z-10">
          <div className="flex items-center gap-2">
            <span
              className="font-bold px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs uppercase tracking-wider"
              style={{
                backgroundColor: verStyle.bg,
                color: verStyle.color,
                borderColor: verStyle.border,
                borderWidth: "1px"
              }}
            >
              {verStyle.label}
            </span>
            <span className="font-mono text-xs text-text-muted">
              {event.event_type.replace(/_/g, " ").toUpperCase()}
            </span>
          </div>

          <button
            onClick={onClose}
            aria-label="Close dossier drawer"
            className="p-1.5 rounded-lg text-text-muted hover:bg-bg-subtle hover:text-text active:scale-95 transition-all"
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-4 sm:p-6 space-y-5 overflow-y-auto text-sm flex-1 overscroll-contain">
          <div>
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-text leading-snug mb-2">
              {event.title}
            </h2>

            {/* Time of News Strip */}
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-brand-soft/40 border border-[#D3E4F8] text-xs font-mono text-text-body mb-2.5 flex-wrap">
              <Clock size={13} className="text-brand flex-shrink-0" />
              <span className="font-bold text-brand-ink">Time of News:</span>
              <time dateTime={event.published_at} suppressHydrationWarning className="font-semibold text-text">
                {formatNewsTimestamp(event.published_at)}
              </time>
              {event.event_time && event.event_time !== event.published_at && (
                <span className="text-text-muted text-[11px] ml-auto hidden sm:inline">
                  (Event occurred: {formatUtcDateTime(event.event_time)})
                </span>
              )}
            </div>

            {event.gloss && (
              <p className="text-xs sm:text-sm text-text-muted italic mb-2.5">{event.gloss}</p>
            )}
            <p className="text-xs sm:text-sm text-text-body leading-relaxed bg-bg-subtle p-3.5 sm:p-4 rounded-xl border border-border">
              {event.summary}
            </p>
          </div>

          {/* Accounts Block */}
          {event.dispute && (
            <div className="rounded-xl border border-v-contested-bd bg-v-contested-bg/40 p-3.5 sm:p-4">
              <h4 className="font-bold text-xs uppercase tracking-wider text-v-contested mb-2.5 flex items-center gap-1.5">
                <AlertTriangle size={14} />
                <span>Accounts Differ (Disputed Metric: Interceptions)</span>
              </h4>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-2">
                <div className="bg-white p-3 rounded-lg border border-border">
                  <span className="text-[10px] font-bold uppercase text-text-muted block mb-1">
                    {event.dispute.ua.who}
                  </span>
                  <div className="font-mono font-bold text-brand text-base sm:text-lg mb-1">
                    {event.dispute.ua.fig}
                  </div>
                  <p className="text-xs text-text-body leading-relaxed">{event.dispute.ua.txt}</p>
                </div>

                <div className="bg-white p-3 rounded-lg border border-border">
                  <span className="text-[10px] font-bold uppercase text-text-muted block mb-1">
                    {event.dispute.ru.who}
                  </span>
                  <div className="font-mono font-bold text-text text-base sm:text-lg mb-1">
                    {event.dispute.ru.fig}
                  </div>
                  <p className="text-xs text-text-body leading-relaxed">{event.dispute.ru.txt}</p>
                </div>
              </div>
              <p className="text-[11px] text-text-muted">{event.dispute.notrecon}</p>
            </div>
          )}

          {/* Stamped Sources */}
          <div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-text-muted mb-2.5 flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-brand" />
              <span>Full Citation Roster ({sources.length})</span>
            </h4>
            <div className="space-y-2">
              {sources.map((s, i) => (
                <div key={i} className="p-3 rounded-lg border border-border bg-white flex items-center justify-between gap-3 text-xs">
                  <div>
                    <div className="font-bold text-text">{s.name}</div>
                    <div className="font-mono text-[10px] text-text-muted">Party: {s.party}</div>
                  </div>
                  {s.url && (
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brand font-semibold hover:underline flex-shrink-0"
                    >
                      <span>View</span>
                      <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Mobile/Desktop Action Bar */}
        <div className="p-3.5 sm:p-4 border-t border-border bg-white flex items-center gap-3">
          <button
            onClick={copyCitation}
            className="flex-1 py-2.5 sm:py-2 px-4 rounded-xl bg-brand text-white font-semibold text-xs flex items-center justify-center gap-2 hover:bg-brand-hover active:scale-95 transition-all shadow-xs cursor-pointer"
          >
            {copied ? <Check size={14} /> : <Copy size={14} />}
            <span>{copied ? "Citation Copied to Clipboard!" : "Copy Official Citation"}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
