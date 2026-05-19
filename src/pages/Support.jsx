import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Send, Check, ArrowLeft } from 'lucide-react';
import { ticketsData } from '../utils/mockData';
import styles from './Support.module.css';

// ── Resolve button ────────────────────────────────────────────────────────────
const ResolveButton = ({ ticketId }) => {
  const [state, setState] = useState('idle');

  const handleClick = () => {
    if (state !== 'idle') return;
    setState('loading');
    setTimeout(() => setState('resolved'), 2000);
  };

  if (state === 'resolved') {
    return (
      <button className={`${styles.resolveBtn} ${styles.resolveBtnDone}`} disabled>
        <Check size={14} /> Resolved
      </button>
    );
  }

  if (state === 'loading') {
    return (
      <button className={`${styles.resolveBtn} ${styles.resolveBtnLoading}`} disabled>
        <span className={styles.spinner} /> Marking resolved…
      </button>
    );
  }

  return (
    <button className={styles.resolveBtn} onClick={handleClick}>Mark Resolved</button>
  );
};

export const Support = () => {
  const [activeTicket, setActiveTicket] = useState(ticketsData[0]);
  // Mobile: 'list' | 'chat'
  const [mobileView, setMobileView] = useState('list');

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Open':     return 'danger';
      case 'Pending':  return 'warning';
      case 'Resolved': return 'success';
      default:         return 'neutral';
    }
  };

  const handleSelectTicket = (ticket) => {
    setActiveTicket(ticket);
    setMobileView('chat');
  };

  const TicketList = () => (
    <Card noPadding>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
        <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Inbox</h3>
      </div>
      <div>
        {ticketsData.map(ticket => (
          <div
            key={ticket.id}
            className={`${styles.ticketItem} ${activeTicket.id === ticket.id ? styles.active : ''}`}
            onClick={() => handleSelectTicket(ticket)}
          >
            <div className={styles.ticketHeader}>
              <span className={styles.ticketId}>{ticket.id}</span>
              <span className={styles.ticketDate}>{ticket.date}</span>
            </div>
            <div className={styles.ticketSubject}>{ticket.subject}</div>
            <div className={styles.ticketFooter}>
              <span className={styles.ticketUser}>{ticket.user}</span>
              <Badge variant={getStatusVariant(ticket.status)}>{ticket.status}</Badge>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );

  const ChatPanel = () => (
    <Card noPadding>
      <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div>
          <button className={styles.mobileBack} onClick={() => setMobileView('list')}>
            <ArrowLeft size={15} /> Back to Inbox
          </button>
          <h3 style={{ margin: '0 0 0.25rem 0', fontSize: '1.125rem' }}>{activeTicket.subject}</h3>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{activeTicket.user}</span>
        </div>
        <ResolveButton key={activeTicket.id} ticketId={activeTicket.id} />
      </div>

      <div className={styles.chatContainer}>
        <div className={styles.chatHistory}>
          <div className={`${styles.message} ${styles.messageUser}`}>
            Hi, I paid for premium yesterday but my account still says I'm on the free plan. Can you help?
            <div className={styles.messageTime}>10:42 AM</div>
          </div>
          <div className={`${styles.message} ${styles.messageAdmin}`}>
            Hello! I apologize for the inconvenience. Let me check your transaction history.
            <div className={styles.messageTime}>10:45 AM</div>
          </div>
          <div className={`${styles.message} ${styles.messageAdmin}`}>
            I see the transaction went through. I've manually upgraded your account. You should see the changes if you refresh your app.
            <div className={styles.messageTime}>10:48 AM</div>
          </div>
        </div>

        <div className={styles.chatInputArea}>
          <textarea className={styles.chatInput} rows={2} placeholder="Type your reply..." />
          <Button variant="primary" icon={<Send size={16} />}>Reply</Button>
        </div>
      </div>
    </Card>
  );

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Support Tickets</h1>
        <p className={styles.pageSubtitle}>Manage and resolve user issues and inquiries.</p>
      </div>

      {/* Desktop layout */}
      <div className={styles.grid}>
        <TicketList />
        <ChatPanel />
      </div>

      {/* Mobile layout */}
      <div className={styles.mobileLayout}>
        {mobileView === 'list' ? <TicketList /> : <ChatPanel />}
      </div>
    </div>
  );
};
