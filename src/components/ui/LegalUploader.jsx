import React, { useState, useRef } from 'react';
import { Upload, FileText, X, CheckCircle2, RefreshCw } from 'lucide-react';
import styles from './LegalUploader.module.css';

const DOCS = [
  { key: 'terms',   label: 'Terms of Service' },
  { key: 'privacy', label: 'Privacy Policy' },
  { key: 'cookies', label: 'Cookie Policy' },
];

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const DocSlot = ({ doc }) => {
  const inputRef = useRef(null);
  const [file, setFile]       = useState(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError]     = useState('');

  const accept = (f) => {
    setError('');
    if (!f) return;
    if (f.type !== 'application/pdf' && !f.name.endsWith('.pdf')) {
      setError('Only PDF files are accepted.');
      return;
    }
    setFile(f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    accept(e.dataTransfer.files[0]);
  };

  const clear = (e) => {
    e.stopPropagation();
    setFile(null);
    setError('');
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div className={styles.docSlot}>
      <div className={styles.docLabel}>{doc.label}</div>

      {file ? (
        /* ── Uploaded state ── */
        <div className={styles.fileCard}>
          <div className={styles.fileIcon}>
            <FileText size={22} />
          </div>
          <div className={styles.fileInfo}>
            <span className={styles.fileName}>{file.name}</span>
            <span className={styles.fileMeta}>{formatSize(file.size)} · PDF</span>
          </div>
          <div className={styles.fileActions}>
            <button
              className={styles.replaceBtn}
              onClick={() => inputRef.current?.click()}
              title="Replace file"
            >
              <RefreshCw size={14} />
              Replace
            </button>
            <button className={styles.removeFileBtn} onClick={clear} title="Remove">
              <X size={14} />
            </button>
          </div>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,application/pdf"
            className={styles.hiddenInput}
            onChange={e => accept(e.target.files[0])}
          />
        </div>
      ) : (
        /* ── Drop zone ── */
        <div
          className={`${styles.dropZone} ${dragOver ? styles.dropZoneActive : ''}`}
          onDragOver={e => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={() => setDragOver(false)}
          onDrop={handleDrop}
          onClick={() => inputRef.current?.click()}
        >
          <Upload size={20} className={styles.uploadIcon} />
          <p className={styles.dropText}>
            Drag & drop a PDF, or <span className={styles.browseLink}>browse</span>
          </p>
          <p className={styles.dropHint}>PDF files only · Max 20 MB</p>
          <input
            ref={inputRef}
            type="file"
            accept=".pdf,application/pdf"
            className={styles.hiddenInput}
            onChange={e => accept(e.target.files[0])}
          />
        </div>
      )}

      {error && (
        <div className={styles.errorMsg}>
          <X size={13} /> {error}
        </div>
      )}
    </div>
  );
};

export const LegalUploader = () => (
  <div className={styles.uploader}>
    <p className={styles.intro}>
      Upload the latest PDF versions of your legal documents. Each file will replace the currently published version once you hit Publish Changes.
    </p>
    <div className={styles.docList}>
      {DOCS.map(doc => <DocSlot key={doc.key} doc={doc} />)}
    </div>
  </div>
);
