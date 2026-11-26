import { describe, it, expect } from "vitest";
import { deduplicateEvents } from "../lib/dedup";
import { StrikeEvent } from "../lib/types";

function mockEvent(overrides: Partial<StrikeEvent>): StrikeEvent {
  return {
    id: "evt-" + Math.random().toString(36).substring(2, 9),
    event_type: "deep_strike",
    title: "Ukrainian drones struck Syzran oil refinery in Samara Oblast",
    summary: "Refinery hit causing fire in distillation column.",
    country_target: "russia",
    actor: "ukraine",
    severity: "high",
    event_time: new Date().toISOString(),
    published_at: new Date().toISOString(),
    last_updated_at: new Date().toISOString(),
    oblast_slug: "samara_oblast",
    facility_name: "Syzran Oil Refinery",
    facility_operator: "Rosneft",
    weapons: ["AN-196 Liutyi"],
    source_count: 1,
    claim_class: "ukraine_media",
    verification: "partially_confirmed",
    has_counterclaim: false,
    sources: [
      {
        name: "Kyiv Independent",
        url: "https://kyivindependent.com",
        party: "ukraine_media",
        primary: true
      }
    ],
    is_seed: false,
    ...overrides
  };
}

describe("Deduplication & Anti-Cross-Actor Merge Enforcement (§8, §9)", () => {
  it("CRITICAL: never merges across different actors (Ukrainian vs Russian strikes)", () => {
    const uaStrike = mockEvent({
      actor: "ukraine",
      country_target: "russia",
      title: "Ukrainian drones strike military plant in Bryansk Oblast",
      facility_name: "Bryansk Chemical Plant"
    });

    const ruStrike = mockEvent({
      actor: "russia",
      country_target: "ukraine",
      title: "Russian forces strike military plant in Bryansk direction",
      facility_name: undefined
    });

    const deduped = deduplicateEvents([uaStrike], [ruStrike]);
    expect(deduped.length).toBe(2);
    expect(deduped.find(e => e.actor === "ukraine")).toBeDefined();
    expect(deduped.find(e => e.actor === "russia")).toBeDefined();
  });

  it("merges reports for the same named facility within 24-36h window and unions sources", () => {
    const existing = mockEvent({
      facility_name: "Syzran Oil Refinery",
      sources: [
        {
          name: "Kyiv Independent",
          url: "https://kyivindependent.com/1",
          party: "ukraine_media",
          primary: true
        }
      ]
    });

    const incoming = mockEvent({
      facility_name: "Syzran Oil Refinery",
      title: "Explosions reported at Rosneft Syzran refinery after drone attack",
      sources: [
        {
          name: "Reuters",
          url: "https://reuters.com/syzran",
          party: "independent_media",
          primary: false
        }
      ]
    });

    const deduped = deduplicateEvents([existing], [incoming]);
    expect(deduped.length).toBe(1);
    expect(deduped[0].source_count).toBe(2);
    expect(deduped[0].verification).toBe("confirmed");
  });

  it("strictly sorts events newest-first by published_at", () => {
    const older = mockEvent({
      title: "Strikes reported in Belgorod Oblast substation",
      facility_name: "Belgorod Substation 330kV",
      published_at: new Date(Date.now() - 100000).toISOString()
    });
    const newer = mockEvent({
      title: "Drone debris falls near Saky naval airfield in Crimea",
      facility_name: "Saky Naval Airbase",
      published_at: new Date().toISOString()
    });

    const deduped = deduplicateEvents([older], [newer]);
    expect(deduped.length).toBe(2);
    expect(new Date(deduped[0].published_at).getTime()).toBeGreaterThan(
      new Date(deduped[1].published_at).getTime()
    );
  });
});
