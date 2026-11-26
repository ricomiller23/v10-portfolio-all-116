import { NextResponse } from "next/server";
import { getEvents } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const events = await getEvents({ limit: 40 });

  const itemsXml = events.map(e => `
    <item>
      <title><![CDATA[${e.title}]]></title>
      <link>${e.sources[0]?.url || "https://strike-monitor.vercel.app"}</link>
      <description><![CDATA[${e.summary}]]></description>
      <pubDate>${new Date(e.published_at).toUTCString()}</pubDate>
      <guid>strike-${e.id}</guid>
      <category>${e.event_type}</category>
    </item>
  `).join("");

  const rss = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0">
  <channel>
    <title>STRIKE.MONITOR — Ukraine–Russia Strike Exchange Tracker</title>
    <link>https://strike-monitor.vercel.app</link>
    <description>Open-source tracking of strikes and attacks between Ukraine and Russia.</description>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    ${itemsXml}
  </channel>
</rss>`;

  return new NextResponse(rss, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=120, stale-while-revalidate=600"
    }
  });
}
