"use client";

import { StrikeEvent } from "@/lib/types";
import { getVerificationBadgeStyle } from "@/lib/claims";
import { formatNewsTimestamp } from "@/lib/time";
import { MapPin, Clock } from "lucide-react";

interface EventCardProps {
  event: StrikeEvent;
  onSelect: (event: StrikeEvent) => void;
}

export function EventCard({ event, onSelect }: EventCardProps) {
  const verStyle = getVerificationBadgeStyle(event.verification);
  const formattedTime = formatNewsTimestamp(event.published_at || event.event_time);
  const sources = event.sources || [];

  return (
    <article
      onClick={() => onSelect(event)}
      className="bg-white p-3.5 sm:p-5 rounded-xl border border-border shadow-2xs hover:border-brand/40 transition-all cursor-pointer space-y-2.5 sm:space-y-3 active:scale-[0.99]"
      aria-label={`Strike event: ${event.title}`}
    >
      {/* Top badges bar */}
      <div className="flex items-center gap-1.5 sm:gap-2 flex-wrap text-xs">
        {event.region && (
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-bg-subtle text-text font-medium text-[10.5px] sm:text-[11px]">
            <MapPin size={11} className="text-text-muted flex-shrink-0" />
            {event.region}
          </span>
        )}

        <span className="font-mono font-semibold px-1.5 sm:px-2 py-0.5 rounded border border-border-strong bg-white text-text text-[10px] sm:text-[10.5px]">
          {event.event_type.replace(/_/g, " ").toUpperCase()}
        </span>

        {event.is_podcast && (
          <span className="px-1.5 sm:px-2 py-0.5 rounded border border-[#DDD6FE] bg-[#F5F3FF] text-[#5B21B6] uppercase text-[9.5px] sm:text-[10px] font-bold">
            Analysis · Podcast
          </span>
        )}

        {/* Semantic verification badge */}
        <span
          className="font-bold px-2 sm:px-2.5 py-0.5 rounded-full text-[9.5px] sm:text-[10.5px] uppercase tracking-wider"
          style={{
            backgroundColor: verStyle.bg,
            color: verStyle.color,
            borderColor: verStyle.border,
            borderWidth: "1px"
          }}
        >
          {verStyle.label}
        </span>

        <span className="text-[10.5px] sm:text-[11px] text-text-faint ml-auto font-medium">
          Actor: <strong className="text-text-body">{event.actor}</strong>
        </span>
      </div>

      {/* Headline */}
      <h3 className="font-display font-bold text-[15px] sm:text-[17px] text-text tracking-tight mb-1 leading-snug">
        {event.title}
      </h3>

      {event.gloss && (
        <p className="text-xs text-text-muted italic mb-1.5">
          {event.gloss}
        </p>
      )}

      {/* Summary */}
      <p className="text-xs sm:text-sm text-text-body leading-relaxed line-clamp-3 mb-2.5">
        {event.summary}
      </p>

      {/* Metadata strip (Clean 2-column grid on mobile, flex on desktop) */}
      {(event.launched_count || event.intercepted_count || event.facility_name || event.facility_distance_km || event.casualties_killed) && (
        <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2 sm:gap-4 py-2 border-t border-dashed border-border text-xs mb-2.5">
          {event.launched_count && (
            <div className="bg-bg-subtle/60 sm:bg-transparent p-1.5 sm:p-0 rounded">
              <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-text-muted block">Launched</span>
              <span className="font-mono font-bold text-text text-xs sm:text-sm">{event.launched_count}</span>
            </div>
          )}
          {event.intercepted_count && (
            <div className="bg-bg-subtle/60 sm:bg-transparent p-1.5 sm:p-0 rounded">
              <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-text-muted block">Downed</span>
              <span className="font-mono font-bold text-brand text-xs sm:text-sm">{event.intercepted_count}</span>
            </div>
          )}
          {event.facility_name && (
            <div className="col-span-2 sm:col-span-1 bg-bg-subtle/60 sm:bg-transparent p-1.5 sm:p-0 rounded">
              <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-text-muted block">Target Facility</span>
              <span className="font-semibold text-text text-xs">{event.facility_name}</span>
            </div>
          )}
          {event.facility_distance_km && (
            <div className="bg-bg-subtle/60 sm:bg-transparent p-1.5 sm:p-0 rounded">
              <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-text-muted block">Distance</span>
              <span className="font-mono font-semibold text-text text-xs">~{event.facility_distance_km} km</span>
            </div>
          )}
          {event.casualties_killed && (
            <div className="bg-critical-bg/50 sm:bg-transparent p-1.5 sm:p-0 rounded">
              <span className="text-[9.5px] sm:text-[10px] uppercase font-bold text-critical block">Casualties</span>
              <span className="font-mono font-bold text-critical text-xs sm:text-sm">{event.casualties_killed} killed</span>
            </div>
          )}
        </div>
      )}

      {/* Disputed side-by-side accounts block */}
      {event.dispute && (
        <div className="mb-2.5 rounded-lg border border-v-contested-bd bg-v-contested-bg/30 p-2.5 sm:p-3">
          <div className="text-[11px] sm:text-xs font-bold text-v-contested uppercase tracking-wider mb-2 flex items-center justify-between">
            <span>Accounts Differ — Disputed Metric</span>
            <span className="text-[9.5px] sm:text-[10px] font-mono bg-white px-1.5 py-0.5 rounded border border-v-contested-bd">
              Not Reconciled
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 bg-white rounded-md p-2.5 border border-border">
            <div className="sm:border-r sm:border-border sm:pr-3 pb-2 sm:pb-0 border-b sm:border-b-0 border-border">
              <span className="text-[9.5px] sm:text-[10px] font-bold uppercase text-text-muted block mb-0.5">
                {event.dispute.ua.who}
              </span>
              <div className="font-mono font-bold text-brand text-sm sm:text-base mb-0.5">
                {event.dispute.ua.fig}
              </div>
              <p className="text-[11.5px] sm:text-xs text-text-body">{event.dispute.ua.txt}</p>
            </div>

            <div className="sm:pl-1 pt-1 sm:pt-0">
              <span className="text-[9.5px] sm:text-[10px] font-bold uppercase text-text-muted block mb-0.5">
                {event.dispute.ru.who}
              </span>
              <div className="font-mono font-bold text-text text-sm sm:text-base mb-0.5">
                {event.dispute.ru.fig}
              </div>
              <p className="text-[11.5px] sm:text-xs text-text-body">{event.dispute.ru.txt}</p>
            </div>
          </div>
          <p className="text-[10.5px] sm:text-[11px] text-text-muted mt-1.5">{event.dispute.notrecon}</p>
        </div>
      )}

      {/* Claim Strip */}
      {event.claim && (
        <div className="mb-2.5 rounded-lg border border-border bg-bg-subtle p-2 text-xs flex items-center gap-2 flex-wrap">
          <span className="text-[9.5px] sm:text-[10px] font-bold uppercase text-text-muted">Reported by:</span>
          <span className="font-bold text-text-body text-[11.5px] sm:text-xs">{event.claim.by}</span>
          <span className="text-[9.5px] sm:text-[10px] font-bold uppercase text-text-muted">Class:</span>
          <span className="font-semibold text-[#334155] text-[11px] sm:text-xs">{event.claim.cls}</span>
          <span className="text-[9.5px] sm:text-[10px] font-bold uppercase text-text-muted ml-auto sm:ml-0">Status:</span>
          <span className="font-bold text-[11px] sm:text-xs" style={{ color: verStyle.color }}>{verStyle.label}</span>
        </div>
      )}

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 flex-wrap pt-2 border-t border-border text-xs">
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-[10px] sm:text-[11px] font-bold uppercase text-text-muted">
            Sources ({sources.length}):
          </span>
          {sources.map((src, i) => (
            <span
              key={i}
              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-bg-subtle border border-border text-[10px] sm:text-[11px] font-semibold text-text-body"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${src.primary ? "bg-brand" : "bg-low"}`}></span>
              {src.name}
            </span>
          ))}
        </div>

        {/* Prominent Footer Timestamp */}
        <div className="flex items-center gap-1.5 text-text-muted text-[10.5px] sm:text-[11.5px] font-mono flex-shrink-0 bg-bg-subtle/80 px-2 py-1 rounded-md border border-border/60">
          <Clock size={11} className="text-brand flex-shrink-0" />
          <time dateTime={event.published_at} suppressHydrationWarning className="font-semibold text-text-body">
            {formattedTime}
          </time>
        </div>
      </div>
    </article>
  );
}
