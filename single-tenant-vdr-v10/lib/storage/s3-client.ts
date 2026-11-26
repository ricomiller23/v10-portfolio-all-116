import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const STORAGE_DIR = process.env.VERCEL ? path.join('/tmp', 'files') : path.join(process.cwd(), '.data', 'files');
const memoryFileMap = new Map<string, Buffer>();

function ensureStorageDir() {
  try {
    if (!fs.existsSync(STORAGE_DIR)) {
      fs.mkdirSync(STORAGE_DIR, { recursive: true });
    }
  } catch (err) {}
}

// Optional Cloudflare R2 / AWS S3 Client
const hasS3Config = !!(process.env.S3_BUCKET && process.env.S3_ACCESS_KEY_ID && process.env.S3_SECRET_ACCESS_KEY);

const s3Client = hasS3Config
  ? new S3Client({
      region: process.env.S3_REGION || 'auto',
      endpoint: process.env.S3_ENDPOINT, // e.g. https://<account_id>.r2.cloudflarestorage.com
      credentials: {
        accessKeyId: process.env.S3_ACCESS_KEY_ID || '',
        secretAccessKey: process.env.S3_SECRET_ACCESS_KEY || '',
      },
    })
  : null;

export interface PresignedUrlResult {
  url: string;
  expiresInSeconds: number;
  token?: string;
}

// In-memory token store for 60-second secure temporary viewing tokens
const activeViewTokens = new Map<string, { docId: string; userEmail: string; expiresAt: number }>();

export function generateSecureViewToken(docId: string, userEmail: string, ttlSeconds: number = 60): string {
  const token = crypto.randomBytes(32).toString('hex');
  const expiresAt = Date.now() + ttlSeconds * 1000;
  activeViewTokens.set(token, { docId, userEmail, expiresAt });
  return token;
}

export function validateViewToken(token: string): { valid: boolean; docId?: string; userEmail?: string } {
  const record = activeViewTokens.get(token);
  if (!record) return { valid: false };
  if (Date.now() > record.expiresAt) {
    activeViewTokens.delete(token);
    return { valid: false };
  }
  return { valid: true, docId: record.docId, userEmail: record.userEmail };
}

/**
 * Returns raw document buffer from S3 or local fallback storage.
 */
export async function getDocumentBytes(storageKey: string): Promise<Buffer | null> {
  if (hasS3Config && s3Client) {
    try {
      const cmd = new GetObjectCommand({
        Bucket: process.env.S3_BUCKET!,
        Key: storageKey,
      });
      const res = await s3Client.send(cmd);
      const stream = res.Body as any;
      const chunks: Buffer[] = [];
      for await (const chunk of stream) {
        chunks.push(typeof chunk === 'string' ? Buffer.from(chunk) : chunk);
      }
      return Buffer.concat(chunks);
    } catch (err) {
      console.error('S3 fetch error, trying local storage:', err);
    }
  }

  if (memoryFileMap.has(storageKey)) {
    return memoryFileMap.get(storageKey)!;
  }

  // Local fallback
  try {
    ensureStorageDir();
    const filePath = path.join(STORAGE_DIR, path.basename(storageKey));
    if (fs.existsSync(filePath)) {
      return fs.readFileSync(filePath);
    }
  } catch (err) {}

  return null;
}

/**
 * Saves document bytes directly to local storage or S3
 */
export async function putDocumentBytes(storageKey: string, bytes: Buffer): Promise<void> {
  if (hasS3Config && s3Client) {
    const cmd = new PutObjectCommand({
      Bucket: process.env.S3_BUCKET!,
      Key: storageKey,
      Body: bytes,
      ContentType: 'application/pdf',
    });
    await s3Client.send(cmd);
    return;
  }

  memoryFileMap.set(storageKey, bytes);
  try {
    ensureStorageDir();
    const filePath = path.join(STORAGE_DIR, path.basename(storageKey));
    fs.writeFileSync(filePath, bytes);
  } catch (err) {}
}

/**
 * Generates an upload token/URL for direct-to-storage client upload
 */
export async function generateUploadUrl(storageKey: string, contentType: string = 'application/pdf'): Promise<PresignedUrlResult> {
  const ttl = 60; // 60 seconds
  if (hasS3Config && s3Client) {
    const cmd = new PutObjectCommand({
      Bucket: process.env.S3_BUCKET!,
      Key: storageKey,
      ContentType: contentType,
    });
    const url = await getSignedUrl(s3Client, cmd, { expiresIn: ttl });
    return { url, expiresInSeconds: ttl };
  }

  // Fallback endpoint in API
  const token = generateSecureViewToken(storageKey, 'upload-client', ttl);
  return {
    url: `/api/documents/upload-direct?token=${token}&key=${encodeURIComponent(storageKey)}`,
    expiresInSeconds: ttl,
    token,
  };
}
