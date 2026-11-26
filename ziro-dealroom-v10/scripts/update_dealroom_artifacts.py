import json, os, re

# 1. Update data/dealroom_db.json
with open('data/dealroom_db.json', 'r') as f:
    db = json.load(f)

# Update D-02 (Consumer Product Pitch Deck)
d02 = db['documents']['D-02']
d02['title'] = 'Consumer Product Pitch Deck (Final v6)'
for v in d02['versions']:
    v['isCurrent'] = False
d02['versions'].append({
    'id': 'ver-d-02-v6',
    'documentId': 'doc-d-02',
    'version': 6,
    'fileUrl': '/docs/ZIRO_Consumer_Pitch_v6.pdf',
    'fileName': 'ZIRO_Consumer_Pitch_v6.pdf',
    'mime': 'application/pdf',
    'size': 398966,
    'sha256': 'd968d1b1bfe6a8569da374afb36abf008bb8a38c6480c959d795a410f618a203',
    'changeNote': 'Final customer-facing presentation v6 detailing sublingual peptide delivery mechanism, consumer app, and UK/Ireland roll-out.',
    'uploadedBy': 'Kelly Kirchhoff',
    'uploadedAt': '2026-10-16T08:18:00Z',
    'isCurrent': True
})

# Update D-03 (Investor Pitch Deck)
d03 = db['documents']['D-03']
d03['title'] = 'Investor Pitch Deck (Final v6)'
for v in d03['versions']:
    v['isCurrent'] = False
d03['versions'].append({
    'id': 'ver-d-03-v6',
    'documentId': 'doc-d-03',
    'version': 6,
    'fileUrl': '/docs/ZIRO_Investor_Pitch_v6.pdf',
    'fileName': 'ZIRO_Investor_Pitch_v6.pdf',
    'mime': 'application/pdf',
    'size': 446009,
    'sha256': '0c2fca054dab757a50f533b2309b8870b21b4c7682c3ad8ddc9fd1d691c0a44d',
    'changeNote': 'Final institutional investor pitch deck v6 detailing orally dissolvable peptides, converging categories ($295B + $16.1B), unit economics, and 2028 EBITDA-positive inflection.',
    'uploadedBy': 'Kelly Kirchhoff',
    'uploadedAt': '2026-10-16T08:14:00Z',
    'isCurrent': True
})

# Update D-09 (Pro Forma Financial Model)
d09 = db['documents']['D-09']
d09['title'] = 'Pro Forma Financial Model (Peptides & Testing)'
d09['description'] = '5-year financial model covering UK & Ireland diagnostic subscriptions, subscriber growth, peptide unit economics, CAC acquisition curves, and quarterly roll-up to 2031.'
for v in d09['versions']:
    v['isCurrent'] = False
d09['versions'].append({
    'id': 'ver-d-09-v2',
    'documentId': 'doc-d-09',
    'version': 2,
    'fileUrl': '/docs/Ziro_Health_Financials Peptides and testing.xlsx',
    'fileName': 'Ziro_Health_Financials Peptides and testing.xlsx',
    'mime': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'size': 69452,
    'sha256': 'f9773c06b1f007d40944b9d99bb4fd3269a30dc134030db22ba2e78d3fdd3304',
    'changeNote': 'Consolidated financial pro forma covering testing subscription cohorts, peptide upsell economics, CAC acquisition curves, and quarterly roll-up to 2031.',
    'uploadedBy': 'Kelly Kirchhoff',
    'uploadedAt': '2026-10-16T06:42:00Z',
    'isCurrent': True
})

# Update D-17 (Consumer PPTX)
if 'D-17' in db['documents']:
    d17 = db['documents']['D-17']
    d17['title'] = 'Consumer Presentation Deck (v6 Keynote / PPTX)'
    for v in d17['versions']:
        v['isCurrent'] = False
    d17['versions'].append({
        'id': 'ver-d-17-v6',
        'documentId': 'doc-d-17',
        'version': 6,
        'fileUrl': '/docs/ZIRO_Consumer_Pitch_v6.pptx',
        'fileName': 'ZIRO_Consumer_Pitch_v6.pptx',
        'mime': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'size': 371947,
        'sha256': '5d90f587697ba622535565441b83512ee8c2002945e7a790e4a6c869a2a098fa',
        'changeNote': 'Editable slide master presentation v6 for retail consumer and distributor presentations.',
        'uploadedBy': 'Kelly Kirchhoff',
        'uploadedAt': '2026-10-16T08:18:00Z',
        'isCurrent': True
    })

# Update D-18 (Investor PPTX)
if 'D-18' in db['documents']:
    d18 = db['documents']['D-18']
    d18['title'] = 'Institutional Investor Pitch Deck (v6 Keynote / PPTX)'
    for v in d18['versions']:
        v['isCurrent'] = False
    d18['versions'].append({
        'id': 'ver-d-18-v6',
        'documentId': 'doc-d-18',
        'version': 6,
        'fileUrl': '/docs/ZIRO_Investor_Pitch_v6.pptx',
        'fileName': 'ZIRO_Investor_Pitch_v6.pptx',
        'mime': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'size': 339490,
        'sha256': '5a4cdfab48c8a944dd66603a78d8190987ec687ab46c340c35d6b27d45efa58c',
        'changeNote': 'Editable slide master presentation v6 for institutional investor roadshow.',
        'uploadedBy': 'Kelly Kirchhoff',
        'uploadedAt': '2026-10-16T08:14:00Z',
        'isCurrent': True
    })

db['lastUpdated'] = '2026-10-16T08:25:00Z'

with open('data/dealroom_db.json', 'w') as f:
    json.dump(db, f, indent=2)

print('Updated data/dealroom_db.json successfully.')

# 2. Update lib/db/seed-data.ts
with open('lib/db/seed-data.ts', 'r') as f:
    sdata = f.read()

# Replace D-02
sdata = sdata.replace(
    '''  {
    "code": "D-02",
    "title": "Consumer Product Pitch Deck (Final v5)",
    "topic": "Product",
    "status": "executed",
    "description": "Final customer-facing presentation deck detailing the sublingual peptide delivery mechanism, consumer app, and UK/Ireland roll-out.",
    "sort": 2,
    "fileName": "ZIRO_Consumer_Pitch_v5.pdf",
    "mime": "application/pdf",
    "size": 408438,
    "sha256": "463419aa1fe3470c8cfc41070b5f992ee00dddb37b119e4de5151163f9cea973"
  },''',
    '''  {
    "code": "D-02",
    "title": "Consumer Product Pitch Deck (Final v6)",
    "topic": "Product",
    "status": "executed",
    "description": "Final customer-facing presentation deck detailing the sublingual peptide delivery mechanism, consumer app, and UK/Ireland roll-out.",
    "sort": 2,
    "fileName": "ZIRO_Consumer_Pitch_v6.pdf",
    "mime": "application/pdf",
    "size": 398966,
    "sha256": "d968d1b1bfe6a8569da374afb36abf008bb8a38c6480c959d795a410f618a203"
  },'''
)

# Replace D-03
sdata = sdata.replace(
    '''  {
    "code": "D-03",
    "title": "Investor Pitch Deck (Final v5a)",
    "topic": "Fundraising",
    "status": "executed",
    "description": "Final institutional investor pitch deck detailing market disruption, sublingual peptide delivery mechanism, terms, and TWSI corporate restructuring.",
    "sort": 3,
    "fileName": "ZIRO_Investor_Pitch_v5a.pdf",
    "mime": "application/pdf",
    "size": 408753,
    "sha256": "78f948dea4774a595817d037ae2123263c6f7ca86c0efbaa46c16ea6f8bb6125"
  },''',
    '''  {
    "code": "D-03",
    "title": "Investor Pitch Deck (Final v6)",
    "topic": "Fundraising",
    "status": "executed",
    "description": "Final institutional investor pitch deck detailing market disruption, sublingual peptide delivery mechanism, terms, and TWSI corporate restructuring.",
    "sort": 3,
    "fileName": "ZIRO_Investor_Pitch_v6.pdf",
    "mime": "application/pdf",
    "size": 446009,
    "sha256": "0c2fca054dab757a50f533b2309b8870b21b4c7682c3ad8ddc9fd1d691c0a44d"
  },'''
)

# Replace D-09
sdata = sdata.replace(
    '''  {
    "code": "D-09",
    "title": "Pro Forma Financial Model 2026–2031",
    "topic": "Financials",
    "status": "executed",
    "description": "5-year financial model covering UK & Ireland diagnostic subscriptions, subscriber growth, and cash runway.",
    "sort": 9,
    "fileName": "Ziro Health - 5-Year Pro Forma - diagnsotics only.xlsx",
    "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "size": 42087,
    "sha256": "15bcae43bf8b484da3051a843d70d84d439984566ba1c21486e2c28235a20ed1"
  },''',
    '''  {
    "code": "D-09",
    "title": "Pro Forma Financial Model (Peptides & Testing)",
    "topic": "Financials",
    "status": "executed",
    "description": "5-year financial model covering UK & Ireland diagnostic subscriptions, subscriber growth, peptide unit economics, and 2026–2031 EBITDA projections.",
    "sort": 9,
    "fileName": "Ziro_Health_Financials Peptides and testing.xlsx",
    "mime": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    "size": 69452,
    "sha256": "f9773c06b1f007d40944b9d99bb4fd3269a30dc134030db22ba2e78d3fdd3304"
  },'''
)

# Replace D-17 & D-18
sdata = sdata.replace('ZIRO_Consumer_Pitch_v5.pptx', 'ZIRO_Consumer_Pitch_v6.pptx')
sdata = sdata.replace('404956', '371947')
sdata = sdata.replace('fa5bc9540ce85c034935cee3b6ca773493c2a2d571fe35673e4f3e5a3f03691c', '5d90f587697ba622535565441b83512ee8c2002945e7a790e4a6c869a2a098fa')
sdata = sdata.replace('Consumer Presentation Deck (v5 Keynote / PPTX)', 'Consumer Presentation Deck (v6 Keynote / PPTX)')

sdata = sdata.replace('ZIRO_Investor_Pitch_v5a.pptx', 'ZIRO_Investor_Pitch_v6.pptx')
sdata = sdata.replace('329786', '339490')
sdata = sdata.replace('a47a83822736edb5afdc36ea90cb7182157607044d32479be0242290ff1414ce', '5a4cdfab48c8a944dd66603a78d8190987ec687ab46c340c35d6b27d45efa58c')
sdata = sdata.replace('Institutional Investor Pitch Deck (v5a Keynote / PPTX)', 'Institutional Investor Pitch Deck (v6 Keynote / PPTX)')

with open('lib/db/seed-data.ts', 'w') as f:
    f.write(sdata)

print('Updated lib/db/seed-data.ts successfully.')

# 3. Update app/documents/page.tsx
with open('app/documents/page.tsx', 'r') as f:
    doc_page = f.read()

doc_page = doc_page.replace('Consumer Product Pitch Deck (Final v5)', 'Consumer Product Pitch Deck (Final v6)')
doc_page = doc_page.replace('ZIRO_Consumer_Pitch_v5.pdf', 'ZIRO_Consumer_Pitch_v6.pdf')
doc_page = doc_page.replace('408 KB', '399 KB')
doc_page = doc_page.replace('463419aa1fe3470c8cfc41070b5f992ee00dddb37b119e4de5151163f9cea973', 'd968d1b1bfe6a8569da374afb36abf008bb8a38c6480c959d795a410f618a203')

doc_page = doc_page.replace('Investor Pitch Deck (Final v5a)', 'Investor Pitch Deck (Final v6)')
doc_page = doc_page.replace('ZIRO_Investor_Pitch_v5a.pdf', 'ZIRO_Investor_Pitch_v6.pdf')
doc_page = doc_page.replace('409 KB', '446 KB')
doc_page = doc_page.replace('78f948dea4774a595817d037ae2123263c6f7ca86c0efbaa46c16ea6f8bb6125', '0c2fca054dab757a50f533b2309b8870b21b4c7682c3ad8ddc9fd1d691c0a44d')

doc_page = doc_page.replace('Pro Forma Financial Model 2026-2031', 'Pro Forma Financial Model (Peptides & Testing)')
doc_page = doc_page.replace('Ziro Health - 5-Year Pro Forma - diagnsotics only.xlsx', 'Ziro_Health_Financials Peptides and testing.xlsx')
doc_page = doc_page.replace('42 KB', '69 KB')
doc_page = doc_page.replace('15bcae43bf8b484da3051a843d70d84d439984566ba1c21486e2c28235a20ed1', 'f9773c06b1f007d40944b9d99bb4fd3269a30dc134030db22ba2e78d3fdd3304')

doc_page = doc_page.replace('Consumer Presentation Deck (v5 Keynote / PPTX)', 'Consumer Presentation Deck (v6 Keynote / PPTX)')
doc_page = doc_page.replace('ZIRO_Consumer_Pitch_v5.pptx', 'ZIRO_Consumer_Pitch_v6.pptx')
doc_page = doc_page.replace('405 KB', '372 KB')
doc_page = doc_page.replace('fa5bc9540ce85c034935cee3b6ca773493c2a2d571fe35673e4f3e5a3f03691c', '5d90f587697ba622535565441b83512ee8c2002945e7a790e4a6c869a2a098fa')

doc_page = doc_page.replace('Institutional Investor Pitch Deck (v5a Keynote / PPTX)', 'Institutional Investor Pitch Deck (v6 Keynote / PPTX)')
doc_page = doc_page.replace('ZIRO_Investor_Pitch_v5a.pptx', 'ZIRO_Investor_Pitch_v6.pptx')
doc_page = doc_page.replace('330 KB', '339 KB')
doc_page = doc_page.replace('a47a83822736edb5afdc36ea90cb7182157607044d32479be0242290ff1414ce', '5a4cdfab48c8a944dd66603a78d8190987ec687ab46c340c35d6b27d45efa58c')

with open('app/documents/page.tsx', 'w') as f:
    f.write(doc_page)

print('Updated app/documents/page.tsx successfully.')

# 4. Update app/admin/packages/page.tsx
with open('app/admin/packages/page.tsx', 'r') as f:
    pkg_page = f.read()

pkg_page = pkg_page.replace('Investor Pitch Deck (Final v5a)', 'Investor Pitch Deck (Final v6)')
pkg_page = pkg_page.replace('Consumer Product Pitch Deck (Final v5)', 'Consumer Product Pitch Deck (Final v6)')
pkg_page = pkg_page.replace('Institutional Investor Executive Deck & Pitch Book (Final v5a)', 'Institutional Investor Executive Deck & Pitch Book (Final v6)')
pkg_page = pkg_page.replace('5-Year Pro Forma Financial Model (2026–2031)', '5-Year Pro Forma Financial Model (Peptides & Testing 2026–2031)')

with open('app/admin/packages/page.tsx', 'w') as f:
    f.write(pkg_page)

# 5. Update app/admin/contacts/page.tsx
with open('app/admin/contacts/page.tsx', 'r') as f:
    ct_page = f.read()

ct_page = ct_page.replace('Consumer Pitch Deck v5', 'Consumer Pitch Deck v6')

with open('app/admin/contacts/page.tsx', 'w') as f:
    f.write(ct_page)

# 6. Update app/api/admin/email/send/route.ts
with open('app/api/admin/email/send/route.ts', 'r') as f:
    email_route = f.read()

email_route = email_route.replace('Consumer Product Pitch Deck (Final v5)', 'Consumer Product Pitch Deck (Final v6)')
email_route = email_route.replace('Institutional Investor Executive Deck & Pitch Book (Final v5a)', 'Institutional Investor Executive Deck & Pitch Book (Final v6)')
email_route = email_route.replace('5-Year Pro Forma Financial Model (2026–2031)', '5-Year Pro Forma Financial Model (Peptides & Testing 2026–2031)')

with open('app/api/admin/email/send/route.ts', 'w') as f:
    f.write(email_route)

# 7. Update scripts/send_package_email.sh
with open('scripts/send_package_email.sh', 'r') as f:
    sh_script = f.read()

sh_script = sh_script.replace('Consumer Product Pitch Deck (Final v5)', 'Consumer Product Pitch Deck (Final v6)')
sh_script = sh_script.replace('Institutional Investor Executive Deck & Pitch Book (Final v5a)', 'Institutional Investor Executive Deck & Pitch Book (Final v6)')

with open('scripts/send_package_email.sh', 'w') as f:
    f.write(sh_script)

# 8. Update tests/dealroom.test.ts
with open('tests/dealroom.test.ts', 'r') as f:
    test_file = f.read()

test_file = test_file.replace(
    'expect(d02?.versions[0].fileName).toBe("ZIRO_Consumer_Pitch_v5.pdf");',
    'expect(d02?.versions.some(v => v.fileName === "ZIRO_Consumer_Pitch_v6.pdf")).toBe(true);'
)
test_file = test_file.replace(
    'expect(d03?.versions.some(v => v.fileName === "ZIRO_Investor_Pitch_v5a.pdf")).toBe(true);',
    'expect(d03?.versions.some(v => v.fileName === "ZIRO_Investor_Pitch_v6.pdf")).toBe(true);'
)
test_file = test_file.replace(
    'expect(d18?.versions[0].fileName).toBe("ZIRO_Investor_Pitch_v5a.pptx");',
    'expect(d18?.versions.some(v => v.fileName === "ZIRO_Investor_Pitch_v6.pptx")).toBe(true);'
)

with open('tests/dealroom.test.ts', 'w') as f:
    f.write(test_file)

print('Updated tests/dealroom.test.ts successfully.')
