with open('/Users/ericmiller/NEW JUNE 26/shell-finder/src/components/ForensicDrawer.jsx') as f:
    text = f.read()

# Add last available filing note under liabilities
old_liab_note = """                <div style={{ fontSize: '9.5px', color: 'var(--text-muted)' }}>
                  {issuer.totalLiabilities === 0 ? 'Pristine ($0 AP)' : (issuer.totalLiabilities === null ? 'XBRL Statement Pending' : 'Administrative Liabilities')}
                </div>"""

new_liab_note = """                <div style={{ fontSize: '9.5px', color: 'var(--text-muted)' }}>
                  {issuer.totalLiabilities === 0 ? 'Pristine ($0 AP)' : (issuer.totalLiabilities === null ? 'XBRL Statement Pending' : 'Administrative Liabilities')}
                </div>
                {issuer.financialsAsOf && (
                  <div style={{ fontSize: '9px', color: '#60a5fa', marginTop: '4px' }}>
                    Last Filing: {issuer.financialsAsOf} {issuer.financialsForm ? `(${issuer.financialsForm})` : ''}
                  </div>
                )}"""

text = text.replace(old_liab_note, new_liab_note)

# Add Entity Location & Contact section
contact_block = """          {/* Entity Headquarters & Contact */}
          <div style={{ marginBottom: '20px' }}>
            <h3 style={{ fontSize: '13px', color: '#ffffff', marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Building size={15} color="#3b82f6" /> Entity Location & Contact (SEC Submission)
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '11.5px', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Business Phone:</span>
                <span className="font-mono" style={{ fontWeight: 600, color: '#ffffff' }}>{issuer.phone}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 12px', background: 'rgba(255,255,255,0.03)', borderRadius: '6px', fontSize: '11.5px', flexWrap: 'wrap', gap: '4px' }}>
                <span style={{ color: 'var(--text-secondary)' }}>Business Address:</span>
                <span style={{ color: '#e2e8f0', textAlign: 'right', maxWidth: '70%' }}>{issuer.businessAddress}</span>
              </div>
            </div>
          </div>
"""

target = "{/* Institutional Pedigree (Legal & Auditor) */}"
text = text.replace(target, contact_block + "\n          " + target)

with open('/Users/ericmiller/NEW JUNE 26/shell-finder/src/components/ForensicDrawer.jsx', 'w') as f:
    f.write(text)

print("Updated ForensicDrawer.jsx with contact and last filing indicators!")
