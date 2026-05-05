import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Plus, Trash2, Upload, GripVertical, ChevronDown, ChevronUp, FileText, X } from 'lucide-react';
import styles from './FaqEditor.module.css';

const INITIAL_FAQS = [
  { id: 1, question: 'How do I upgrade to Premium?', answer: 'Go to your profile settings and tap "Upgrade to Premium". You can pay via card or in-app purchase.' },
  { id: 2, question: 'Can I change my dating category?', answer: 'Yes, you can update your category at any time from your profile settings.' },
  { id: 3, question: 'Is my data private?', answer: 'Yes. We never share your personal data with third parties without your consent.' },
];

let nextId = 4;

// ── Single FAQ row ────────────────────────────────────────────────────────────
const FaqRow = React.forwardRef(({
  faq, index, onChange, onRemove,
  isDragging, isOther, onPointerDownHandle,
}, ref) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      ref={ref}
      className={[
        styles.faqRow,
        isDragging  ? styles.faqRowDragging  : '',
        isOther     ? styles.faqRowJiggle    : '',
      ].join(' ')}
      data-id={faq.id}
    >
      <div className={styles.faqRowHeader}>
        <span
          className={styles.dragHandle}
          onPointerDown={(e) => onPointerDownHandle(e, faq.id)}
        >
          <GripVertical size={16} />
        </span>
        <span className={styles.faqIndex}>{index + 1}</span>
        <button
          className={styles.faqToggle}
          onClick={() => !isDragging && setExpanded(v => !v)}
          type="button"
        >
          <span className={styles.faqQuestionPreview}>
            {faq.question || <span className={styles.placeholder}>Untitled question</span>}
          </span>
          {expanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
        </button>
        <button
          className={styles.removeBtn}
          onClick={() => onRemove(faq.id)}
          type="button"
          aria-label="Remove FAQ"
        >
          <Trash2 size={14} />
        </button>
      </div>

      {expanded && !isDragging && (
        <div className={styles.faqFields}>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Question</label>
            <input
              className={styles.fieldInput}
              value={faq.question}
              onChange={e => onChange(faq.id, 'question', e.target.value)}
              placeholder="e.g. How do I reset my password?"
            />
          </div>
          <div className={styles.fieldGroup}>
            <label className={styles.fieldLabel}>Answer</label>
            <textarea
              className={styles.fieldTextarea}
              rows={3}
              value={faq.answer}
              onChange={e => onChange(faq.id, 'answer', e.target.value)}
              placeholder="Write the answer here…"
            />
          </div>
        </div>
      )}
    </div>
  );
});

// ── CSV upload zone ───────────────────────────────────────────────────────────
const CsvUpload = ({ onParsed }) => {
  const inputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState('');

  const parse = (text) => {
    setError('');
    const lines = text.trim().split('\n').filter(Boolean);
    const start = lines[0]?.toLowerCase().includes('question') ? 1 : 0;
    const parsed = [];
    for (let i = start; i < lines.length; i++) {
      const match = lines[i].match(/^"([^"]*)"\s*,\s*"([^"]*)"$/) ||
                    lines[i].match(/^([^,]*),(.*)$/);
      if (match) {
        const q = match[1].trim();
        const a = match[2].trim();
        if (q) parsed.push({ id: nextId++, question: q, answer: a });
      }
    }
    if (parsed.length === 0) {
      setError('No valid rows found. Expected format: question, answer (one per line).');
      return;
    }
    onParsed(parsed);
  };

  const handleFile = (file) => {
    if (!file || !file.name.endsWith('.csv')) { setError('Please upload a .csv file.'); return; }
    const reader = new FileReader();
    reader.onload = (e) => parse(e.target.result);
    reader.readAsText(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFile(e.dataTransfer.files[0]);
  };

  return (
    <div className={styles.csvSection}>
      <div className={styles.csvLabel}><FileText size={14} />Import from CSV</div>
      <div
        className={`${styles.dropZone} ${dragOver ? styles.dropZoneActive : ''}`}
        onDragOver={e => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
      >
        <Upload size={20} className={styles.uploadIcon} />
        <p className={styles.dropText}>Drag & drop a CSV file here, or <span className={styles.browseLink}>browse</span></p>
        <p className={styles.dropHint}>Expected columns: <code>question, answer</code></p>
        <input ref={inputRef} type="file" accept=".csv" className={styles.hiddenInput} onChange={e => handleFile(e.target.files[0])} />
      </div>
      {error && <div className={styles.csvError}><X size={13} /> {error}</div>}
      <a
        href="data:text/csv;charset=utf-8,question,answer%0AHow do I sign up?,Visit our website and click Join for Free.%0AHow do I cancel?,Go to Settings and tap Cancel Subscription."
        download="faq-template.csv"
        className={styles.templateLink}
      >
        Download CSV template
      </a>
    </div>
  );
};

// ── Main FAQ editor ───────────────────────────────────────────────────────────
export const FaqEditor = () => {
  const [faqs, setFaqs]           = useState(INITIAL_FAQS);
  const [csvImported, setCsvImported] = useState(0);

  // Drag state
  const [draggingId, setDraggingId]   = useState(null);
  const [ghostStyle, setGhostStyle]   = useState({});
  const [ghostFaq, setGhostFaq]       = useState(null);

  const listRef      = useRef(null);
  const rowRefs      = useRef({});           // id → DOM node
  const dragState    = useRef(null);         // live drag data (no re-render)

  // ── Pointer-based drag ──────────────────────────────────────────────────────
  const onPointerDownHandle = useCallback((e, id) => {
    e.preventDefault();
    const rowEl = rowRefs.current[id];
    if (!rowEl) return;

    const rect = rowEl.getBoundingClientRect();
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    dragState.current = { id, offsetX, offsetY, currentIndex: faqs.findIndex(f => f.id === id) };

    setGhostFaq(faqs.find(f => f.id === id));
    setGhostStyle({
      width:  rect.width,
      height: rect.height,
      top:    e.clientY - offsetY,
      left:   e.clientX - offsetX,
    });
    setDraggingId(id);

    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup',   onPointerUp);
  }, [faqs]);

  const onPointerMove = useCallback((e) => {
    if (!dragState.current) return;
    const { offsetX, offsetY, id } = dragState.current;

    // Move ghost
    setGhostStyle(s => ({
      ...s,
      top:  e.clientY - offsetY,
      left: e.clientX - offsetX,
    }));

    // Find which slot the ghost centre is hovering over
    const ghostCentreY = e.clientY - offsetY + (dragState.current.height ?? 30) / 2;
    const list = listRef.current;
    if (!list) return;

    let newIndex = dragState.current.currentIndex;
    const children = [...list.querySelectorAll('[data-id]')];

    children.forEach((child, i) => {
      const r = child.getBoundingClientRect();
      const midY = r.top + r.height / 2;
      if (ghostCentreY > midY) newIndex = i;
    });

    if (newIndex !== dragState.current.currentIndex) {
      dragState.current.currentIndex = newIndex;
      setFaqs(prev => {
        const arr = [...prev];
        const fromIdx = arr.findIndex(f => f.id === id);
        const [item] = arr.splice(fromIdx, 1);
        arr.splice(newIndex, 0, item);
        return arr;
      });
    }
  }, []);

  const onPointerUp = useCallback(() => {
    setDraggingId(null);
    setGhostFaq(null);
    dragState.current = null;
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup',   onPointerUp);
  }, [onPointerMove]);

  // Cleanup on unmount
  useEffect(() => () => {
    window.removeEventListener('pointermove', onPointerMove);
    window.removeEventListener('pointerup',   onPointerUp);
  }, []);

  // ── FAQ mutations ───────────────────────────────────────────────────────────
  const addFaq    = () => setFaqs(f => [...f, { id: nextId++, question: '', answer: '' }]);
  const updateFaq = (id, field, value) => setFaqs(f => f.map(faq => faq.id === id ? { ...faq, [field]: value } : faq));
  const removeFaq = (id) => setFaqs(f => f.filter(faq => faq.id !== id));

  const handleCsvParsed = (parsed) => {
    setFaqs(f => [...f, ...parsed]);
    setCsvImported(parsed.length);
    setTimeout(() => setCsvImported(0), 3000);
  };

  return (
    <div className={styles.editor}>
      {/* FAQ list */}
      <div className={styles.faqList} ref={listRef}>
        {faqs.length === 0 && (
          <div className={styles.emptyList}>No FAQs yet. Add one below or import from CSV.</div>
        )}
        {faqs.map((faq, i) => (
          <FaqRow
            key={faq.id}
            ref={el => { rowRefs.current[faq.id] = el; }}
            faq={faq}
            index={i}
            onChange={updateFaq}
            onRemove={removeFaq}
            isDragging={draggingId === faq.id}
            isOther={draggingId !== null && draggingId !== faq.id}
            onPointerDownHandle={onPointerDownHandle}
          />
        ))}
      </div>

      {/* Drag ghost */}
      {ghostFaq && (
        <div className={styles.dragGhost} style={ghostStyle}>
          <div className={styles.faqRowHeader}>
            <span className={styles.dragHandle}><GripVertical size={16} /></span>
            <span className={styles.faqIndex}>·</span>
            <span className={styles.faqQuestionPreview}>
              {ghostFaq.question || <span className={styles.placeholder}>Untitled question</span>}
            </span>
          </div>
        </div>
      )}

      {/* Add row */}
      <button className={styles.addBtn} onClick={addFaq} type="button">
        <Plus size={15} />Add FAQ
      </button>

      {/* CSV import */}
      <CsvUpload onParsed={handleCsvParsed} />

      {csvImported > 0 && (
        <div className={styles.importSuccess}>
          ✓ {csvImported} FAQ{csvImported > 1 ? 's' : ''} imported from CSV
        </div>
      )}
    </div>
  );
};
