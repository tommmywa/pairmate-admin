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
    { time: '2024-05-04 09:12:05', user: 'Mod Sarah',  action: 'Banned user James Wilson' },
    { time: '2024-05-03 16:30:00', user: 'Admin User', action: 'Updated Landing Page copy' },
    { time: '2024-05-03 14:22:10', user: 'Support Tom', action: 'Resolved ticket T-1040' },
  ];

  const admins = [
    { name: 'Admin User (You)', email: 'admin@pairmate.com', role: 'Super Admin', roleVariant: 'primary', canDelete: false },
    { name: 'Sarah Jenkins',    email: 'sarah@pairmate.com', role: 'Moderator',   roleVariant: 'neutral', canDelete: true  },
    { name: 'Tom Harris',       email: 'tom@pairmate.com',   role: 'Support',     roleVariant: 'neutral', canDelete: true  },
  ];

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Platform Settings</h1>
        <p className={styles.pageSubtitle}>Manage admin roles, permissions, and view audit logs.</p>
      </div>

      {/* Admin Roles */}
      <div className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle} style={{ margin: 0 }}>Admin Roles</h2>
          <Button icon={<Plus size={16} />} size="sm">Invite Admin</Button>
        </div>
        <Card noPadding>
          {/* Desktop table */}
          <div className={styles.tableView}>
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
                  {admins.map((admin) => (
                    <TableRow key={admin.email}>
                      <TableCell style={{ fontWeight: 600 }}>{admin.name}</TableCell>
                      <TableCell>{admin.email}</TableCell>
                      <TableCell><Badge variant={admin.roleVariant}>{admin.role}</Badge></TableCell>
                      <TableCell><Badge variant="success">Active</Badge></TableCell>
                      <TableCell>
                        {admin.canDelete && (
                          <Button variant="ghost" style={{ color: 'var(--danger)' }} icon={<Trash2 size={16} />} />
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>

          {/* Mobile card list */}
          <div className={styles.cardView}>
            {admins.map((admin) => (
              <div key={admin.email} className={styles.roleCard}>
                <div className={styles.roleCardInfo}>
                  <span className={styles.roleCardName}>{admin.name}</span>
                  <span className={styles.roleCardEmail}>{admin.email}</span>
                  <div className={styles.roleCardBadges}>
                    <Badge variant={admin.roleVariant}>{admin.role}</Badge>
                    <Badge variant="success">Active</Badge>
                  </div>
                </div>
                {admin.canDelete && (
                  <Button variant="ghost" style={{ color: 'var(--danger)' }} icon={<Trash2 size={16} />} />
                )}
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Audit Logs */}
      <div className={styles.section}>
        <h2 className={styles.sectionTitle}>Audit Logs</h2>
        <Card noPadding>
          <div className={styles.auditLog}>
            {/* Desktop header */}
            <div className={styles.auditLogHead}>
              <div>Timestamp</div>
              <div>User</div>
              <div>Action</div>
            </div>

            {/* Desktop rows */}
            <div className={styles.tableView}>
              {auditLogs.map((log, i) => (
                <div key={i} className={styles.logEntry}>
                  <div className={styles.logTime}>{log.time}</div>
                  <div className={styles.logUser}>{log.user}</div>
                  <div className={styles.logAction}>{log.action}</div>
                </div>
              ))}
            </div>

            {/* Mobile cards */}
            <div className={styles.cardView}>
              {auditLogs.map((log, i) => (
                <div key={i} className={styles.auditCard}>
                  <div className={styles.auditCardAction}>{log.action}</div>
                  <div className={styles.auditCardMeta}>
                    <span className={styles.auditCardUser}>{log.user}</span>
                    <span>·</span>
                    <span>{log.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
