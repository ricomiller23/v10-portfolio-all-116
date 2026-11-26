import { getDbStore, saveDbStore } from '../../db';
import { computePayloadHash, verifyAuditChain, AuditLogEntry } from './verify';

export { computePayloadHash, verifyAuditChain, type AuditLogEntry };

export interface AuditEventInput {
  userId: string;
  userEmail: string;
  action: string;
  resourceType: string;
  resourceId: string;
  ipAddress?: string;
  userAgent?: string;
  metadataJson?: Record<string, any>;
}

export function logAuditEvent(input: AuditEventInput): AuditLogEntry {
  const store = getDbStore();
  const logs = store.auditLogs || [];
  
  const lastEntry = logs.length > 0 ? logs[logs.length - 1] : null;
  const sequenceNumber = lastEntry ? lastEntry.sequenceNumber + 1 : 1;
  const previousHash = lastEntry
    ? lastEntry.eventHash
    : '0000000000000000000000000000000000000000000000000000000000000000';
  
  const timestamp = new Date().toISOString();
  const ipAddress = input.ipAddress || '127.0.0.1';
  const userAgent = input.userAgent || 'Unknown Agent';
  const metadataJson = input.metadataJson || {};

  const eventHash = computePayloadHash({
    sequenceNumber,
    previousHash,
    timestamp,
    userId: input.userId,
    action: input.action,
    resourceType: input.resourceType,
    resourceId: input.resourceId,
    ipAddress,
    metadataJson,
  });

  const entry: AuditLogEntry = {
    id: `aud-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
    sequenceNumber,
    previousHash,
    eventHash,
    userId: input.userId,
    userEmail: input.userEmail,
    action: input.action,
    resourceType: input.resourceType,
    resourceId: input.resourceId,
    ipAddress,
    userAgent,
    metadataJson,
    timestamp,
  };

  store.auditLogs.push(entry);
  saveDbStore(store);

  return entry;
}
