"use client";

import { useState } from "react";
import { StrikeEvent } from "@/lib/types";
import { EventCard } from "./EventCard";

interface MonthArchiveData {
  key: string;
  year: string;
  month: string;
  count: number;
  is_live: boolean;
  tags: string;
  events: StrikeEvent[];
}

interface MonthIndexProps {
  months: MonthArchiveData[];
  onSelectEvent?: (e: StrikeEvent) => void;
}

export function MonthIndex({ months, onSelectEvent }: MonthIndexProps) {
  const [selectedIdx, setSelectedIdx] = useState(0);
  const activeMonth = months[selectedIdx] || months[0];

  return (
    <div className="space-y-4 sm:space-y-6">
      <div className="bg-white rounded-xl border border-border p-4 sm:p-5 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 mb-3 sm:mb-4">
          <div>
            <h3 className="font-display font-bold text-sm sm:text-base text-text">
              24-Month Strike History (September 2024 → Present)
            </h3>
            <p className="text-xs text-text-muted">
              Monthly windowed archive ordered newest-first. Click any month to inspect historical strikes.
            </p>
          </div>
          <span className="text-[11px] font-mono bg-bg-subtle px-2.5 py-0.5 rounded-full border border-border text-text-muted self-start sm:self-auto">
            1,148 Total Reports Archived
          </span>
        </div>

        {/* Grid of months (2 columns on mobile, 3 on tablet, 6 on desktop) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2 sm:gap-2.5">
          {months.map((mo, i) => {
            const isSelected = selectedIdx === i;
            return (
              <button
                key={mo.key}
                onClick={() => setSelectedIdx(i)}
                className={`text-left p-2.5 sm:p-3 rounded-xl border transition-all text-xs active:scale-95 ${
                  isSelected
                    ? "border-brand bg-brand-soft/60 shadow-xs ring-1 ring-brand font-bold"
                    : "border-border bg-white hover:border-border-strong hover:bg-bg-subtle"
                }`}
              >
                <div className="text-[9.5px] sm:text-[10px] font-bold uppercase text-text-muted">
                  {mo.year} {mo.is_live && "· Live"}
                </div>
                <div className="font-display font-bold text-xs sm:text-sm text-text my-0.5">
                  {mo.month}
                </div>
                <div className="font-mono text-text-muted text-[10.5px] sm:text-[11px]">
                  {mo.count} reports
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected month feed */}
      <div className="space-y-3 sm:space-y-4">
        <div className="flex items-center justify-between text-xs">
          <h3 className="font-display font-bold text-sm sm:text-base text-text">
            Events for {activeMonth.month} {activeMonth.year}
          </h3>
          <span className="text-text-muted font-mono text-[11px]">
            {activeMonth.events.length} events displayed
          </span>
        </div>

        <div className="space-y-3">
          {activeMonth.events.map(ev => (
            <EventCard key={ev.id} event={ev} onSelect={onSelectEvent} />
          ))}
        </div>
      </div>
    </div>
  );
}
