import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Toast } from '../components/ui/Toast';
import { reportsData, usersData } from '../utils/mockData';
import { AlertTriangle, Shield, AlertCircle, Ban, ChevronRight, ArrowLeft } from 'lucide-react';
import styles from './Moderation.module.css';

// ── Inline confirm row ────────────────────────────────────────────────────────
const ConfirmRow = ({ label, icon, tone, yesLabel, onYes, onNo }) => (
  <div className={`${styles.confirmRow} ${styles[`confirmRow_${tone}`]}`}>
    <span className={styles.confirmLabel}>
      {icon}
      {label}
    </span>
    <div className={styles.confirmBtns}>
      <button className={styles.confirmNo} onClick={onNo}>Cancel</button>
      <button className={`${styles.confirmYes} ${styles[`confirmYes_${tone}`]}`} onClick={onYes}>
        {yesLabel}
      </button>
    </div>
  </div>
);

export const Moderation = () => {
  const [selectedReport, setSelectedReport] = useState(reportsData[0]);
  const [activeAction, setActiveAction] = useState(null);
  const [toasts, setToasts] = useState([]);
  // Mobile: 'list' | 'detail'
  const [mobileView, setMobileView] = useState('list');

  const reportedUser = usersData.find(u => u.name === selectedReport.reportedUser) || usersData[0];

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
  };

  const removeToast = (id) => setToasts(t => t.filter(x => x.id !== id));

  const cancel = () => setActiveAction(null);

  const handleConfirm = (action) => {
    cancel();
    const messages = {
      warning: { msg: `Warning issued to ${reportedUser.name}.`,              type: 'success' },
      suspend: { msg: `${reportedUser.name} suspended for 7 days.`,           type: 'warning' },
      ban:     { msg: `${reportedUser.name} has been permanently banned.`,    type: 'danger'  },
    };
    const { msg, type } = messages[action];
    addToast(msg, type);
  };

  const handleDecline = (action) => {
    cancel();
    const labels = { warning: 'Issue Warning', suspend: 'Suspend Account', ban: 'Permanently Ban' };
    addToast(`${labels[action]} cancelled.`, 'warning');
  };

  const handleSelectReport = (report) => {
    setSelectedReport(report);
    setActiveAction(null);
    setMobileView('detail');
  };

  const getSeverityVariant = (severity) => {
    switch (severity) {
      case 'High':
      case 'Critical': return 'danger';
      case 'Medium':   return 'warning';
      default:         return 'neutral';
    }
  };

  const DetailPanel = () => (
    <Card>
      {/* Mobile back button */}
      <button className={styles.mobileBack} onClick={() => setMobileView('list')}>
        <ArrowLeft size={16} /> Back to Reports
      </button>

      <div className={styles.panelHeader}>
        <img src={reportedUser.avatar} alt={reportedUser.name} className={styles.panelAvatar} />
        <div className={styles.panelUserInfo}>
          <h3>{reportedUser.name}</h3>
          <p>{reportedUser.email} • {reportedUser.location}</p>
        </div>
      </div>

      <div className={styles.smartFlags}>
        <div className={styles.smartFlagTitle}>Smart Flags</div>
        <div className={styles.flagList}>
          <div className={`${styles.flagItem} ${styles.critical}`}>
            <AlertCircle size={16} />
            Repeated reports (3 in last 24h)
          </div>
          <div className={styles.flagItem}>
            <AlertTriangle size={16} />
            High outbound click anomaly (89 clicks today)
          </div>
        </div>
      </div>

      <div className={styles.smartFlags}>
        <div className={styles.smartFlagTitle}>Report History</div>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          1 prior warning on March 15, 2024.
        </p>
      </div>

      <div className={styles.actionButtons}>
        {activeAction === 'warning' ? (
          <ConfirmRow label="Issue Warning" icon={<Shield size={15} />} tone="success" yesLabel="Yes, warn"
            onYes={() => handleConfirm('warning')} onNo={() => handleDecline('warning')} />
        ) : (
          <button className={styles.actionBtn} onClick={() => setActiveAction('warning')}>
            <Shield size={15} /> Issue Warning <ChevronRight size={14} className={styles.actionChevron} />
          </button>
        )}

        {activeAction === 'suspend' ? (
          <ConfirmRow label="Suspend (7 Days)" icon={<Ban size={15} />} tone="warning" yesLabel="Yes, suspend"
            onYes={() => handleConfirm('suspend')} onNo={() => handleDecline('suspend')} />
        ) : (
          <button className={styles.actionBtn} onClick={() => setActiveAction('suspend')}>
            <Ban size={15} /> Suspend Account (7 Days) <ChevronRight size={14} className={styles.actionChevron} />
          </button>
        )}

        {activeAction === 'ban' ? (
          <ConfirmRow label="Permanently Ban" icon={<AlertTriangle size={15} />} tone="danger" yesLabel="Yes, ban"
            onYes={() => handleConfirm('ban')} onNo={() => handleDecline('ban')} />
        ) : (
          <button className={`${styles.actionBtn} ${styles.actionBan}`} onClick={() => setActiveAction('ban')}>
            <AlertTriangle size={15} /> Permanently Ban <ChevronRight size={14} className={styles.actionChevron} />
          </button>
        )}
      </div>
    </Card>
  );

  return (
    <div>
      <Toast toasts={toasts} removeToast={removeToast} />

      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Moderation System</h1>
        <p className={styles.pageSubtitle}>Review reported users and take necessary actions.</p>
      </div>

      {/* Desktop layout */}
      <div className={styles.grid}>
        <Card noPadding>
          <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
            <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Report Queue</h3>
          </div>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Report Details</TableHeader>
                  <TableHeader>Reported By</TableHeader>
                  <TableHeader>Severity</TableHeader>
                  <TableHeader>Status</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {reportsData.map((report) => (
                  <TableRow
                    key={report.id}
                    onClick={() => handleSelectReport(report)}
                    style={{ backgroundColor: selectedReport.id === report.id ? 'var(--bg-hover)' : 'transparent' }}
                  >
                    <TableCell>
                      <div className={styles.reportReason}>{report.reason}</div>
                      <div className={styles.reportMeta}>Against: {report.reportedUser}</div>
                    </TableCell>
                    <TableCell>{report.reporter}</TableCell>
                    <TableCell>
                      <Badge variant={getSeverityVariant(report.severity)}>{report.severity}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={report.status === 'Pending' ? 'warning' : 'success'}>{report.status}</Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Card>

        <DetailPanel />
      </div>

      {/* Mobile layout */}
      <div className={styles.mobileLayout}>
        {mobileView === 'list' ? (
          <Card noPadding>
            <div style={{ padding: '1rem', borderBottom: '1px solid var(--border-color)' }}>
              <h3 style={{ margin: 0, fontSize: '1rem' }}>Report Queue</h3>
            </div>
            {reportsData.map((report) => (
              <div
                key={report.id}
                className={`${styles.reportCard} ${selectedReport.id === report.id ? styles.reportCardActive : ''}`}
                onClick={() => handleSelectReport(report)}
              >
                <div className={styles.reportCardTop}>
                  <span className={styles.reportReason}>{report.reason}</span>
                  <Badge variant={getSeverityVariant(report.severity)}>{report.severity}</Badge>
                </div>
                <div className={styles.reportCardMeta}>
                  Against: <strong>{report.reportedUser}</strong> · by {report.reporter}
                </div>
                <div className={styles.reportCardFooter}>
                  <Badge variant={report.status === 'Pending' ? 'warning' : 'success'}>{report.status}</Badge>
                  <span className={styles.reportCardCta}>View details →</span>
                </div>
              </div>
            ))}
          </Card>
        ) : (
          <DetailPanel />
        )}
      </div>
    </div>
  );
};


