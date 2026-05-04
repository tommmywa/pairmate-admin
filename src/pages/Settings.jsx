import React from 'react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Plus, Trash2 } from 'lucide-react';
import styles from './Settings.module.css';

export const Settings = () => {
  const auditLogs = [
    { time: '2024-05-04 10:45:12', user: 'Admin User', action: 'Upgraded user David Martinez to Premium' },
    { time: '2024-05-04 09:12:05', user: 'Mod Sarah', action: 'Banned user James Wilson' },
    { time: '2024-05-03 16:30:00', user: 'Admin User', action: 'Updated Landing Page copy' },
    { time: '2024-05-03 14:22:10', user: 'Support Tom', action: 'Resolved ticket T-1040' },
  ];

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Platform Settings</h1>
        <p className={styles.pageSubtitle}>Manage admin roles, permissions, and view audit logs.</p>
      </div>

      <div className={styles.section}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 className={styles.sectionTitle} style={{ margin: 0 }}>Admin Roles</h2>
          <Button icon={<Plus size={16} />} size="sm">Invite Admin</Button>
        </div>
        <Card noPadding>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Name</TableHeader>
                  <TableHeader>Email</TableHeader>
                  <TableHeader>Role</TableHeader>
                  <TableHeader>Status</TableHeader>
                  <TableHeader>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell style={{ fontWeight: 600 }}>Admin User (You)</TableCell>
                  <TableCell>admin@pairmate.com</TableCell>
                  <TableCell><Badge variant="primary">Super Admin</Badge></TableCell>
                  <TableCell><Badge variant="success">Active</Badge></TableCell>
                  <TableCell></TableCell>
                </TableRow>
                <TableRow>
                  <TableCell style={{ fontWeight: 600 }}>Sarah Jenkins</TableCell>
                  <TableCell>sarah@pairmate.com</TableCell>
                  <TableCell><Badge variant="neutral">Moderator</Badge></TableCell>
                  <TableCell><Badge variant="success">Active</Badge></TableCell>
                  <TableCell>
                    <Button variant="ghost" style={{ color: 'var(--danger)' }} icon={<Trash2 size={16} />}></Button>
                  </TableCell>
                </TableRow>
                <TableRow>
                  <TableCell style={{ fontWeight: 600 }}>Tom Harris</TableCell>
                  <TableCell>tom@pairmate.com</TableCell>
                  <TableCell><Badge variant="neutral">Support</Badge></TableCell>
                  <TableCell><Badge variant="success">Active</Badge></TableCell>
                  <TableCell>
                    <Button variant="ghost" style={{ color: 'var(--danger)' }} icon={<Trash2 size={16} />}></Button>
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
        </Card>
      </div>

      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Audit Logs</h2>
        <Card noPadding>
          <div className={styles.auditLog}>
            <div style={{ display: 'grid', gridTemplateColumns: '150px 150px 1fr', padding: '0.75rem', borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', fontWeight: 600, color: 'var(--text-secondary)' }}>
              <div>Timestamp</div>
              <div>User</div>
              <div>Action</div>
            </div>
            {auditLogs.map((log, i) => (
              <div key={i} className={styles.logEntry}>
                <div className={styles.logTime}>{log.time}</div>
                <div className={styles.logUser}>{log.user}</div>
                <div className={styles.logAction}>{log.action}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};
