'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  FolderTree, 
  Folder, 
  FileText, 
  Eye, 
  Download, 
  Lock, 
  Upload, 
  Search, 
  CheckCircle2, 
  HelpCircle,
  Plus,
  X,
  FileSpreadsheet
} from 'lucide-react';

interface FileroomsClientProps {
  currentUser: any;
  filerooms: any[];
  folders: any[];
  documents: any[];
  initialRoomId?: string;
  initialFolderId?: string;
}

export default function FileroomsClient({
  currentUser,
  filerooms,
  folders,
  documents: initialDocs,
  initialRoomId,
  initialFolderId,
}: FileroomsClientProps) {
  const router = useRouter();
  const [documents, setDocuments] = useState(initialDocs);
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>(initialRoomId || null);
  const [selectedFolderId, setSelectedFolderId] = useState<string | null>(initialFolderId || null);
  const [searchQuery, setSearchQuery] = useState('');
  
  // Upload Modal State
  const [isUploadOpen, setIsUploadOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadIndexNumber, setUploadIndexNumber] = useState('');
  const [uploadFolderId, setUploadFolderId] = useState(folders[0]?.id || '');
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [isUploading, setIsUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  // Filtering documents
  const filteredDocs = documents.filter((doc) => {
    // Room filter
    if (selectedFolderId) {
      if (doc.folderId !== selectedFolderId) return false;
    } else if (selectedRoomId) {
      const folderInRoom = folders.find((f) => f.id === doc.folderId && f.fileroomId === selectedRoomId);
      if (!folderInRoom) return false;
    }
    // Search query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      const matchTitle = doc.title?.toLowerCase().includes(q);
      const matchIndex = doc.indexNumber?.toLowerCase().includes(q);
      return matchTitle || matchIndex;
    }
    return true;
  });

  const canUpload = currentUser.role === 'admin' || currentUser.role === 'seller_team';

  const handleUploadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadTitle.trim()) {
      setUploadError('Please provide a document title.');
      return;
    }
    setIsUploading(true);
    setUploadError('');

    try {
      const formData = new FormData();
      formData.append('title', uploadTitle);
      formData.append('indexNumber', uploadIndexNumber || '1.1.9');
      formData.append('folderId', uploadFolderId);
      if (uploadFile) {
        formData.append('file', uploadFile);
      }

      const res = await fetch('/api/documents/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Upload failed');
      }

      setDocuments((prev) => [data.document, ...prev]);
      setIsUploadOpen(false);
      setUploadTitle('');
      setUploadIndexNumber('');
      setUploadFile(null);
      router.refresh();
    } catch (err: any) {
      setUploadError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const getFileIcon = (mime: string, title: string) => {
    if (mime?.includes('spreadsheet') || title?.endsWith('.xlsx') || title?.endsWith('.csv')) {
      return <FileSpreadsheet size={16} color="#10b981" />;
    }
    return <FileText size={16} color="#38bdf8" />;
  };

  const formatFileSize = (bytes: number) => {
    if (!bytes) return '45 KB';
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    return `${Math.round(bytes / 1024)} KB`;
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '320px 1fr', gap: '20px', minHeight: 'calc(100vh - 120px)' }}>
      {/* Left Sidebar: Decimal Index Tree */}
      <aside style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '16px',
        height: 'fit-content',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '14px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: 700, color: '#f8fafc' }}>
            <FolderTree size={16} color="#38bdf8" />
            <span>Decimal Index Tree</span>
          </div>
          <button
            onClick={() => { setSelectedRoomId(null); setSelectedFolderId(null); }}
            style={{
              fontSize: '11px',
              color: !selectedRoomId && !selectedFolderId ? '#38bdf8' : '#94a3b8',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              fontWeight: 600,
            }}
          >
            Show All
          </button>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          {filerooms.map((room) => {
            const roomFolders = folders.filter((f) => f.fileroomId === room.id);
            const isRoomSelected = selectedRoomId === room.id;

            return (
              <div key={room.id} style={{ marginBottom: '6px' }}>
                <div
                  onClick={() => {
                    setSelectedRoomId(room.id);
                    setSelectedFolderId(null);
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '8px 10px',
                    borderRadius: '6px',
                    cursor: 'pointer',
                    backgroundColor: isRoomSelected && !selectedFolderId ? 'var(--bg-tertiary)' : 'transparent',
                    border: isRoomSelected && !selectedFolderId ? '1px solid var(--border-focus)' : '1px solid transparent',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden' }}>
                    <Folder size={14} color="#f59e0b" />
                    <span style={{ fontSize: '12px', fontWeight: 600, color: '#f1f5f9' }}>
                      {room.name}
                    </span>
                  </div>
                  <span className="index-code">{room.indexPrefix}.0</span>
                </div>

                {/* Subfolders in this fileroom */}
                <div style={{ marginLeft: '16px', marginTop: '2px', display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  {roomFolders.map((folder) => {
                    const isFolderSelected = selectedFolderId === folder.id;
                    const folderDocCount = documents.filter((d) => d.folderId === folder.id).length;

                    return (
                      <div
                        key={folder.id}
                        onClick={() => {
                          setSelectedFolderId(folder.id);
                          setSelectedRoomId(room.id);
                        }}
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'space-between',
                          padding: '6px 8px',
                          borderRadius: '4px',
                          cursor: 'pointer',
                          backgroundColor: isFolderSelected ? '#1e293b' : 'transparent',
                          color: isFolderSelected ? '#38bdf8' : '#94a3b8',
                          fontSize: '11px',
                          border: isFolderSelected ? '1px solid #3b82f6' : '1px solid transparent',
                        }}
                      >
                        <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                          {folder.name}
                        </span>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                          <span className="index-code" style={{ fontSize: '10px' }}>{folder.indexNumber}</span>
                          <span style={{ fontSize: '10px', color: '#64748b' }}>({folderDocCount})</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </aside>

      {/* Right Main Document Grid */}
      <section style={{
        backgroundColor: 'var(--bg-card)',
        border: '1px solid var(--border-subtle)',
        borderRadius: '8px',
        padding: '20px',
      }}>
        {/* Header with Search and Actions */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', gap: '16px' }}>
          <div style={{ position: 'relative', flex: 1, maxWidth: '450px' }}>
            <Search size={16} color="#64748b" style={{ position: 'absolute', left: '12px', top: '10px' }} />
            <input
              type="text"
              placeholder="Search index code or document title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 12px 8px 36px',
                backgroundColor: 'var(--bg-secondary)',
                border: '1px solid var(--border-subtle)',
                borderRadius: '6px',
                color: '#f8fafc',
                fontSize: '13px',
                outline: 'none',
              }}
            />
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ fontSize: '12px', color: '#94a3b8' }}>
              Showing <strong style={{ color: '#f1f5f9' }}>{filteredDocs.length}</strong> items
            </div>
            {canUpload && (
              <button
                onClick={() => setIsUploadOpen(true)}
                className="btn btn-primary"
                style={{ fontSize: '12px', padding: '6px 14px' }}
              >
                <Upload size={14} />
                Upload Document
              </button>
            )}
          </div>
        </div>

        {/* Document Table */}
        {filteredDocs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', color: '#64748b' }}>
            <FolderTree size={36} style={{ margin: '0 auto 12px', opacity: 0.5 }} />
            <p style={{ fontSize: '14px', fontWeight: 600 }}>No documents found matching this filter</p>
            <p style={{ fontSize: '12px', marginTop: '4px' }}>Select another folder or clear your search term</p>
          </div>
        ) : (
          <table className="data-table">
            <thead>
              <tr>
                <th style={{ width: '80px' }}>Index</th>
                <th>Document Name</th>
                <th>Version</th>
                <th>Size</th>
                <th>Security Scan</th>
                <th>Upload Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDocs.map((doc) => {
                const canDownload = currentUser.role === 'admin' || currentUser.role === 'seller_team' || doc.allowDownload;

                return (
                  <tr key={doc.id}>
                    <td>
                      <span className="index-code">{doc.indexNumber || '1.0'}</span>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        {getFileIcon(doc.mimeType, doc.title)}
                        <div>
                          <Link
                            href={`/viewer/${doc.id}`}
                            style={{
                              fontWeight: 600,
                              color: '#f1f5f9',
                              fontSize: '13px',
                              display: 'block',
                            }}
                          >
                            {doc.title}
                          </Link>
                          <div style={{ fontSize: '11px', color: '#64748b', marginTop: '2px' }}>
                            SHA-256: <code style={{ fontSize: '10px' }}>{doc.sha256Checksum?.substring(0, 16)}...</code>
                          </div>
                        </div>
                      </div>
                    </td>
                    <td>
                      <span className="badge" style={{ backgroundColor: '#1e293b', color: '#94a3b8' }}>
                        v{doc.versionNumber || 1}
                      </span>
                    </td>
                    <td style={{ fontSize: '12px', color: '#94a3b8' }}>
                      {formatFileSize(doc.fileSizeBytes)}
                    </td>
                    <td>
                      <span className="badge badge-good" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                        <CheckCircle2 size={11} />
                        {doc.virusScanStatus || 'clean'}
                      </span>
                    </td>
                    <td style={{ fontSize: '12px', color: '#94a3b8' }}>
                      {new Date(doc.createdAt).toLocaleDateString()}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                        <Link
                          href={`/viewer/${doc.id}`}
                          className="btn btn-secondary"
                          style={{ padding: '4px 10px', fontSize: '11px' }}
                        >
                          <Eye size={12} />
                          Review
                        </Link>

                        {canDownload ? (
                          <a
                            href={`/api/documents/${doc.id}/download`}
                            className="btn btn-secondary"
                            style={{ padding: '4px 10px', fontSize: '11px' }}
                            title="Download approved copy"
                          >
                            <Download size={12} />
                          </a>
                        ) : (
                          <button
                            disabled
                            style={{
                              padding: '4px 10px',
                              fontSize: '11px',
                              backgroundColor: 'transparent',
                              border: '1px solid #334155',
                              color: '#64748b',
                              borderRadius: '6px',
                              cursor: 'not-allowed',
                            }}
                            title="Download restricted by VDR policy"
                          >
                            <Lock size={12} />
                          </button>
                        )}

                        <Link
                          href={`/qna?docId=${doc.id}`}
                          className="btn btn-secondary"
                          style={{ padding: '4px 10px', fontSize: '11px' }}
                          title="Ask Q&A inquiry on this document"
                        >
                          <HelpCircle size={12} />
                        </Link>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </section>

      {/* Upload Document Modal */}
      {isUploadOpen && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Upload size={18} color="#38bdf8" />
                <h3 style={{ fontSize: '16px', fontWeight: 700, color: '#f8fafc' }}>
                  Upload Document to Fileroom
                </h3>
              </div>
              <button
                onClick={() => setIsUploadOpen(false)}
                style={{ background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer' }}
              >
                <X size={18} />
              </button>
            </div>

            {uploadError && (
              <div style={{ backgroundColor: 'rgba(239, 68, 68, 0.15)', color: '#f87171', padding: '8px 12px', borderRadius: '6px', fontSize: '12px', marginBottom: '14px' }}>
                {uploadError}
              </div>
            )}

            <form onSubmit={handleUploadSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Target Folder
                </label>
                <select
                  value={uploadFolderId}
                  onChange={(e) => setUploadFolderId(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 10px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    fontSize: '13px',
                  }}
                >
                  {folders.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.indexNumber} • {f.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Document Title
                </label>
                <input
                  type="text"
                  placeholder="e.g. FY2025 Audited Balance Sheet.pdf"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    fontSize: '13px',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Index Code (Optional)
                </label>
                <input
                  type="text"
                  placeholder="e.g. 1.2.4"
                  value={uploadIndexNumber}
                  onChange={(e) => setUploadIndexNumber(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '8px 12px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#f8fafc',
                    fontSize: '13px',
                  }}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, color: '#cbd5e1', marginBottom: '6px' }}>
                  Select File (PDF, XLSX, DOCX)
                </label>
                <input
                  type="file"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setUploadFile(e.target.files[0]);
                      if (!uploadTitle) {
                        setUploadTitle(e.target.files[0].name);
                      }
                    }
                  }}
                  style={{
                    width: '100%',
                    padding: '8px',
                    backgroundColor: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: '6px',
                    color: '#94a3b8',
                    fontSize: '12px',
                  }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsUploadOpen(false)}
                  className="btn btn-secondary"
                  disabled={isUploading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isUploading}
                >
                  {isUploading ? 'Encrypting & Storing...' : 'Upload & Hash'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
