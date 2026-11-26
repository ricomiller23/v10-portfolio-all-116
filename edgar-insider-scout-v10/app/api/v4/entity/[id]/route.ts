import { db } from '@/lib/db';
import { apiResponse, apiError } from '@/lib/api-utils';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const entity = await db.entityV4.findUnique({
      where: { id: params.id },
      include: {
        filingsAsIssuer: {
          orderBy: { filedAt: 'desc' },
          take: 20
        },
        filingsAsInsider: {
          orderBy: { filedAt: 'desc' },
          take: 20
        },
        contacts: true
      }
    });

    if (!entity) return apiError("Entity not found", 404);

    return apiResponse(entity);
  } catch (error) {
    return apiError("Failed to fetch entity details", 500, error);
  }
}
