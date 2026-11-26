import { NextResponse } from 'next/server';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ ticker: string }> }
) {
  const { ticker } = await params;
  
  // Mock price data generation
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
  const basePrice = Math.random() * 0.1;
  
  const data = days.map((day, i) => ({
    name: day,
    price: basePrice + (Math.random() * 0.01 * (i + 1)),
  }));

  return NextResponse.json({ data });
}
