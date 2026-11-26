const test = require('node:test');
const assert = require('node:assert');
const crypto = require('crypto');

function computePayloadHash(data) {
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

function verifyAuditChain(logs) {
  if (!logs || logs.length === 0) return { isValid: true, totalEntries: 0 };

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

test('Audit Hash-Chain - Valid sequence passes cryptographic verification', () => {
  const t0 = '2026-10-17T10:00:00.000Z';
  const prev0 = '0000000000000000000000000000000000000000000000000000000000000000';
  const hash0 = computePayloadHash({
    sequenceNumber: 1,
    previousHash: prev0,
    timestamp: t0,
    userId: 'u-admin',
    action: 'PROJECT_PROVISIONED',
    resourceType: 'project',
    resourceId: 'project-cliff',
    ipAddress: '127.0.0.1',
    metadataJson: {},
  });

  const entry0 = {
    sequenceNumber: 1,
    previousHash: prev0,
    timestamp: t0,
    userId: 'u-admin',
    action: 'PROJECT_PROVISIONED',
    resourceType: 'project',
    resourceId: 'project-cliff',
    ipAddress: '127.0.0.1',
    metadataJson: {},
    eventHash: hash0,
  };

  const t1 = '2026-10-17T10:05:00.000Z';
  const hash1 = computePayloadHash({
    sequenceNumber: 2,
    previousHash: hash0,
    timestamp: t1,
    userId: 'u-reviewer-1',
    action: 'DOCUMENT_VIEWED',
    resourceType: 'document',
    resourceId: 'doc-1',
    ipAddress: '127.0.0.1',
    metadataJson: { title: 'Consolidated Model' },
  });

  const entry1 = {
    sequenceNumber: 2,
    previousHash: hash0,
    timestamp: t1,
    userId: 'u-reviewer-1',
    action: 'DOCUMENT_VIEWED',
    resourceType: 'document',
    resourceId: 'doc-1',
    ipAddress: '127.0.0.1',
    metadataJson: { title: 'Consolidated Model' },
    eventHash: hash1,
  };

  const verification = verifyAuditChain([entry0, entry1]);
  assert.strictEqual(verification.isValid, true);
  assert.strictEqual(verification.totalEntries, 2);
});

test('Audit Hash-Chain - Tampered payload is detected and rejected', () => {
  const t0 = '2026-10-17T10:00:00.000Z';
  const prev0 = '0000000000000000000000000000000000000000000000000000000000000000';
  const hash0 = computePayloadHash({
    sequenceNumber: 1,
    previousHash: prev0,
    timestamp: t0,
    userId: 'u-admin',
    action: 'PROJECT_PROVISIONED',
    resourceType: 'project',
    resourceId: 'project-cliff',
    ipAddress: '127.0.0.1',
    metadataJson: {},
  });

  const entry0 = {
    sequenceNumber: 1,
    previousHash: prev0,
    timestamp: t0,
    userId: 'u-admin',
    action: 'PROJECT_PROVISIONED',
    resourceType: 'project',
    resourceId: 'project-cliff',
    ipAddress: '127.0.0.1',
    metadataJson: {},
    eventHash: hash0,
  };

  // Malicious tampering: change action from VIEW to DOWNLOAD without recomputing hash
  const tamperedEntry = {
    sequenceNumber: 2,
    previousHash: hash0,
    timestamp: '2026-10-17T10:05:00.000Z',
    userId: 'u-reviewer-1',
    action: 'MALICIOUS_TAMPERED_ACTION',
    resourceType: 'document',
    resourceId: 'doc-1',
    ipAddress: '127.0.0.1',
    metadataJson: {},
    eventHash: 'fake_hash_123',
  };

  const verification = verifyAuditChain([entry0, tamperedEntry]);
  assert.strictEqual(verification.isValid, false);
  assert.strictEqual(verification.brokenAtIndex, 1);
  assert.match(verification.error, /Cryptographic payload tampering/);
});
