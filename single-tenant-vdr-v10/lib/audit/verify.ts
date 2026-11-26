import crypto from 'crypto';

export interface AuditLogEntry {
  id: string;
  sequenceNumber: number;
  previousHash: string;
  eventHash: string;
  userId: string;
  userEmail: string;
  action: string;
  resourceType: string;
  resourceId: string;
  ipAddress: string;
  userAgent: string;
  metadataJson: Record<string, any>;
  timestamp: string;
}

export function computePayloadHash(data: {
  sequenceNumber: number;
  previousHash: string;
  timestamp: string;
  userId: string;
  action: string;
  resourceType: string;
  resourceId: string;
  ipAddress: string;
  metadataJson: Record<string, any>;
}): string {
  const serialized = [
    data.sequenceNumber.toString(),
    data.previousHash,
    data.timestamp,
    data.userId,
    data.action,
    data.resourceType,
    data.resourceId,
    data.ipAddress,
    JSON.stringify(data.metadataJson || {})
  ].join('|');

  return crypto.createHash('sha256').update(serialized, 'utf-8').digest('hex');
}

export function verifyAuditChain(logs: AuditLogEntry[]): {
  isValid: boolean;
  totalEntries: number;
  brokenAtIndex?: number;
  expectedHash?: string;
  actualHash?: string;
  error?: string;
} {
  if (!logs || logs.length === 0) {
    return { isValid: true, totalEntries: 0 };
  }

  for (let i = 0; i < logs.length; i++) {
    const entry = logs[i];
    const expectedSeq = i + 1;

    if (entry.sequenceNumber !== expectedSeq) {
      return {
        isValid: false,
        totalEntries: logs.length,
        brokenAtIndex: i,
        error: `Sequence numbering discrepancy at index ${i}: expected ${expectedSeq}, found ${entry.sequenceNumber}`,
      };
    }

    const expectedPrevHash =
      i === 0
        ? '0000000000000000000000000000000000000000000000000000000000000000'
        : logs[i - 1].eventHash;

    if (entry.previousHash !== expectedPrevHash) {
      return {
        isValid: false,
        totalEntries: logs.length,
        brokenAtIndex: i,
        error: `Broken chain link at index ${i}: previousHash does not match entry ${i - 1}'s eventHash`,
      };
    }

    const calculatedHash = computePayloadHash({
      sequenceNumber: entry.sequenceNumber,
      previousHash: entry.previousHash,
      timestamp: entry.timestamp,
      userId: entry.userId,
      action: entry.action,
      resourceType: entry.resourceType,
      resourceId: entry.resourceId,
      ipAddress: entry.ipAddress,
      metadataJson: entry.metadataJson,
    });

    if (calculatedHash !== entry.eventHash) {
      return {
        isValid: false,
        totalEntries: logs.length,
        brokenAtIndex: i,
        expectedHash: calculatedHash,
        actualHash: entry.eventHash,
        error: `Cryptographic payload tampering detected at index ${i}: recorded hash does not match computed hash`,
      };
    }
  }

  return { isValid: true, totalEntries: logs.length };
}
