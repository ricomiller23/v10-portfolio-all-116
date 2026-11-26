import { XMLParser } from "fast-xml-parser";
import { Connector, RawEvent } from "./types";
import sourcesConfig from "@/config/sources.json";
import { ClaimParty, CredibilityTier } from "@/lib/types";

export class MultiRssConnector implements Connector {
  id = "multi-rss";
  name = "Multi-Outlet RSS Ingest";
  type: "rss" = "rss";
  enabled = true;

  async fetchEvents(): Promise<RawEvent[]> {
    const rawEvents: RawEvent[] = [];
    const parser = new XMLParser({ ignoreAttributes: false });

    // Filter enabled RSS sources from config
    const enabledFeeds = (sourcesConfig.rss_sources || []).filter(
      (s: any) => s.enabled && s.feed_url && s.kind !== "podcast"
    );

    const warKeywords = [
      "strike", "drone", "missile", "uav", "shahed", "refinery", "airbase",
      "attack", "intercepted", "downed", "oblast", "frontline", "assault",
      "kyiv", "kharkiv", "odesa", "crimea", "russia", "ukraine", "oil depot",
      "power plant", "substation", "moratorium"
    ];

    const fetchPromises = enabledFeeds.map(async (feed: any) => {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 9000);

      try {
        const res = await fetch(feed.feed_url, {
          signal: controller.signal,
          headers: {
            "User-Agent": "Mozilla/5.0 (compatible; StrikeMonitor/1.0; +https://strike-monitor.vercel.app)"
          }
        });

        if (!res.ok) return [];

        const xml = await res.text();
        const data = parser.parse(xml);
        const channel = data?.rss?.channel || data?.feed;
        const rawItems = channel?.item || channel?.entry || [];
        const items = Array.isArray(rawItems) ? rawItems : [rawItems];

        const feedEvents: RawEvent[] = [];

        for (const it of items.slice(0, 15)) {
          const title = it.title || "";
          const summary = (it.description || it.summary || it.content || "").replace(/<[^>]+>/g, " ").trim();
          const pubDate = it.pubDate || it.published || it.updated || new Date().toISOString();
          const link = it.link?.["@_href"] || it.link || feed.feed_url;

          const combined = `${title} ${summary}`.toLowerCase();
          if (warKeywords.some(k => combined.includes(k))) {
            feedEvents.push({
              title,
              summary: summary.slice(0, 400),
              source_name: feed.name,
              source_url: typeof link === "string" ? link : feed.feed_url,
              published_at: new Date(pubDate).toISOString(),
              credibility_tier: (feed.credibility_tier || "tier_2") as CredibilityTier,
              claim_party: (feed.claim_party || "independent_media") as ClaimParty
            });
          }
        }
        return feedEvents;
      } catch (err) {
        return [];
      } finally {
        clearTimeout(timeout);
      }
    });

    const results = await Promise.allSettled(fetchPromises);
    for (const r of results) {
      if (r.status === "fulfilled") {
        rawEvents.push(...r.value);
      }
    }

    return rawEvents;
  }
}
