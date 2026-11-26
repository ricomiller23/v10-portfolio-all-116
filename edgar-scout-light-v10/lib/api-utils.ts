import { NextResponse } from 'next/server';

/**
 * Version 4 Standard API Response Wrapper
 * Handles BigInt, Decimal, and Date serialization automatically.
 */
export function apiResponse(data: unknown, status: number = 200, meta?: unknown) {
  const serialized = JSON.parse(
    JSON.stringify(data, (key, value) => {
      // Handle BigInt
      if (typeof value === 'bigint') return value.toString();
      
      // Handle Prisma Decimal
      if (value && typeof value === 'object' && (value.constructor?.name === 'Decimal' || value.d)) {
        return value.toString();
      }
      
      return value;
    })
  );

  return NextResponse.json(
    { 
      success: status < 400,
      data: serialized, 
      meta,
      timestamp: new Date().toISOString()
    }, 
    { status }
  );
}

export function apiError(message: string, status: number = 500, error?: unknown) {
  console.error(`[API_ERROR] ${message}:`, error);
  return NextResponse.json(
    { 
      success: false,
      error: message,
      details: process.env.NODE_ENV === 'development' ? error : undefined,
      timestamp: new Date().toISOString()
    }, 
    { status }
  );
}
