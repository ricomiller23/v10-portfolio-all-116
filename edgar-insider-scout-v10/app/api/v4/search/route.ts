import { db } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/api-utils';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  
  if (!q) return apiResponse([]);

  try {
    const results = await db.entityV4.findMany({
      where: {
        OR: [
          { name: { contains: q, mode: 'insensitive' } },
          { cik: { contains: q, mode: 'insensitive' } },
          { ticker: { contains: q, mode: 'insensitive' } },
        ]
      },
      take: 10
    });

    return apiResponse(results);
  } catch (error) {
    return apiError("Search failed", 500, error);
  }
}
