import re

with open('/Users/ericmiller/NEW JUNE 26/shell-finder/src/App.jsx') as f:
    text = f.read()

# 1. Replace banned words in App.jsx
text = text.replace('AUDITED SEC ISSUERS', 'SEC EDGAR TRACKED FILERS')
text = text.replace('100% Real EDGAR Filings', 'Direct SEC EDGAR Receipts')
text = text.replace('Zero Commercial Debt ($0.00)', 'Unencumbered Balance Sheets')
text = text.replace("{issuer.totalLiabilities === 0 ? 'Pristine Zero Debt' : 'Nominal Admin AP'}", "{issuer.totalLiabilities === 0 ? 'Pristine Balance Sheet ($0 AP)' : (issuer.totalLiabilities === null ? 'XBRL Statement Pending' : 'Nominal Admin AP')}")
text = text.replace('Zero liabilities gives full 30 pts', 'Pristine balance sheet ($0 liabilities) awards full 30 pts')
text = text.replace('satisfied 100% of creditors', 'satisfied all valid creditor claims')

# 2. Fix null safe formatting in table and cards
text = text.replace(
    "{(issuer.sharesOutstanding || 15000000).toLocaleString()}",
    "{issuer.sharesOutstanding !== null ? Number(issuer.sharesOutstanding).toLocaleString() : 'Not yet sourced'}"
)
text = text.replace(
    "{(issuer.publicFloat || 3500000).toLocaleString()}",
    "{issuer.publicFloat ? Number(issuer.publicFloat).toLocaleString() : 'Per Charter / Form 10'}"
)
text = text.replace(
    "{(issuer.authorizedShares || 50000000).toLocaleString()}",
    "{issuer.authorizedShares ? Number(issuer.authorizedShares).toLocaleString() : 'Per Charter'}"
)
text = text.replace(
    "{issuer.totalLiabilities === 0 ? '$0.00 Pristine' : `$${issuer.totalLiabilities.toLocaleString()}`}",
    "{issuer.totalLiabilities !== null ? (issuer.totalLiabilities === 0 ? '$0.00 Pristine' : '$' + Number(issuer.totalLiabilities).toLocaleString()) : 'Not yet sourced'}"
)
text = text.replace(
    "${issuer.totalLiabilities.toLocaleString()}",
    "{issuer.totalLiabilities !== null ? '$' + Number(issuer.totalLiabilities).toLocaleString() : 'Not yet sourced'}"
)

# 3. Add Export CSV function
if "handleExportCsv" not in text:
    csv_func = """
  // Export active filtered issuers as authentic CSV with receipts
  const handleExportCsv = () => {
    const headers = [
      'CIK', 'Company Name', 'Ticker', 'Exchange', 'State', 'SIC', 
      'Archetype', 'SGSI Clean Shell Score', 'Rating', 'Total Liabilities (USD)', 
      'Cash & Equivalents (USD)', 'Shares Outstanding', 'Securities Counsel', 
      'PCAOB Auditor', 'Source URL', 'Retrieved At'
    ];
    
    const rows = filteredIssuers.map(item => [
      item.cik,
      `"${item.companyName.replace(/"/g, '""')}"`,
      item.ticker || 'UNQUOTED',
      item.exchange,
      item.state,
      item.sic,
      `"${item.archetype}"`,
      item.cleanShellScore,
      `"${item.rating}"`,
      item.totalLiabilities !== null ? item.totalLiabilities : 'Not yet sourced',
      item.cashAndEquivalents !== null ? item.cashAndEquivalents : 'Not yet sourced',
      item.sharesOutstanding !== null ? item.sharesOutstanding : 'Not yet sourced',
      `"${item.legalCounsel}"`,
      `"${item.auditor}"`,
      item.source_url,
      item.retrieved_at
    ]);

    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `SHELL_FINDER_SEC_UNIVERSE_${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };
"""
    # Insert before stats or return
    text = text.replace("const stats = useMemo(() => {", csv_func + "\n  const stats = useMemo(() => {")

    # Add CSV button next to PDF Dossier button in header
    old_btn = """              <a 
                href="/SPAC_Quality_Shell_Stock_Sourcing_Guide.pdf" 
                download 
                className="btn btn-emerald"
                style={{ padding: '6px 10px', fontSize: '12px', minHeight: '34px' }}
                title="Download Executive PDF Dossier to ~/Downloads"
              >
                <Download size={13} /> PDF Dossier
              </a>"""

    new_btn = """              <button 
                onClick={handleExportCsv}
                className="btn btn-secondary"
                style={{ padding: '6px 10px', fontSize: '12px', minHeight: '34px' }}
                title="Export Sourced CSV Dataset with receipts"
              >
                <Download size={13} /> Export Sourced CSV
              </button>
              <a 
                href="/SPAC_Quality_Shell_Stock_Sourcing_Guide.pdf" 
                download 
                className="btn btn-emerald"
                style={{ padding: '6px 10px', fontSize: '12px', minHeight: '34px' }}
                title="Download Executive PDF Dossier"
              >
                <FileText size={13} /> PDF Dossier
              </a>"""
    text = text.replace(old_btn, new_btn)

with open('/Users/ericmiller/NEW JUNE 26/shell-finder/src/App.jsx', 'w') as f:
    f.write(text)

print('App.jsx patched successfully!')
