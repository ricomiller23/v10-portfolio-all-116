import { XMLParser } from "fast-xml-parser";

async function main() {
  const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcurrent&type=8-K&company=&dateb=&owner=include&start=0&count=100&output=atom`;
  console.log(`Fetching: ${url}`);
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Antigravity Research (eric@ricomiller.com)",
      "Host": "www.sec.gov"
    }
  });
  if (!res.ok) {
    console.error("Failed to fetch:", res.statusText);
    return;
  }
  const xml = await res.text();
  console.log(`XML Length: ${xml.length}`);
  const parser = new XMLParser({
    ignoreAttributes: false,
    attributeNamePrefix: "@_"
  });
  const parsed = parser.parse(xml);
  console.log("Parsed Keys:", Object.keys(parsed));
  console.log("Feed Keys:", parsed.feed ? Object.keys(parsed.feed) : "No Feed");
  const entries = parsed.feed?.entry || [];
  const entriesList = Array.isArray(entries) ? entries : [entries];
  console.log(`Entries count: ${entriesList.length}`);
  
  console.log("Titles:");
  for (const e of entriesList) {
    console.log(`- Title: ${e.title?.['#text'] || e.title}`);
    console.log(`  Summary: ${e.summary?.['#text'] || e.summary}`);
  }
}

main().catch(console.error);
