import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    // 1. Fetch all significant links
    const links = await db.insiderIssuerLink.findMany({
      include: {
        Insider: true,
        Issuer: true
      },
      take: 500 // Limit for initial performance
    });

    // 2. Identify "High Connectivity" Insiders (Directors with 2+ companies)
    const insiderMap = new Map<string, unknown>();
    const issuerMap = new Map<string, unknown>();
    const edges: unknown[] = [];
    const connectionsPerInsider = new Map<string, Set<string>>();

    links.forEach(link => {
      if (!link.Insider || !link.Issuer) return;

      // Track connectivity for cluster detection
      if (!connectionsPerInsider.has(link.insiderId)) {
        connectionsPerInsider.set(link.insiderId, new Set());
      }
      connectionsPerInsider.get(link.insiderId)!.add(link.issuerId);

      if (!insiderMap.has(link.insiderId)) {
        insiderMap.set(link.insiderId, {
          id: link.insiderId,
          name: link.Insider.fullName,
          type: 'insider',
          connections: 0
        });
      }
      
      if (!issuerMap.has(link.issuerId)) {
        issuerMap.set(link.issuerId, {
          id: link.issuerId,
          name: link.Issuer.name,
          ticker: link.Issuer.ticker,
          type: 'issuer',
          connections: 0
        });
      }

      insiderMap.get(link.insiderId).connections++;
      issuerMap.get(link.issuerId).connections++;

      edges.push({
        id: `e-${link.id}`,
        source: link.insiderId,
        target: link.issuerId,
        title: link.officerTitle || (link.isDirector ? "Director" : "Insider"),
        isDirector: link.isDirector,
        isOfficer: link.isOfficer,
        strength: link.isDirector && link.isOfficer ? 3 : link.isDirector ? 2 : 1
      });
    });

    // 3. Mark nodes that are part of a cluster (2+ companies)
    Array.from(insiderMap.values()).forEach(insider => {
      const issuerCount = connectionsPerInsider.get(insider.id)?.size || 0;
      if (issuerCount >= 2) {
        insider.isCluster = true;
        insider.issuerCount = issuerCount;
      }
    });

    const nodes = [
      ...Array.from(insiderMap.values()),
      ...Array.from(issuerMap.values())
    ];

    // 4. Serialize for JSON (handles BigInt and Dates)
    const serializedData = JSON.parse(JSON.stringify({
      nodes,
      edges
    }, (key, value) => {
      if (typeof value === 'bigint') return value.toString();
      if (value && typeof value === 'object' && value.constructor?.name === 'Decimal') return value.toString();
      return value;
    }));

    return NextResponse.json(serializedData);
  } catch (error) {
    console.error("[ECOSYSTEM_API]", error);
    return NextResponse.json({ error: "Failed to load ecosystem data" }, { status: 500 });
  }
}
