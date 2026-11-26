import { getDbStore } from '../../db';

export type VdrAction =
  | 'ACCESS_PROJECT'
  | 'BROWSE_INDEX'
  | 'VIEW_PAGE'
  | 'DOWNLOAD_FILE'
  | 'ASK_QNA'
  | 'VIEW_OWN_QNA'
  | 'VIEW_ALL_QNA'
  | 'ANSWER_QNA'
  | 'APPROVE_QNA'
  | 'UPLOAD_DOC'
  | 'MANAGE_PERMISSIONS'
  | 'VIEW_DEAL_INTEL'
  | 'VIEW_AUDIT_LOGS'
  | 'CLOSE_OUT_PURGE';

export interface AuthorizeContext {
  user: {
    id: string;
    email: string;
    role: 'admin' | 'seller_team' | 'reviewer' | 'question_only' | 'viewer';
    teamId?: string | null;
    ndaAcceptedAt?: string | null;
    isActive: boolean;
    ip?: string;
    ipAllowlist?: string[] | null;
    accessExpiresAt?: string | null;
  };
  action: VdrAction;
  resourceType?: 'project' | 'fileroom' | 'folder' | 'document';
  resourceId?: string;
}

export interface AuthorizationResult {
  authorized: boolean;
  reason?: string;
}

export function authorize(ctx: AuthorizeContext): AuthorizationResult {
  const { user, action, resourceType, resourceId } = ctx;
  const store = getDbStore();
  const projectState = store.dealTerms.state; // 'setup', 'pre_launch', 'launched', 'closing', 'archived'

  // 1. Inactive or missing user check
  if (!user || !user.isActive) {
    return { authorized: false, reason: 'User account is inactive or disabled' };
  }

  // 2. Access expiration check
  if (user.accessExpiresAt && new Date(user.accessExpiresAt) < new Date()) {
    return { authorized: false, reason: 'User access period has expired' };
  }

  // 3. IP Allowlist check (if configured)
  if (user.ipAllowlist && user.ipAllowlist.length > 0 && ctx.user.ip) {
    if (!user.ipAllowlist.includes(ctx.user.ip) && !user.ipAllowlist.includes('127.0.0.1')) {
      return { authorized: false, reason: 'Access denied: Client IP is not in designated allowlist' };
    }
  }

  // 4. Project State Enforcement
  if (projectState === 'archived') {
    return { authorized: false, reason: 'Project is archived and permanently sealed' };
  }

  if ((projectState === 'setup' || projectState === 'pre_launch') && user.role !== 'admin') {
    return { authorized: false, reason: `Room is in ${projectState.replace('_', ' ')} phase. Access restricted to System Admins.` };
  }

  // 5. NDA Click-Through Gate (Non-admins must accept NDA before accessing files or Q&A)
  if (action !== 'ACCESS_PROJECT' && user.role !== 'admin' && !user.ndaAcceptedAt) {
    return { authorized: false, reason: 'Mandatory Non-Disclosure Agreement must be signed before accessing materials' };
  }

  // 6. Role & Action Permitted Matrix
  switch (action) {
    case 'ACCESS_PROJECT':
      return { authorized: true };

    case 'CLOSE_OUT_PURGE':
    case 'MANAGE_PERMISSIONS':
      return user.role === 'admin'
        ? { authorized: true }
        : { authorized: false, reason: 'Privileged administration action required' };

    case 'VIEW_AUDIT_LOGS':
      return user.role === 'admin'
        ? { authorized: true }
        : { authorized: false, reason: 'Audit trail restricted to Lead Admin' };

    case 'VIEW_DEAL_INTEL':
      // Deal Intelligence is internal to sponsor and seller leadership
      return user.role === 'admin' || user.role === 'seller_team'
        ? { authorized: true }
        : { authorized: false, reason: 'Deal intelligence and findings register is strictly internal' };

    case 'UPLOAD_DOC':
      return user.role === 'admin' || user.role === 'seller_team'
        ? { authorized: true }
        : { authorized: false, reason: 'External reviewers do not possess upload permissions' };

    case 'APPROVE_QNA':
      return user.role === 'admin'
        ? { authorized: true }
        : { authorized: false, reason: 'Q&A answer approval reserved for Lead Counsel/Admin' };

    case 'ANSWER_QNA':
      return user.role === 'admin' || user.role === 'seller_team'
        ? { authorized: true }
        : { authorized: false, reason: 'Only the deal team can respond to inquiries' };

    case 'ASK_QNA':
      return user.role === 'admin' || user.role === 'reviewer' || user.role === 'question_only'
        ? { authorized: true }
        : { authorized: false, reason: 'Viewer role does not possess Q&A submission rights' };

    case 'VIEW_ALL_QNA':
      // Admin and seller team can see all questions; reviewers can only see questions from their own team
      return user.role === 'admin' || user.role === 'seller_team'
        ? { authorized: true }
        : { authorized: false, reason: 'Competitor Q&A isolation policy enforced' };

    case 'VIEW_OWN_QNA':
      return user.role !== 'viewer'
        ? { authorized: true }
        : { authorized: false, reason: 'Viewer role has no Q&A access' };

    case 'BROWSE_INDEX':
      // Everyone who passed NDA can browse permitted folders
      return { authorized: true };

    case 'VIEW_PAGE':
      if (user.role === 'question_only') {
        return { authorized: false, reason: 'Question-Only role cannot view document pages' };
      }
      // Check Granular Folder/Document Grant
      if (resourceType === 'document' && resourceId) {
        const doc = store.documents.find((d: any) => d.id === resourceId);
        if (!doc) return { authorized: false, reason: 'Document does not exist' };
        if (doc.isOriginalRestricted && user.role !== 'admin') {
          return { authorized: false, reason: 'Document is restricted to system administrators' };
        }
      }
      return { authorized: true };

    case 'DOWNLOAD_FILE':
      if (user.role === 'admin') return { authorized: true };
      if (user.role === 'seller_team') return { authorized: true };
      // Reviewers are denied download by default unless specifically granted on that document
      if (resourceType === 'document' && resourceId) {
        const doc = store.documents.find((d: any) => d.id === resourceId);
        if (doc && doc.allowDownload) return { authorized: true };
      }
      return { authorized: false, reason: 'File downloading is restricted under strict VDR policy' };

    default:
      return { authorized: false, reason: 'Deny by default' };
  }
}
