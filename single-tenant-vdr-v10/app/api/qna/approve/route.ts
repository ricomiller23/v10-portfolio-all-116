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
      action: 'APPROVE_QNA',
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: auth.reason || 'Approval reserved for Lead Counsel/Admin' }, { status: 403 });
    }

    const { answerId } = await req.json();
    const store = getDbStore();
    const answer = store.qnaAnswers.find((a: any) => a.id === answerId);

    if (!answer) {
      return NextResponse.json({ error: 'Answer not found' }, { status: 404 });
    }

    answer.isApproved = true;
    answer.approvedByUserId = currentUser.id;
    answer.approvedAt = new Date().toISOString();

    const question = store.qnaQuestions.find((q: any) => q.id === answer.questionId);
    if (question) {
      question.status = 'approved_answered';
    }

    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: 'QUESTION_ANSWER_APPROVED',
      resourceType: 'qna_answer',
      resourceId: answerId,
      metadataJson: { questionId: answer.questionId },
    });

    return NextResponse.json({ success: true, answer });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
