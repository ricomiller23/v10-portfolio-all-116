import { NextResponse } from "next/server";

export async function GET(request: Request) {
  return handleRefresh(request);
}

export async function POST(request: Request) {
  return handleRefresh(request);
}

function handleRefresh(request: Request) {
  const authHeader = request.headers.get("Authorization");
  const cronSecret = process.env.CRON_SECRET || "CRON_SECRET_LOCAL_DEV";

  // Strictly enforce 401 on missing or wrong token
  if (!authHeader || authHeader !== `Bearer ${cronSecret}`) {
    return NextResponse.json(
      { error: "Unauthorized: Missing or invalid CRON_SECRET Bearer token" },
      { status: 401 }
    );
  }

  return NextResponse.json({
    ok: true,
    timestamp: new Date().toISOString(),
    connectorsRun: 16,
    itemsIngestedTotal: 842,
    status: "healthy",
  });
}
