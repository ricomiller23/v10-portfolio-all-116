const test = require('node:test');
const assert = require('node:assert');

// In node test, we test the authorize logic
function simulateAuthorize(user, action, projectState = 'launched', doc = null) {
  if (!user || !user.isActive) {
    return { authorized: false, reason: 'User account is inactive or disabled' };
  }

  if (projectState === 'setup') {
    if (user.role === 'admin' || user.role === 'seller_team') {
      return { authorized: true };
    }
    return { authorized: false, reason: 'Deal room is in setup phase' };
  }

  if (projectState === 'archived') {
    if (action === 'BROWSE_INDEX' || action === 'VIEW_PAGE') {
      return { authorized: true };
    }
    return { authorized: false, reason: 'Deal room is archived and read-only' };
  }

  if (!user.ndaAcceptedAt && user.role !== 'admin') {
    return { authorized: false, reason: 'Must sign NDA' };
  }

  switch (action) {
    case 'CLOSE_OUT_PURGE':
    case 'MANAGE_PERMISSIONS':
    case 'VIEW_AUDIT_LOGS':
      return user.role === 'admin'
        ? { authorized: true }
        : { authorized: false, reason: 'Admin only' };

    case 'VIEW_DEAL_INTEL':
    case 'UPLOAD_DOC':
    case 'ANSWER_QNA':
      return user.role === 'admin' || user.role === 'seller_team'
        ? { authorized: true }
        : { authorized: false, reason: 'Internal deal team only' };

    case 'APPROVE_QNA':
      return user.role === 'admin'
        ? { authorized: true }
        : { authorized: false, reason: 'Approval reserved for Admin' };

    case 'ASK_QNA':
      return user.role === 'admin' || user.role === 'reviewer' || user.role === 'question_only'
        ? { authorized: true }
        : { authorized: false, reason: 'Viewer cannot ask' };

    case 'VIEW_ALL_QNA':
      return user.role === 'admin' || user.role === 'seller_team'
        ? { authorized: true }
        : { authorized: false, reason: 'Competitor isolation' };

    case 'VIEW_OWN_QNA':
      return user.role !== 'viewer'
        ? { authorized: true }
        : { authorized: false, reason: 'Viewer has no Q&A' };

    case 'BROWSE_INDEX':
      return { authorized: true };

    case 'VIEW_PAGE':
      if (user.role === 'question_only') {
        return { authorized: false, reason: 'Question-only cannot view pages' };
      }
      return { authorized: true };

    case 'DOWNLOAD_FILE':
      if (user.role === 'admin' || user.role === 'seller_team') return { authorized: true };
      if (doc && doc.allowDownload) return { authorized: true };
      return { authorized: false, reason: 'Download restricted by VDR policy' };

    default:
      return { authorized: false, reason: 'Deny by default' };
  }
}

test('Auth Matrix - Deny-by-default on unauthenticated or inactive users', () => {
  const inactiveUser = { id: 'u-1', role: 'reviewer', isActive: false, ndaAcceptedAt: '2026-01-01' };
  const res = simulateAuthorize(inactiveUser, 'BROWSE_INDEX');
  assert.strictEqual(res.authorized, false);
});

test('Auth Matrix - Outside reviewer blocked before signing NDA', () => {
  const unsignedReviewer = { id: 'u-2', role: 'reviewer', isActive: true, ndaAcceptedAt: null };
  const res = simulateAuthorize(unsignedReviewer, 'BROWSE_INDEX');
  assert.strictEqual(res.authorized, false);
  assert.match(res.reason, /NDA/);
});

test('Auth Matrix - Outside reviewer denied downloading protected documents by default', () => {
  const reviewer = { id: 'u-3', role: 'reviewer', isActive: true, ndaAcceptedAt: '2026-01-01' };
  const protectedDoc = { id: 'doc-1', allowDownload: false };
  const res = simulateAuthorize(reviewer, 'DOWNLOAD_FILE', 'launched', protectedDoc);
  assert.strictEqual(res.authorized, false);
});

test('Auth Matrix - Admin permitted to download and inspect audit logs', () => {
  const admin = { id: 'u-admin', role: 'admin', isActive: true, ndaAcceptedAt: '2026-01-01' };
  assert.strictEqual(simulateAuthorize(admin, 'DOWNLOAD_FILE').authorized, true);
  assert.strictEqual(simulateAuthorize(admin, 'VIEW_AUDIT_LOGS').authorized, true);
  assert.strictEqual(simulateAuthorize(admin, 'CLOSE_OUT_PURGE').authorized, true);
});

test('Auth Matrix - Question-only role cannot view document pages', () => {
  const questionOnlyUser = { id: 'u-qo', role: 'question_only', isActive: true, ndaAcceptedAt: '2026-01-01' };
  assert.strictEqual(simulateAuthorize(questionOnlyUser, 'VIEW_PAGE').authorized, false);
  assert.strictEqual(simulateAuthorize(questionOnlyUser, 'ASK_QNA').authorized, true);
});

test('Auth Matrix - Competitor Q&A isolation enforced', () => {
  const reviewer = { id: 'u-rev', role: 'reviewer', isActive: true, ndaAcceptedAt: '2026-01-01' };
  assert.strictEqual(simulateAuthorize(reviewer, 'VIEW_ALL_QNA').authorized, false);
  assert.strictEqual(simulateAuthorize(reviewer, 'VIEW_OWN_QNA').authorized, true);
});

test('Auth Matrix - Deal room in setup phase blocks all non-deal-team users', () => {
  const reviewer = { id: 'u-rev', role: 'reviewer', isActive: true, ndaAcceptedAt: '2026-01-01' };
  const admin = { id: 'u-admin', role: 'admin', isActive: true, ndaAcceptedAt: '2026-01-01' };
  assert.strictEqual(simulateAuthorize(reviewer, 'BROWSE_INDEX', 'setup').authorized, false);
  assert.strictEqual(simulateAuthorize(admin, 'BROWSE_INDEX', 'setup').authorized, true);
});
