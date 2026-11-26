import { db } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/api-utils';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const limit = parseInt(searchParams.get('limit') || '50');
  
  try {
    const filings = await db.filingV4.findMany({
      orderBy: { filedAt: 'desc' },
      take: limit,
      include: {
        issuer: true,
        insider: true
      }
    });

    return apiResponse(filings);
  } catch (error) {
    return apiError("Failed to fetch V4 filings", 500, error);
  }
}
