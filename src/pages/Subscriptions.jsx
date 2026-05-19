import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Toast } from '../components/ui/Toast';
import { GrantPremiumModal } from '../components/ui/GrantPremiumModal';
import { Check, Edit2, Crown } from 'lucide-react';
import { usersData } from '../utils/mockData';
import styles from './Subscriptions.module.css';

const CancelConfirm = ({ userName, onConfirm, onCancel }) => (
  <div className={styles.confirmRow}>
    <span className={styles.confirmLabel}>Cancel subscription?</span>
    <div className={styles.confirmBtns}>
      <button className={styles.confirmNo} onClick={onCancel}>No</button>
      <button className={styles.confirmYes} onClick={onConfirm}>Yes, cancel</button>
    </div>
  </div>
);

const SubscriptionRow = ({ user, onToast }) => {
  const [confirming, setConfirming] = useState(false);

  const handleConfirm = () => {
    setConfirming(false);
    onToast(`Subscription cancelled for ${user.name}.`, 'danger');
  };

  const handleCancel = () => {
    setConfirming(false);
    onToast('Cancellation aborted.', 'warning');
  };

  return (
    <TableRow key={user.id}>
      <TableCell>
        <div style={{ fontWeight: 600, color: 'var(--color-ink)' }}>{user.name}</div>
        <div style={{ fontSize: '0.75rem', color: 'var(--color-muted)' }}>{user.email}</div>
      </TableCell>
      <TableCell>Premium</TableCell>
      <TableCell><Badge variant="success">Active</Badge></TableCell>
      <TableCell>2024-06-12</TableCell>
      <TableCell style={{ width: '240px' }}>
        {confirming ? (
          <CancelConfirm userName={user.name} onConfirm={handleConfirm} onCancel={handleCancel} />
        ) : (
          <button className={styles.cancelBtn} onClick={() => setConfirming(true)}>Cancel</button>
        )}
      </TableCell>
    </TableRow>
  );
};

// Mobile card for each subscription
const SubscriptionCard = ({ user, onToast }) => {
  const [confirming, setConfirming] = useState(false);

  const handleConfirm = () => {
    setConfirming(false);
    onToast(`Subscription cancelled for ${user.name}.`, 'danger');
  };

  const handleCancel = () => {
    setConfirming(false);
    onToast('Cancellation aborted.', 'warning');
  };

  return (
    <div className={styles.subCard}>
      <div className={styles.subCardTop}>
        <div>
          <div className={styles.subCardName}>{user.name}</div>
          <div className={styles.subCardEmail}>{user.email}</div>
        </div>
        <Badge variant="success">Active</Badge>
      </div>
      <div className={styles.subCardMeta}>
        <span>Premium · Renews 2024-06-12</span>
      </div>
      {confirming ? (
        <CancelConfirm userName={user.name} onConfirm={handleConfirm} onCancel={handleCancel} />
      ) : (
        <button className={styles.cancelBtn} onClick={() => setConfirming(true)}>Cancel Subscription</button>
      )}
    </div>
  );
};

export const Subscriptions = () => {
  const premiumUsers = usersData.filter(u => u.plan === 'Premium');
  const [toasts, setToasts] = useState([]);
  const [showGrantModal, setShowGrantModal] = useState(false);
  const [grantList, setGrantList] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
  };

  const removeToast = (id) => setToasts(t => t.filter(x => x.id !== id));

  const handleGrant = (users) => {
    setGrantList([]);
    const names = users.map(u => u.name).join(', ');
    addToast(`Premium granted to ${names}.`, 'success');
  };

  return (
    <div>
      <Toast toasts={toasts} removeToast={removeToast} />

      {showGrantModal && (
        <GrantPremiumModal onClose={() => setShowGrantModal(false)} onGrant={handleGrant} />
      )}

      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Subscription Management</h1>
        <p className={styles.pageSubtitle}>Manage plans, view revenue, and handle user subscriptions.</p>
      </div>

      <div className={styles.plansGrid}>
        <Card className={styles.planCard}>
          <div className={styles.planHeader}>
            <div className={styles.planName}>Free Plan</div>
            <div className={styles.planPrice}>$0<span>/mo</span></div>
          </div>
          <div className={styles.planFeatures}>
            <div className={styles.feature}><Check size={16} className={styles.featureIcon} /> Basic profile creation</div>
            <div className={styles.feature}><Check size={16} className={styles.featureIcon} /> Browse matches</div>
            <div className={styles.feature}><Check size={16} className={styles.featureIcon} /> Limited outbound clicks (5/day)</div>
          </div>
          <Button variant="outline" className="w-full" icon={<Edit2 size={16} />}>Edit Plan</Button>
        </Card>

        <Card className={`${styles.planCard} ${styles.planCardPrimary}`}>
          <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--accent-green)', color: 'white', padding: '0.25rem 1rem', fontSize: '0.75rem', fontWeight: 600, borderBottomLeftRadius: 'var(--border-radius-sm)' }}>
            POPULAR
          </div>
          <div className={styles.planHeader}>
            <div className={styles.planName}>Premium Plan</div>
            <div className={styles.planPrice}>$12.99<span>/mo</span></div>
          </div>
          <div className={styles.planFeatures}>
            <div className={styles.feature}><Check size={16} className={styles.featureIcon} /> Everything in Free</div>
            <div className={styles.feature}><Check size={16} className={styles.featureIcon} /> Unlimited outbound clicks</div>
            <div className={styles.feature}><Check size={16} className={styles.featureIcon} /> See who viewed you</div>
            <div className={styles.feature}><Check size={16} className={styles.featureIcon} /> Priority support</div>
          </div>
          <Button variant="primary" className="w-full" icon={<Edit2 size={16} />}>Edit Plan</Button>
        </Card>
      </div>

      <Card noPadding>
        <div className={styles.tableCardHeader}>
          <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Recent Premium Subscriptions</h3>
          <Button variant="outline" size="sm" icon={<Crown size={15} />} onClick={() => setShowGrantModal(true)}>
            {grantList.length > 0 ? `Grant Premium (${grantList.length})` : 'Grant Manual Premium'}
          </Button>
        </div>

        {/* Desktop table */}
        <div className={styles.tableView}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>User</TableHeader>
                  <TableHeader>Plan</TableHeader>
                  <TableHeader>Status</TableHeader>
                  <TableHeader>Renewal Date</TableHeader>
                  <TableHeader style={{ width: '240px' }}>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {premiumUsers.map((user) => (
                  <SubscriptionRow key={user.id} user={user} onToast={addToast} />
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>

        {/* Mobile card list */}
        <div className={styles.cardView}>
          {premiumUsers.map((user) => (
            <SubscriptionCard key={user.id} user={user} onToast={addToast} />
          ))}
        </div>
      </Card>
    </div>
  );
};
