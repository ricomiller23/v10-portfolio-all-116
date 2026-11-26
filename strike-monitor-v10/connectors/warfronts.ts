import { XMLParser } from "fast-xml-parser";
import { Connector, RawEvent } from "./types";

export class WarfrontsPodcastConnector implements Connector {
  id = "warfronts-podcast";
  name = "Warfronts (Simon Whistler)";
  type: "analyst" = "analyst";
  enabled = true;

  private feedUrl = "https://feeds.megaphone.fm/warfronts";

  async fetchEvents(): Promise<RawEvent[]> {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    try {
      const res = await fetch(this.feedUrl, {
        signal: controller.signal,
        headers: {
          "User-Agent": "StrikeMonitor/1.0 (+https://strike-monitor.vercel.app)"
        }
      });

      if (!res.ok) {
        console.warn(`[Warfronts] HTTP error: ${res.status}`);
        return [];
      }

      const xmlText = await res.text();
      const parser = new XMLParser({
        ignoreAttributes: false,
        attributeNamePrefix: "@_"
      });
      const parsed = parser.parse(xmlText);

      const items = parsed?.rss?.channel?.item || [];
      const episodes = Array.isArray(items) ? items : [items];

      const warKeywords = [
        "ukraine", "russia", "drone", "missile", "strike", "refinery", "black sea",
        "crimea", "putin", "zelensky", "s-400", "airbase", "energy", "pokrovsk"
      ];

      const rawEvents: RawEvent[] = [];

      for (const ep of episodes) {
        const title = ep.title || "";
        const description = (ep.description || ep["itunes:summary"] || "").replace(/<[^>]+>/g, " ");
        const pubDate = ep.pubDate ? new Date(ep.pubDate).toISOString() : new Date().toISOString();
        const link = ep.link || (ep.enclosure && ep.enclosure["@_url"]) || this.feedUrl;

        // Clean out Megaphone sponsorship / ad boilerplate
        const cleanedSummary = description
          .replace(/Learn more about your ad choices.*$/i, "")
          .replace(/Support our sponsor.*$/i, "")
          .trim();

        const fullContent = `${title} ${cleanedSummary}`.toLowerCase();
        const matchesScope = warKeywords.some(k => fullContent.includes(k));

        if (matchesScope) {
          rawEvents.push({
            title: `Warfronts: ${title.replace(/^Warfronts:\s*/i, "")}`,
            summary: cleanedSummary.slice(0, 420),
            source_name: "Warfronts (Simon Whistler)",
            source_url: link,
            published_at: pubDate,
            credibility_tier: "tier_2",
            claim_party: "analyst",
            kind: "podcast"
          });
        }
      }

      return rawEvents.slice(0, 10);
    } catch (err: any) {
      console.error("[Warfronts] Fetch error:", err.message);
      return [];
    } finally {
      clearTimeout(timeout);
    }
  }
}
