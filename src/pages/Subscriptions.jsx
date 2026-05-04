import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Check, Edit2 } from 'lucide-react';
import { usersData } from '../utils/mockData';
import styles from './Subscriptions.module.css';

export const Subscriptions = () => {
  const premiumUsers = usersData.filter(u => u.plan === 'Premium');

  return (
    <div>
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
        <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h3 style={{ margin: 0, fontSize: '1.125rem' }}>Recent Premium Subscriptions</h3>
          <Button variant="outline" size="sm">Grant Manual Premium</Button>
        </div>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableHeader>User</TableHeader>
                <TableHeader>Plan</TableHeader>
                <TableHeader>Status</TableHeader>
                <TableHeader>Renewal Date</TableHeader>
                <TableHeader>Actions</TableHeader>
              </TableRow>
            </TableHead>
            <TableBody>
              {premiumUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div style={{ fontWeight: 600 }}>{user.name}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{user.email}</div>
                  </TableCell>
                  <TableCell>Premium</TableCell>
                  <TableCell><Badge variant="success">Active</Badge></TableCell>
                  <TableCell>2024-06-12</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm" style={{ color: 'var(--danger)' }}>Cancel</Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Card>
    </div>
  );
};
