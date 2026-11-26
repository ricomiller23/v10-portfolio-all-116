"use client";

import { useState } from "react";
import { ViewSwitcher } from "@/components/ViewSwitcher";
import { MonthIndex } from "@/components/MonthIndex";
import { EventDetailDrawer } from "@/components/EventDetailDrawer";
import { StrikeEvent } from "@/lib/types";

export default function ArchivePage() {
  const [selectedEvent, setSelectedEvent] = useState<StrikeEvent | null>(null);

  // 24-Month Data Structure (Sept 2024 -> Sept 2026)
  const ARCHIVE_MONTHS = [
    {
      key: "2026-09",
      year: "2026",
      month: "September",
      count: 96,
      is_live: true,
      tags: "Saky bomber · Syzran refinery · Sochi S-400 · Moratorium dispute",
      events: [
        {
          id: "arch-2026-09-16",
          event_type: "deep_strike",
          title: "Ukraine hits Su-24M at Saky airbase; Poland closes two airports during drone attack",
          summary: "Ukrainian drones struck a Su-24M bomber at Saky naval airbase in occupied Crimea. Poland scrambled jets and closed Lublin and Rzeszów airports for 40 minutes.",
          country_target: "occupied_ukraine",
          actor: "ukraine",
          severity: "critical",
          event_time: "2026-09-16T03:10:00Z",
          oblast_slug: "crimea",
          region: "Occupied Crimea",
          facility_name: "Saky Naval Airbase",
          source_count: 3,
          claim_class: "ukraine_official",
          verification: "partially_confirmed",
          published_at: "2026-09-16T05:40:00Z",
          sources: [
            { name: "Kyiv Independent", party: "ukraine_media", primary: true },
            { name: "Ukrainian General Staff", party: "ukraine_official" },
            { name: "Reuters", party: "independent_media" }
          ]
        },
        {
          id: "arch-2026-09-15",
          event_type: "deep_strike",
          title: "Syzran oil refinery and Taganrog drone plant struck by Ukrainian drones",
          summary: "Ukrainian forces struck the Syzran oil refinery in Samara Oblast and an Atlant Aero drone production plant in Taganrog, Rostov Oblast.",
          country_target: "russia",
          actor: "ukraine",
          severity: "high",
          event_time: "2026-09-15T02:15:00Z",
          oblast_slug: "samara",
          region: "Samara Oblast, Russia",
          facility_name: "Syzran Oil Refinery",
          source_count: 4,
          claim_class: "ukraine_official",
          verification: "claimed_only",
          published_at: "2026-09-15T06:30:00Z",
          sources: [
            { name: "Kyiv Independent", party: "ukraine_media", primary: true },
            { name: "ISW Assessment", party: "analyst" },
            { name: "ASTRA", party: "independent_media" }
          ]
        },
        {
          id: "arch-2026-09-14",
          event_type: "deep_strike",
          title: "Sochi 92N6 S-400 radar destroyed roughly 310 km from front line",
          summary: "Krasnodar Krai operational headquarters acknowledged strike. Analysts assess target as 92N6 multifunction engagement radar.",
          country_target: "russia",
          actor: "ukraine",
          severity: "high",
          event_time: "2026-09-14T04:15:00Z",
          oblast_slug: "krasnodar",
          region: "Krasnodar Krai",
          source_count: 3,
          claim_class: "russia_official",
          verification: "confirmed",
          published_at: "2026-09-14T08:00:00Z",
          sources: [
            { name: "BBC News", party: "independent_media", primary: true },
            { name: "Krasnodar HQ", party: "russia_official" },
            { name: "ISW", party: "analyst" }
          ]
        },
        {
          id: "arch-2026-09-09",
          event_type: "deep_strike",
          title: "Purovsky gas plant struck 3,200 km inside Russia — record range",
          summary: "Ukrainian long-range UAVs hit the Purovsky gas condensate plant in Yamalo-Nenets Autonomous Okrug, marking the farthest deep strike recorded in the campaign.",
          country_target: "russia",
          actor: "ukraine",
          severity: "critical",
          event_time: "2026-09-09T03:00:00Z",
          oblast_slug: "russia",
          region: "Yamalo-Nenets, Siberia",
          source_count: 4,
          claim_class: "independent_media",
          verification: "confirmed",
          published_at: "2026-09-09T07:00:00Z",
          sources: [
            { name: "Reuters", party: "independent_media", primary: true },
            { name: "Novaya Gazeta Europe", party: "independent_media" }
          ]
        }
      ] as StrikeEvent[]
    },
    {
      key: "2026-08",
      year: "2026",
      month: "August",
      count: 112,
      is_live: false,
      tags: "Kstovo refinery · Engels-2 bomber · 44-region fuel rationing",
      events: [
        {
          id: "arch-2026-08-28",
          event_type: "deep_strike",
          title: "Strategic bomber struck at Engels-2 airbase in Saratov Oblast",
          summary: "Ukrainian UAV strike damaged a Tu-95MS strategic bomber at Engels-2 airbase, demonstrating deep reach against heavily defended airfields.",
          country_target: "russia",
          actor: "ukraine",
          severity: "critical",
          event_time: "2026-08-28T02:30:00Z",
          oblast_slug: "saratov",
          region: "Saratov Oblast",
          source_count: 3,
          claim_class: "independent_media",
          verification: "confirmed",
          published_at: "2026-08-28T06:00:00Z",
          sources: [
            { name: "Associated Press", party: "independent_media", primary: true },
            { name: "ISW", party: "analyst" }
          ]
        },
        {
          id: "arch-2026-08-26",
          event_type: "deep_strike",
          title: "Kstovo (NORSI) refinery hit again; Lukoil halts primary CDU",
          summary: "Lukoil-Nizhegorodnefteorgsintez crude distillation unit caught fire following long-range drone strike in Nizhny Novgorod Oblast.",
          country_target: "russia",
          actor: "ukraine",
          severity: "high",
          event_time: "2026-08-26T01:50:00Z",
          oblast_slug: "nizhny_novgorod",
          region: "Nizhny Novgorod Oblast",
          source_count: 4,
          claim_class: "independent_media",
          verification: "confirmed",
          published_at: "2026-08-26T05:00:00Z",
          sources: [
            { name: "Reuters", party: "independent_media", primary: true },
            { name: "Kommersant", party: "russia_media" }
          ]
        }
      ] as StrikeEvent[]
    },
    {
      key: "2026-07",
      year: "2026",
      month: "July",
      count: 124,
      is_live: false,
      tags: "Omsk refinery (~2500 km) · Moscow refinery · Russian export bans",
      events: [
        {
          id: "arch-2026-07-06",
          event_type: "deep_strike",
          title: "Drone strike on Omsk refinery — Russia's largest facility (~2,500 km from Ukraine)",
          summary: "Ukrainian drones struck the Gazprom Neft Omsk refinery in southwestern Siberia, setting a primary crude processing unit ablaze.",
          country_target: "russia",
          actor: "ukraine",
          severity: "critical",
          event_time: "2026-07-06T01:30:00Z",
          oblast_slug: "omsk",
          region: "Omsk Oblast, Siberia",
          source_count: 5,
          claim_class: "independent_media",
          verification: "confirmed",
          published_at: "2026-07-06T06:00:00Z",
          sources: [
            { name: "BBC News", party: "independent_media", primary: true },
            { name: "Meduza", party: "independent_media" }
          ]
        }
      ] as StrikeEvent[]
    },
    {
      key: "2026-06",
      year: "2026",
      month: "June",
      count: 138,
      is_live: false,
      tags: "Moscow refinery fire · Crimean bridge networks targeted",
      events: [
        {
          id: "arch-2026-06-18",
          event_type: "deep_strike",
          title: "Moscow refinery set on fire during massive drone salvo",
          summary: "The Gazprom Neft Moscow refinery in Kapotnya was struck by UAVs, causing black smoke over southeastern Moscow.",
          country_target: "russia",
          actor: "ukraine",
          severity: "critical",
          event_time: "2026-06-18T02:00:00Z",
          oblast_slug: "moscow_reg",
          region: "Moscow City",
          source_count: 4,
          claim_class: "independent_media",
          verification: "confirmed",
          published_at: "2026-06-18T05:30:00Z",
          sources: [
            { name: "Reuters", party: "independent_media", primary: true },
            { name: "TASS", party: "russia_media" }
          ]
        }
      ] as StrikeEvent[]
    },
    {
      key: "2025-09",
      year: "2025",
      month: "September",
      count: 86,
      is_live: false,
      tags: "810-drone night · Primorsk tankers · Kirishi refinery",
      events: [
        {
          id: "arch-2025-09-07",
          event_type: "strike_wave",
          title: "Russia launches 810 drones & 13 missiles; 747 intercepted by Ukraine",
          summary: "One of the largest mass drone waves of 2025 targeted Ukrainian government buildings and power infrastructure in Kyiv, Khmelnytskyi, and Chernihiv.",
          country_target: "ukraine",
          actor: "russia",
          severity: "critical",
          event_time: "2025-09-07T03:00:00Z",
          oblast_slug: "kyiv",
          region: "Kyiv City",
          launched_count: 810,
          intercepted_count: 747,
          source_count: 4,
          claim_class: "ukraine_official",
          verification: "partially_confirmed",
          published_at: "2025-09-07T06:00:00Z",
          sources: [
            { name: "Ukrainian Air Force", party: "ukraine_official", primary: true },
            { name: "Reuters", party: "independent_media" }
          ]
        }
      ] as StrikeEvent[]
    },
    {
      key: "2024-09",
      year: "2024",
      month: "September",
      count: 26,
      is_live: false,
      tags: "Archive Start: Kursk border aftermath · Pokrovsk offensive opens",
      events: [
        {
          id: "arch-2024-09-01",
          event_type: "front_line_action",
          title: "Archive Start: Deep strikes begin scaling as Russian Pokrovsk advance accelerates",
          summary: "September 2024 marks the start of the systematic deep strike campaign against Russian energy infrastructure and logistics.",
          country_target: "ukraine",
          actor: "russia",
          severity: "medium",
          event_time: "2024-09-01T08:00:00Z",
          oblast_slug: "donetsk",
          region: "Donetsk Oblast",
          source_count: 2,
          claim_class: "analyst",
          verification: "confirmed",
          published_at: "2024-09-01T10:00:00Z",
          sources: [
            { name: "ISW", party: "analyst", primary: true },
            { name: "Reuters", party: "independent_media" }
          ]
        }
      ] as StrikeEvent[]
    }
  ];

  return (
    <div className="min-h-screen">
      <ViewSwitcher />
      <div className="max-w-[1460px] mx-auto px-5 py-6">
        <MonthIndex
          months={ARCHIVE_MONTHS}
          onSelectEvent={ev => setSelectedEvent(ev)}
        />
      </div>

      <EventDetailDrawer
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  );
}
