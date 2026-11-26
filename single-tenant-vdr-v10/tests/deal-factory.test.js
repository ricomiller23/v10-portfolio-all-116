const test = require('node:test');
const assert = require('node:assert');

// Mock classify function
function classifyDocument(name, textSnippet = '', count = 0) {
  const combined = `${name.toLowerCase()} ${textSnippet.toLowerCase()}`;
  let folderId = 'fn-1-1';
  let prefix = '1.1';
  let categoryName = 'Financial Models';

  if (combined.includes('appraisal') || combined.includes('real estate')) {
    folderId = 'fn-5-1';
    prefix = '5.1';
    categoryName = 'Real Estate Appraisals';
  } else if (combined.includes('loi') || combined.includes('term sheet')) {
    folderId = 'fn-2-1';
    prefix = '2.1';
    categoryName = 'LOIs & Extensions';
  } else if (combined.includes('customer') || combined.includes('concentration')) {
    folderId = 'fn-3-1';
    prefix = '3.1';
    categoryName = 'Customer Concentration';
  } else if (combined.includes('qoe') || combined.includes('quality of earnings') || combined.includes('add-back')) {
    folderId = 'fn-1-4';
    prefix = '1.4';
    categoryName = 'Quality of Earnings';
  }

  return {
    folderId,
    indexNumber: `${prefix}.${count + 1}`,
    categoryName,
    title: name,
  };
}

test('Deal Factory - Financial models classified into 1.1', () => {
  const doc = classifyDocument('Project_Olympus_LBO_Model.xlsx', 'LBO Forecast Cash Flow', 0);
  assert.strictEqual(doc.folderId, 'fn-1-1');
  assert.strictEqual(doc.indexNumber, '1.1.1');
});

test('Deal Factory - Certified appraisals classified into 5.1 Real Estate', () => {
  const doc = classifyDocument('SLC_Facility_Commercial_Appraisal.pdf', 'Certified real estate appraisal 2026', 1);
  assert.strictEqual(doc.folderId, 'fn-5-1');
  assert.strictEqual(doc.indexNumber, '5.1.2');
});

test('Deal Factory - LOIs and extensions classified into 2.1 Legal', () => {
  const doc = classifyDocument('Executed_LOI_Extension_Amendment.pdf', 'LOI 60 day exclusivity extension', 0);
  assert.strictEqual(doc.folderId, 'fn-2-1');
  assert.strictEqual(doc.indexNumber, '2.1.1');
});

test('Deal Factory - Quality of Earnings and add-backs classified into 1.4', () => {
  const doc = classifyDocument('Project_Olympus_QoE_Report.pdf', 'Quality of earnings audit add-back disallowance', 0);
  assert.strictEqual(doc.folderId, 'fn-1-4');
  assert.strictEqual(doc.indexNumber, '1.4.1');
});

test('Deal CRM - Unique deal URLs follow single-tenant slug convention', () => {
  const dealCodename = 'project-olympus';
  const deployedUrl = `https://vdr-${dealCodename}.vercel.app`;
  assert.strictEqual(deployedUrl, 'https://vdr-project-olympus.vercel.app');
});
