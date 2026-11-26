import React, { useState, useEffect } from 'react';
import { 
  X, 
  Key, 
  Save, 
  Check, 
  ExternalLink, 
  Server, 
  ShieldCheck,
  AlertCircle
} from 'lucide-react';
import XIcon from './XIcon';

export default function SettingsModal({ isOpen, onClose }) {
  const [apiKey, setApiKey] = useState('');
  const [apiSecret, setApiSecret] = useState('');
  const [accessToken, setAccessToken] = useState('');
  const [accessSecret, setAccessSecret] = useState('');
  const [bearerToken, setBearerToken] = useState('');
  const [mode, setMode] = useState('web-intent'); // 'web-intent' or 'api'
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedKeys = localStorage.getItem('x_api_credentials');
    if (savedKeys) {
      try {
        const parsed = JSON.parse(savedKeys);
        setApiKey(parsed.apiKey || '');
        setApiSecret(parsed.apiSecret || '');
        setAccessToken(parsed.accessToken || '');
        setAccessSecret(parsed.accessSecret || '');
        setBearerToken(parsed.bearerToken || '');
        setMode(parsed.mode || 'web-intent');
      } catch (e) {}
    }
  }, []);

  if (!isOpen) return null;

  const handleSave = (e) => {
    e.preventDefault();
    const data = { apiKey, apiSecret, accessToken, accessSecret, bearerToken, mode };
    localStorage.setItem('x_api_credentials', JSON.stringify(data));
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      onClose();
    }, 1500);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-xl p-6 space-y-6 shadow-2xl relative">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Key className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-sm font-bold text-slate-100">X API & Deployment Settings</h2>
              <p className="text-xs text-slate-400 font-mono">Account: @EricRicomiller</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {saved && (
          <div className="p-3 bg-emerald-950/60 border border-emerald-500/40 rounded-lg text-xs text-emerald-300 flex items-center gap-2">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>Settings saved successfully!</span>
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-4 text-xs">
          {/* Mode Selection */}
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 mb-2">Publishing Mode</label>
            <div className="grid grid-cols-2 gap-3">
              <div 
                onClick={() => setMode('web-intent')}
                className={`p-3 rounded-lg border cursor-pointer transition ${
                  mode === 'web-intent' 
                    ? 'bg-cyan-500/10 border-cyan-500/40 text-slate-100' 
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <span className="font-bold block text-slate-200">1-Click Web Intent (Recommended)</span>
                <span className="text-[11px] text-slate-500">Opens X.com with pre-formatted post ready to tweet immediately. No API keys required.</span>
              </div>

              <div 
                onClick={() => setMode('api')}
                className={`p-3 rounded-lg border cursor-pointer transition ${
                  mode === 'api' 
                    ? 'bg-cyan-500/10 border-cyan-500/40 text-slate-100' 
                    : 'bg-slate-950 border-slate-800 text-slate-400'
                }`}
              >
                <span className="font-bold block text-slate-200">Direct X API v2</span>
                <span className="text-[11px] text-slate-500">Automated direct posting using Developer API keys.</span>
              </div>
            </div>
          </div>

          {/* Direct API fields */}
          {mode === 'api' && (
            <div className="space-y-3 p-3 bg-slate-950 rounded-lg border border-slate-800">
              <div>
                <label className="block text-[10px] font-semibold text-slate-400 mb-1">API Key (Consumer Key)</label>
                <input
                  type="text"
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="Enter X API Key..."
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-[11px] focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-[10px] font-semibold text-slate-400 mb-1">API Secret (Consumer Secret)</label>
                <input
                  type="password"
                  value={apiSecret}
                  onChange={(e) => setApiSecret(e.target.value)}
                  placeholder="Enter X API Secret..."
                  className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-[11px] focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 mb-1">Access Token</label>
                  <input
                    type="text"
                    value={accessToken}
                    onChange={(e) => setAccessToken(e.target.value)}
                    placeholder="Access Token..."
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-[11px] focus:outline-none focus:border-cyan-500"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-semibold text-slate-400 mb-1">Access Token Secret</label>
                  <input
                    type="password"
                    value={accessSecret}
                    onChange={(e) => setAccessSecret(e.target.value)}
                    placeholder="Access Secret..."
                    className="w-full bg-slate-900 border border-slate-800 rounded px-2.5 py-1.5 text-slate-200 font-mono text-[11px] focus:outline-none focus:border-cyan-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Vercel Guide */}
          <div className="p-3 bg-slate-950/70 border border-slate-800 rounded-lg space-y-1">
            <div className="flex items-center gap-1.5 text-cyan-400 font-semibold">
              <Server className="w-3.5 h-3.5" />
              <span>Vercel Deployment Instructions</span>
            </div>
            <p className="text-[11px] text-slate-400">
              Run <code className="text-slate-200 bg-slate-900 px-1 py-0.5 rounded font-mono">vercel</code> or push to GitHub to deploy this app to your Vercel account.
            </p>
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary text-xs"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary text-xs"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Configuration</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
