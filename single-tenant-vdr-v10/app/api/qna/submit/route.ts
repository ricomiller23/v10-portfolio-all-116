import { NextResponse } from 'next/server';
import { getCurrentUser } from '../../../../lib/auth/session';
import { authorize } from '../../../../lib/auth/authorize';
import { getDbStore, saveDbStore } from '../../../../db';
import { logAuditEvent } from '../../../../lib/audit/hash-chain';

export async function POST(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    const auth = authorize({
      user: currentUser,
      action: 'ASK_QNA',
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: auth.reason || 'Unauthorized' }, { status: 403 });
    }

    const { subject, body, categoryId, priority, linkedDocumentId } = await req.json();
    if (!subject || !body) {
      return NextResponse.json({ error: 'Subject and body are required' }, { status: 400 });
    }

    const store = getDbStore();
    const newQId = `q-${Date.now()}`;
    const newQuestion = {
      id: newQId,
      categoryId: categoryId || 'qc-1',
      submittedByUserId: currentUser.id,
      submittingTeamId: currentUser.teamId || 't-buyer-alpha',
      subject,
      body,
      priority: priority || 'normal',
      status: 'open',
      assignedToUserId: null,
      linkedDocumentId: linkedDocumentId || null,
      createdAt: new Date().toISOString(),
    };

    store.qnaQuestions.unshift(newQuestion);
    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'QUESTION_SUBMITTED',
      resourceType: 'qna_question',
      resourceId: newQId,
      metadataJson: {
        subject,
        priority: newQuestion.priority,
        teamId: newQuestion.submittingTeamId,
      },
    });

    return NextResponse.json({ success: true, question: newQuestion });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
