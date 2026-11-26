import { MultiRssConnector } from "@/connectors/rss";
import { WarfrontsPodcastConnector } from "@/connectors/warfronts";
import { enrichRawEvent } from "./enrich";
import { deduplicateEvents } from "./dedup";
import { getEvents, insertEvent, updateSystemState } from "./db";
import { getLiveEnergyMarket } from "./energy-prices";
import { StrikeEvent } from "./types";

export async function runIngestionCycle(): Promise<{
  fetched: number;
  new_items: number;
  energy_updated: boolean;
}> {
  console.log("[Ingestion] Starting cycle...");
  const startTime = Date.now();

  const rssConnector = new MultiRssConnector();
  const warfrontsConnector = new WarfrontsPodcastConnector();

  // Run connector fetches in parallel with energy price update
  const [rssResult, podcastResult, energyMarket] = await Promise.all([
    rssConnector.fetchEvents().catch(e => {
      console.warn("[Ingestion] RSS error:", e);
      return [];
    }),
    warfrontsConnector.fetchEvents().catch(e => {
      console.warn("[Ingestion] Warfronts error:", e);
      return [];
    }),
    getLiveEnergyMarket().catch(e => {
      console.warn("[Ingestion] Energy market update error:", e);
      return null;
    })
  ]);

  const allRaw = [...rssResult, ...podcastResult];
  console.log(`[Ingestion] Fetched ${allRaw.length} raw war-scope events.`);

  const enrichedIncoming: StrikeEvent[] = allRaw.map(enrichRawEvent);
  const currentEvents = await getEvents();
  const mergedEvents = deduplicateEvents(currentEvents, enrichedIncoming);

  // Save all to database
  for (const ev of mergedEvents) {
    await insertEvent(ev);
  }

  const now = new Date();
  const nextRun = new Date(now.getTime() + 10 * 60000);

  await updateSystemState({
    last_success_at: now.toISOString(),
    next_run_at: nextRun.toISOString(),
    check_outcome: `Checked just now — ${enrichedIncoming.length} reports processed`
  });

  const duration = Date.now() - startTime;
  console.log(`[Ingestion] Completed in ${duration}ms. Energy prices updated: ${!!energyMarket}`);

  return {
    fetched: allRaw.length,
    new_items: enrichedIncoming.length,
    energy_updated: !!energyMarket
  };
}
