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
      action: 'ANSWER_QNA',
    });

    if (!auth.authorized) {
      return NextResponse.json({ error: auth.reason || 'Unauthorized' }, { status: 403 });
    }

    const { questionId, answerText, linkedDocumentIds, isDraft } = await req.json();
    const store = getDbStore();
    const question = store.qnaQuestions.find((q: any) => q.id === questionId);

    if (!question) {
      return NextResponse.json({ error: 'Question not found' }, { status: 404 });
    }

    const answerId = `a-${Date.now()}`;
    const isAdmin = currentUser.role === 'admin';
    const isApproved = isAdmin && !isDraft;

    const newAnswer = {
      id: answerId,
      questionId,
      answeredByUserId: currentUser.id,
      answerText,
      linkedDocumentIds: linkedDocumentIds || [],
      isApproved,
      approvedByUserId: isApproved ? currentUser.id : null,
      approvedAt: isApproved ? new Date().toISOString() : null,
      createdAt: new Date().toISOString(),
    };

    store.qnaAnswers.push(newAnswer);
    question.status = isApproved ? 'approved_answered' : 'draft_answered';
    saveDbStore(store);

    logAuditEvent({
      userId: currentUser.id,
      userEmail: currentUser.email,
      action: isApproved ? 'QUESTION_ANSWER_PUBLISHED' : 'QUESTION_ANSWER_DRAFTED',
      resourceType: 'qna_answer',
      resourceId: answerId,
      metadataJson: { questionId, isApproved },
    });

    return NextResponse.json({ success: true, answer: newAnswer, questionStatus: question.status });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
