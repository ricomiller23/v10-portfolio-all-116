// app/api/3a10-filings/alerts/route.ts

import { NextResponse } from "next/server";
import { db } from "@/lib/db";

export async function GET() {
  try {
    let settings = await db.settings.findFirst();
    
    if (!settings) {
      // Find a user to link
      const user = await db.user.findFirst();
      const userId = user?.id || "default-user-id";
      
      // If user doesn't exist, let's create a placeholder user
      if (!user && userId === "default-user-id") {
        await db.user.create({
          data: {
            id: userId,
            email: "ricomiller@icloud.com",
            name: "Eric Miller",
            role: "ADMIN"
          }
        });
      }

      settings = await db.settings.create({
        data: {
          id: crypto.randomUUID(),
          userId: userId,
          minAdv: 15000,
          lookbackDays: 90,
          tiers: ["OTCQX", "OTCQB", "PINK_CURRENT"],
          digestCadence: "daily",
          alert3a10Enabled: true,
          alert3a10Slack: false,
          alert3a10MinVal: 100000,
          alert3a10Type: "all"
        }
      });
    }

    return NextResponse.json({
      alert3a10Enabled: settings.alert3a10Enabled ?? true,
      alert3a10Slack: settings.alert3a10Slack ?? false,
      alert3a10MinVal: settings.alert3a10MinVal ? parseFloat(settings.alert3a10MinVal.toString()) : 100000,
      alert3a10Type: settings.alert3a10Type ?? "all"
    });
  } catch (error: any) {
    console.error("[3A10_ALERTS_GET]", error);
    return NextResponse.json({ error: "Failed to fetch alert settings", details: error.message || String(error) }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { alert3a10Enabled, alert3a10Slack, alert3a10MinVal, alert3a10Type } = body;

    let settings = await db.settings.findFirst();
    
    if (!settings) {
      const user = await db.user.findFirst();
      const userId = user?.id || "default-user-id";
      if (!user && userId === "default-user-id") {
        await db.user.create({
          data: {
            id: userId,
            email: "ricomiller@icloud.com",
            name: "Eric Miller",
            role: "ADMIN"
          }
        });
      }
      settings = await db.settings.create({
        data: {
          id: crypto.randomUUID(),
          userId: userId,
          minAdv: 15000,
          lookbackDays: 90,
          tiers: ["OTCQX", "OTCQB", "PINK_CURRENT"],
          digestCadence: "daily",
          alert3a10Enabled: alert3a10Enabled !== undefined ? alert3a10Enabled : true,
          alert3a10Slack: alert3a10Slack !== undefined ? alert3a10Slack : false,
          alert3a10MinVal: alert3a10MinVal !== undefined ? alert3a10MinVal : 100000,
          alert3a10Type: alert3a10Type !== undefined ? alert3a10Type : "all"
        }
      });
    } else {
      settings = await db.settings.update({
        where: { id: settings.id },
        data: {
          alert3a10Enabled: alert3a10Enabled !== undefined ? alert3a10Enabled : settings.alert3a10Enabled,
          alert3a10Slack: alert3a10Slack !== undefined ? alert3a10Slack : settings.alert3a10Slack,
          alert3a10MinVal: alert3a10MinVal !== undefined ? alert3a10MinVal : settings.alert3a10MinVal,
          alert3a10Type: alert3a10Type !== undefined ? alert3a10Type : settings.alert3a10Type
        }
      });
    }

    return NextResponse.json({
      success: true,
      data: {
        alert3a10Enabled: settings.alert3a10Enabled,
        alert3a10Slack: settings.alert3a10Slack,
        alert3a10MinVal: settings.alert3a10MinVal ? parseFloat(settings.alert3a10MinVal.toString()) : 100000,
        alert3a10Type: settings.alert3a10Type
      }
    });
  } catch (error: any) {
    console.error("[3A10_ALERTS_PUT]", error);
    return NextResponse.json({ error: "Failed to update alert settings", details: error.message || String(error) }, { status: 500 });
  }
}
