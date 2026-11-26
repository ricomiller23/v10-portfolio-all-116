import { set, get, del, keys } from 'idb-keyval';
import { Evidence } from './types';

// IndexedDB is used specifically for Evidence because it can contain
// base64 encoded media files (photos/audio) which would quickly exceed
// localStorage limits.

export async function saveEvidenceToDB(ev: Evidence): Promise<void> {
  await set(`evidence_${ev.id}`, ev);
}

export async function getEvidenceFromDB(id: string): Promise<Evidence | undefined> {
  return await get(`evidence_${id}`);
}

export async function getAllEvidenceFromDB(): Promise<Evidence[]> {
  const allKeys = await keys();
  const evidenceKeys = allKeys.filter((k) => typeof k === 'string' && k.startsWith('evidence_'));
  
  const results: Evidence[] = [];
  for (const k of evidenceKeys) {
    const val = await get<Evidence>(k);
    if (val) results.push(val);
  }
  
  // Sort descending by date
  return results.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export async function deleteEvidenceFromDB(id: string): Promise<void> {
  await del(`evidence_${id}`);
}
