import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { reportsData, usersData } from '../utils/mockData';
import { AlertTriangle, Shield, AlertCircle, Ban } from 'lucide-react';
import styles from './Moderation.module.css';

export const Moderation = () => {
  const [selectedReport, setSelectedReport] = useState(reportsData[0]);
  
  const reportedUser = usersData.find(u => u.name === selectedReport.reportedUser) || usersData[0];

  const getSeverityVariant = (severity) => {
    switch(severity) {
      case 'High':
      case 'Critical': return 'danger';
      case 'Medium': return 'warning';
      default: return 'neutral';
    }
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Moderation System</h1>
        <p className={styles.pageSubtitle}>Review reported users and take necessary actions.</p>
      </div>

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
                    onClick={() => setSelectedReport(report)}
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

        <Card>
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
            <Button variant="outline" icon={<Shield size={16} />} className="w-full">
              Issue Warning
            </Button>
            <Button variant="outline" icon={<Ban size={16} />} className="w-full">
              Suspend Account (7 Days)
            </Button>
            <Button variant="danger" icon={<AlertTriangle size={16} />} className="w-full">
              Permanently Ban
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
};
