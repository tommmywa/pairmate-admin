import React, { useState, useRef, useEffect } from 'react';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Toast } from '../components/ui/Toast';
import { Card } from '../components/ui/Card';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Send, Bell, Mail, Wifi, ChevronDown, Plus, ArrowLeft, Users, MousePointerClick, BarChart2 } from 'lucide-react';
import { broadcastsData } from '../utils/mockData';
import styles from './Notifications.module.css';

// ── Custom select ─────────────────────────────────────────────────────────────
const FormSelect = ({ value, onChange, options }) => {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (ref.current && !ref.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <div className={styles.selectWrap} ref={ref}>
      <button
        type="button"
        className={`${styles.selectBtn} ${open ? styles.selectBtnOpen : ''}`}
        onClick={() => setOpen(v => !v)}
      >
        <span>{value}</span>
        <ChevronDown size={15} className={`${styles.selectChevron} ${open ? styles.selectChevronOpen : ''}`} />
      </button>
      {open && (
        <div className={styles.selectDropdown}>
          {options.map(opt => (
            <button
              key={opt}
              type="button"
              className={`${styles.selectOption} ${opt === value ? styles.selectOptionActive : ''}`}
              onClick={() => { onChange(opt); setOpen(false); }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ── Phone preview ─────────────────────────────────────────────────────────────
const PhonePreview = ({ title, body, method }) => {
  const [visible, setVisible] = useState(true);
  const hasInApp = method.inApp;
  const hasEmail = method.email;
  const time = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  if (!visible) return (
    <div className={styles.previewHidden}>
      <button className={styles.showPreviewBtn} onClick={() => setVisible(true)}>Show Preview</button>
    </div>
  );

  return (
    <div className={styles.phoneWrap}>
      <div className={styles.phoneContainer}>
        <p className={styles.previewLabel}>Live Preview</p>
        <div className={styles.phone}>
          <div className={styles.phoneNotch}><div className={styles.phoneSpeaker} /></div>
          <div className={styles.statusBar}>
            <span className={styles.statusTime}>{time}</span>
            <div className={styles.statusIcons}>
              <Wifi size={11} />
              <span className={styles.statusBattery}>▮▮▮</span>
            </div>
          </div>
          <div className={styles.screen}>
            {hasInApp && (
              <div className={styles.notifBanner}>
                <div className={styles.notifAppIcon}><Bell size={14} color="white" /></div>
                <div className={styles.notifContent}>
                  <div className={styles.notifMeta}>
                    <span className={styles.notifApp}>Pairmate</span>
                    <span className={styles.notifTime}>now</span>
                  </div>
                  <div className={styles.notifTitle}>{title || <span className={styles.notifPlaceholder}>Your title here</span>}</div>
                  <div className={styles.notifBody}>{body || <span className={styles.notifPlaceholder}>Your message will appear here…</span>}</div>
                </div>
              </div>
            )}
            {hasEmail && (
              <div className={styles.emailCard}>
                <div className={styles.emailHeader}>
                  <div className={styles.emailAppIcon}><Mail size={13} color="white" /></div>
                  <div>
                    <div className={styles.emailFrom}>Pairmate <span className={styles.emailAddress}>&lt;hello@pairmate.app&gt;</span></div>
                    <div className={styles.emailSubject}>{title || <span className={styles.notifPlaceholder}>Subject line</span>}</div>
                  </div>
                </div>
                <div className={styles.emailBody}>{body || <span className={styles.notifPlaceholder}>Email body preview…</span>}</div>
              </div>
            )}
            {!hasInApp && !hasEmail && (
              <div className={styles.previewEmpty}>
                <Bell size={28} className={styles.previewEmptyIcon} />
                <p>Select a delivery method to see the preview</p>
              </div>
            )}
            <div className={styles.homeIndicator} />
          </div>
        </div>
        <button className={styles.closePreviewBtn} onClick={() => setVisible(false)}>Close Preview</button>
      </div>
    </div>
  );
};

// ── Compose view ──────────────────────────────────────────────────────────────
const ComposeView = ({ onBack, onSent }) => {
  const [title,    setTitle]    = useState('');
  const [body,     setBody]     = useState('');
  const [segment,  setSegment]  = useState('All Users');
  const [category, setCategory] = useState('All Categories');
  const [method,   setMethod]   = useState({ inApp: true, email: false });

  const toggleMethod = (key) => setMethod(m => ({ ...m, [key]: !m[key] }));

  const handleSend = () => {
    if (!title.trim()) { onSent(null); return; }
    onSent({ title, segment });
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <button className={styles.backBtn} onClick={onBack}>
            <ArrowLeft size={15} /> Back to Broadcasts
          </button>
          <h1 className={styles.pageTitle}>New Broadcast</h1>
          <p className={styles.pageSubtitle}>Compose and send a message to your users.</p>
        </div>
      </div>

      <div className={styles.layout}>
        <div className={styles.formPanel}>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Target Segment</label>
              <FormSelect value={segment} onChange={setSegment}
                options={['All Users', 'Free Users', 'Premium Users', 'Active in last 7 days']} />
            </div>
            <div className={styles.formGroup}>
              <label className={styles.label}>Category</label>
              <FormSelect value={category} onChange={setCategory}
                options={['All Categories', 'Serious Relationship', 'Casual Dating']} />
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Delivery Method</label>
            <div className={styles.methodGroup}>
              <label className={`${styles.methodOption} ${method.inApp ? styles.methodOptionActive : ''}`}>
                <input type="checkbox" className={styles.hiddenCheck} checked={method.inApp} onChange={() => toggleMethod('inApp')} />
                <Bell size={15} /> In-App Notification
              </label>
              <label className={`${styles.methodOption} ${method.email ? styles.methodOptionActive : ''}`}>
                <input type="checkbox" className={styles.hiddenCheck} checked={method.email} onChange={() => toggleMethod('email')} />
                <Mail size={15} /> Email
              </label>
            </div>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Message Title</label>
            <input type="text" className={styles.input} placeholder="e.g. Try our new Premium features!"
              value={title} onChange={e => setTitle(e.target.value)} maxLength={60} />
            <span className={styles.charCount}>{title.length} / 60</span>
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Message Body</label>
            <textarea className={styles.textarea} rows={4} placeholder="Type your message here…"
              value={body} onChange={e => setBody(e.target.value)} maxLength={200} />
            <span className={styles.charCount}>{body.length} / 200</span>
          </div>

          <div className={styles.actions}>
            <Button variant="ghost" onClick={onBack}>Save Draft</Button>
            <Button variant="primary" icon={<Send size={16} />} onClick={handleSend}>Send Broadcast</Button>
          </div>
        </div>

        <div className={styles.previewPanel}>
          <PhonePreview title={title} body={body} method={method} />
        </div>
      </div>
    </div>
  );
};

// ── Landing / overview ────────────────────────────────────────────────────────
const getOpenRate = (opens, recipients) =>
  recipients > 0 ? `${Math.round((opens / recipients) * 100)}%` : '—';

const LandingView = ({ onNew }) => {
  const totalSent      = broadcastsData.reduce((s, b) => s + b.recipients, 0);
  const totalOpens     = broadcastsData.reduce((s, b) => s + b.opens, 0);
  const avgOpenRate    = `${Math.round((totalOpens / totalSent) * 100)}%`;

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Broadcast Notifications</h1>
          <p className={styles.pageSubtitle}>Send messages to specific user segments.</p>
        </div>
        <Button variant="primary" icon={<Plus size={16} />} onClick={onNew}>
          New Broadcast
        </Button>
      </div>

      {/* Metrics */}
      <div className={styles.metricsRow}>
        <Card>
          <div className={styles.metric}>
            <div className={styles.metricIconWrap} style={{ background: 'rgba(85,221,224,0.1)' }}>
              <Send size={18} color="var(--color-primary)" />
            </div>
            <div>
              <div className={styles.metricLabel}>Total Broadcasts</div>
              <div className={styles.metricValue}>{broadcastsData.length}</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className={styles.metric}>
            <div className={styles.metricIconWrap} style={{ background: 'rgba(5,177,105,0.1)' }}>
              <Users size={18} color="var(--color-semantic-up)" />
            </div>
            <div>
              <div className={styles.metricLabel}>Total Recipients</div>
              <div className={styles.metricValue}>{totalSent.toLocaleString()}</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className={styles.metric}>
            <div className={styles.metricIconWrap} style={{ background: 'rgba(244,176,0,0.1)' }}>
              <MousePointerClick size={18} color="var(--color-accent-yellow)" />
            </div>
            <div>
              <div className={styles.metricLabel}>Total Opens</div>
              <div className={styles.metricValue}>{totalOpens.toLocaleString()}</div>
            </div>
          </div>
        </Card>
        <Card>
          <div className={styles.metric}>
            <div className={styles.metricIconWrap} style={{ background: 'rgba(10,11,13,0.06)' }}>
              <BarChart2 size={18} color="var(--color-ink)" />
            </div>
            <div>
              <div className={styles.metricLabel}>Avg. Open Rate</div>
              <div className={styles.metricValue}>{avgOpenRate}</div>
            </div>
          </div>
        </Card>
      </div>

      {/* History table */}
      <Card noPadding>
        <div className={styles.tableHeader}>
          <h3 className={styles.tableTitle}>Past Broadcasts</h3>
        </div>

        {/* Desktop table */}
        <div className={styles.tableView}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Title</TableHeader>
                  <TableHeader>Segment</TableHeader>
                  <TableHeader>Method</TableHeader>
                  <TableHeader>Sent</TableHeader>
                  <TableHeader>Recipients</TableHeader>
                  <TableHeader>Opens</TableHeader>
                  <TableHeader>Open Rate</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {broadcastsData.map(b => (
                  <TableRow key={b.id}>
                    <TableCell><span className={styles.broadcastTitle}>{b.title}</span></TableCell>
                    <TableCell>{b.segment}</TableCell>
                    <TableCell><Badge variant="neutral">{b.method}</Badge></TableCell>
                    <TableCell>{b.sent}</TableCell>
                    <TableCell>{b.recipients.toLocaleString()}</TableCell>
                    <TableCell>{b.opens.toLocaleString()}</TableCell>
                    <TableCell><span className={styles.openRate}>{getOpenRate(b.opens, b.recipients)}</span></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>

        {/* Mobile card list */}
        <div className={styles.cardView}>
          {broadcastsData.map(b => (
            <div key={b.id} className={styles.broadcastCard}>
              <div className={styles.broadcastCardTop}>
                <span className={styles.broadcastTitle}>{b.title}</span>
                <span className={styles.openRate}>{getOpenRate(b.opens, b.recipients)}</span>
              </div>
              <div className={styles.broadcastCardMeta}>
                {b.segment} · <Badge variant="neutral">{b.method}</Badge>
              </div>
              <div className={styles.broadcastCardStats}>
                <span>{b.recipients.toLocaleString()} recipients</span>
                <span className={styles.broadcastCardDot}>·</span>
                <span>{b.opens.toLocaleString()} opens</span>
                <span className={styles.broadcastCardDot}>·</span>
                <span>{b.sent}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};

// ── Main page ─────────────────────────────────────────────────────────────────
export const Notifications = () => {
  const [view,   setView]   = useState('landing'); // 'landing' | 'compose'
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
  };
  const removeToast = (id) => setToasts(t => t.filter(x => x.id !== id));

  const handleSent = (data) => {
    if (!data) { addToast('Please add a message title before sending.', 'warning'); return; }
    setView('landing');
    addToast(`Broadcast "${data.title}" sent to ${data.segment}.`, 'success');
  };

  return (
    <div>
      <Toast toasts={toasts} removeToast={removeToast} />
      {view === 'landing'
        ? <LandingView onNew={() => setView('compose')} />
        : <ComposeView onBack={() => setView('landing')} onSent={handleSent} />
      }
    </div>
  );
};
