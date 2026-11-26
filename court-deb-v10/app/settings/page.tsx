'use client';

import { useEffect, useState } from 'react';
import { Save, Settings, Shield, User, Download, Upload } from 'lucide-react';
import { getSettings, saveSettings, importData, exportAllData } from '@/lib/store';
import { AppSettings } from '@/lib/types';

export default function SettingsPage() {
  const [settings, setSettings] = useState<AppSettings>({
    pinEnabled: false, pin: '', caseAlias: 'COURT DEB', attorneyName: '', attorneyContact: '',
  });
  const [saved, setSaved] = useState(false);
  const [importError, setImportError] = useState('');
  const [importSuccess, setImportSuccess] = useState('');

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  const set = (field: string, value: string | boolean) =>
    setSettings((s) => ({ ...s, [field]: value }));

  const handleSave = () => {
    saveSettings(settings);
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const json = ev.target?.result as string;
      const success = importData(json);
      if (success) {
        setImportSuccess('Data imported successfully. Refresh the page to see changes.');
        setImportError('');
      } else {
        setImportError('Invalid backup file. Please select a valid COURT DEB JSON backup.');
        setImportSuccess('');
      }
    };
    reader.readAsText(file);
  };

  const handleExport = () => {
    const json = exportAllData();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `court-deb-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div>
      <div className="page-header">
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '2px', color: 'var(--gold)', textTransform: 'uppercase', marginBottom: 8 }}>Configuration</div>
        <h1 className="page-title font-display">Settings</h1>
        <p className="page-subtitle">Configure your case file and application preferences</p>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 24, maxWidth: 700 }}>
        {/* Case info */}
        <div className="glass-card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <User size={18} color="var(--gold)" />
            <h2 className="font-display" style={{ fontSize: 18 }}>Case Information</h2>
          </div>

          <div className="form-group">
            <label className="form-label">Case Alias / Display Name</label>
            <input className="form-input" placeholder="COURT DEB" value={settings.caseAlias} onChange={(e) => set('caseAlias', e.target.value)} />
            <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 5 }}>
              This name appears in the app header and on exported reports.
            </div>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Attorney Name</label>
              <input className="form-input" placeholder="John Doe, Esq." value={settings.attorneyName} onChange={(e) => set('attorneyName', e.target.value)} />
            </div>
            <div className="form-group">
              <label className="form-label">Attorney Contact</label>
              <input className="form-input" placeholder="Phone or email" value={settings.attorneyContact} onChange={(e) => set('attorneyContact', e.target.value)} />
            </div>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: -8 }}>
            Attorney info appears on the cover page of exported reports.
          </div>
        </div>

        {/* Security */}
        <div className="glass-card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <Shield size={18} color="var(--gold)" />
            <h2 className="font-display" style={{ fontSize: 18 }}>Privacy</h2>
          </div>
          <p style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 20, lineHeight: 1.6 }}>
            All COURT DEB data is stored exclusively in your browser&apos;s <code style={{ background: 'rgba(255,255,255,0.08)', padding: '1px 6px', borderRadius: 4 }}>localStorage</code>. Nothing is sent to any server. Clearing your browser storage will delete all data — use the backup feature regularly.
          </p>

          <div style={{ padding: '14px 18px', background: 'rgba(34,197,94,0.08)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontSize: 18 }}>🔒</span>
            <div style={{ fontSize: 13, color: '#86efac' }}>
              <strong>Your data is private.</strong> No cloud sync, no external servers, no tracking.
            </div>
          </div>
        </div>

        {/* Data management */}
        <div className="glass-card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
            <Settings size={18} color="var(--gold)" />
            <h2 className="font-display" style={{ fontSize: 18 }}>Data Management</h2>
          </div>

          {importSuccess && (
            <div className="alert alert-success" style={{ marginBottom: 16 }}>{importSuccess}</div>
          )}
          {importError && (
            <div className="alert alert-danger" style={{ marginBottom: 16 }}>{importError}</div>
          )}

          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="btn btn-ghost" onClick={handleExport}>
              <Download size={16} /> Export Backup (JSON)
            </button>

            <label className="btn btn-ghost" style={{ cursor: 'pointer' }}>
              <Upload size={16} /> Import Backup
              <input type="file" accept=".json" onChange={handleImport} style={{ display: 'none' }} />
            </label>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 12, lineHeight: 1.6 }}>
            Export a backup regularly and store it in a <strong>private, secure location</strong> (not a work device or email). Import to restore data or move to a new browser.
          </div>
        </div>

        {/* Save button */}
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button className="btn btn-primary" onClick={handleSave} style={{ padding: '12px 28px' }}>
            <Save size={16} /> Save Settings
          </button>
          {saved && (
            <span style={{ color: 'var(--success)', fontSize: 13, fontWeight: 600, animation: 'fadeSlideIn 0.3s ease' }}>
              ✓ Settings saved
            </span>
          )}
        </div>

        {/* About */}
        <div
          style={{
            padding: '16px 20px',
            background: 'rgba(201,168,76,0.04)',
            border: '1px solid rgba(201,168,76,0.1)',
            borderRadius: 10,
            fontSize: 11,
            color: 'var(--text-muted)',
            lineHeight: 1.8,
          }}
        >
          <strong style={{ color: 'var(--gold)', display: 'block', marginBottom: 6 }}>COURT DEB — Legal Documentation System</strong>
          This application is designed to assist in documenting workplace discrimination and hostile environment incidents in preparation for potential legal action. Always consult with a licensed employment attorney in your jurisdiction. Filing deadlines with the EEOC are typically 180–300 days from the discriminatory act.
        </div>
      </div>
    </div>
  );
}
