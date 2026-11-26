import { NextResponse } from 'next/server';
import { cookies } from 'next/headers';
import { getDbStore } from '../../../../db';
import { logAuditEvent } from '../../../../lib/audit/hash-chain';

export async function POST(req: Request) {
  try {
    const { userId } = await req.json();
    const store = getDbStore();
    const user = store.users.find((u: any) => u.id === userId);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    const cookieStore = await cookies();
    cookieStore.set('vdr_user_id', user.id, {
      path: '/',
      httpOnly: false, // Accessible for client-side evaluation
      sameSite: 'lax',
      maxAge: 60 * 60 * 24 * 7, // 7 days
    });

    logAuditEvent({
      userId: user.id,
      userEmail: user.email,
      action: 'ROLE_PERSPECTIVE_SWITCHED',
      resourceType: 'user',
      resourceId: user.id,
      metadataJson: { simulatedRole: user.role, organization: user.organization },
    });

    return NextResponse.json({ success: true, user: { id: user.id, role: user.role, email: user.email } });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
