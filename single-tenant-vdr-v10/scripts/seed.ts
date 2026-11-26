import fs from 'fs';
import path from 'path';
import { getInitialStore } from '../db';

function runSeed() {
  const dataDir = path.join(process.cwd(), '.data');
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const initial = getInitialStore();
  const dbFile = path.join(dataDir, 'vdr-store.json');
  fs.writeFileSync(dbFile, JSON.stringify(initial, null, 2), 'utf-8');

  console.log('Project Cliff VDR data room initialized successfully.');
  console.log(`Filerooms: ${initial.filerooms.length}`);
  console.log(`Folders:   ${initial.folderNodes.length}`);
  console.log(`Documents: ${initial.documents.length}`);
  console.log(`Targets:   ${initial.dealTargets.length}`);
  console.log(`Findings:  ${initial.dealFindings.length}`);
}

runSeed();
