import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

const dataFilePath = path.join(process.cwd(), 'data', 'lawyer-candidates.json');

export async function GET(request: Request) {
  try {
    if (!fs.existsSync(dataFilePath)) {
      return NextResponse.json({ error: "Candidate database not found" }, { status: 404 });
    }
    const fileContent = fs.readFileSync(dataFilePath, 'utf8');
    const candidates = JSON.parse(fileContent);

    const { searchParams } = new URL(request.url);
    const query = (searchParams.get('q') || '').toLowerCase().trim();
    const tier = searchParams.get('tier') || 'all';
    const stage = searchParams.get('stage') || 'all';
    const firmTier = searchParams.get('firmTier') || 'all';
    const timeZone = searchParams.get('timeZone') || 'all';
    const sortBy = searchParams.get('sortBy') || '';

    let filtered = [...candidates];

    if (query) {
      filtered = filtered.filter((c: any) => {
        return (
          c.name.toLowerCase().includes(query) ||
          c.firm.toLowerCase().includes(query) ||
          c.email.toLowerCase().includes(query) ||
          c.city.toLowerCase().includes(query) ||
          (c.timeZone || "").toLowerCase().includes(query) ||
          (c.timeZoneLabel || "").toLowerCase().includes(query) ||
          (c.notes || "").toLowerCase().includes(query) ||
          (c.pipelineStage || "").toLowerCase().includes(query) ||
          (c.representedClients && c.representedClients.some((cl: any) => 
            cl.ticker.toLowerCase().includes(query) || cl.name.toLowerCase().includes(query)
          ))
        );
      });
    }

    if (tier !== 'all') {
      filtered = filtered.filter((c: any) => c.bookTier.toLowerCase().includes(tier.toLowerCase()));
    }

    if (stage !== 'all') {
      filtered = filtered.filter((c: any) => c.pipelineStage.toLowerCase() === stage.toLowerCase());
    }

    if (firmTier !== 'all') {
      filtered = filtered.filter((c: any) => c.firmTier.toLowerCase().includes(firmTier.toLowerCase()));
    }

    if (timeZone !== 'all') {
      filtered = filtered.filter((c: any) => (c.timeZone || '').toUpperCase() === timeZone.toUpperCase());
    }

    if (sortBy === 'tzAsc') {
      filtered.sort((a: any, b: any) => (a.timeZoneOrder ?? 99) - (b.timeZoneOrder ?? 99) || (b.portableRevenueEstimate || 0) - (a.portableRevenueEstimate || 0));
    } else if (sortBy === 'tzDesc') {
      filtered.sort((a: any, b: any) => (b.timeZoneOrder ?? 0) - (a.timeZoneOrder ?? 0) || (b.portableRevenueEstimate || 0) - (a.portableRevenueEstimate || 0));
    }

    return NextResponse.json({
      total: candidates.length,
      filteredCount: filtered.length,
      candidates: filtered
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { id, pipelineStage, notes, dripStage, lastContactedAt } = body;

    if (!id) {
      return NextResponse.json({ error: "Candidate ID required" }, { status: 400 });
    }

    if (!fs.existsSync(dataFilePath)) {
      return NextResponse.json({ error: "Candidate database not found" }, { status: 404 });
    }

    const fileContent = fs.readFileSync(dataFilePath, 'utf8');
    const candidates = JSON.parse(fileContent);

    const targetIdx = candidates.findIndex((c: any) => c.id === id);
    if (targetIdx === -1) {
      return NextResponse.json({ error: "Candidate not found" }, { status: 404 });
    }

    if (pipelineStage !== undefined) candidates[targetIdx].pipelineStage = pipelineStage;
    if (notes !== undefined) candidates[targetIdx].notes = notes;
    if (dripStage !== undefined) candidates[targetIdx].dripStage = dripStage;
    if (lastContactedAt !== undefined) candidates[targetIdx].lastContactedAt = lastContactedAt;

    fs.writeFileSync(dataFilePath, JSON.stringify(candidates, null, 2), 'utf8');

    return NextResponse.json({
      success: true,
      candidate: candidates[targetIdx]
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
