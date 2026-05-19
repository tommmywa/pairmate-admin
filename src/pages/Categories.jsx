import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Edit2, Plus } from 'lucide-react';
import { categoriesData } from '../utils/mockData';
import styles from './Categories.module.css';

export const Categories = () => {
  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>Category Management</h1>
          <p className={styles.pageSubtitle}>Manage intent-based categories for users.</p>
        </div>
        <Button icon={<Plus size={16} />}>Add Category</Button>
      </div>

      <Card noPadding>
        {/* Desktop table */}
        <div className={styles.tableView}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>Category Name</TableHeader>
                  <TableHeader>Users</TableHeader>
                  <TableHeader>Engagement</TableHeader>
                  <TableHeader>Distribution</TableHeader>
                  <TableHeader>Active</TableHeader>
                  <TableHeader>Actions</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {categoriesData.map((cat, index) => (
                  <TableRow key={index}>
                    <TableCell style={{ fontWeight: 600 }}>{cat.name}</TableCell>
                    <TableCell>{cat.users.toLocaleString()}</TableCell>
                    <TableCell>
                      <Badge variant={cat.engagement === 'High' ? 'success' : cat.engagement === 'Medium' ? 'primary' : 'neutral'}>
                        {cat.engagement}
                      </Badge>
                    </TableCell>
                    <TableCell>{cat.value}%</TableCell>
                    <TableCell>
                      <label className={styles.toggleSwitch}>
                        <input type="checkbox" defaultChecked={cat.active} />
                        <span className={styles.slider}></span>
                      </label>
                    </TableCell>
                    <TableCell>
                      <Button variant="ghost" size="sm" icon={<Edit2 size={16} />}>Edit</Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>

        {/* Mobile card list */}
        <div className={styles.cardView}>
          {categoriesData.map((cat, index) => (
            <div key={index} className={styles.catCard}>
              <div className={styles.catCardTop}>
                <span className={styles.catCardName}>{cat.name}</span>
                <label className={styles.toggleSwitch}>
                  <input type="checkbox" defaultChecked={cat.active} />
                  <span className={styles.slider}></span>
                </label>
              </div>
              <div className={styles.catCardMeta}>
                <span className={styles.catCardStat}>
                  <span className={styles.catCardStatLabel}>Users</span>
                  {cat.users.toLocaleString()}
                </span>
                <span className={styles.catCardDot}>·</span>
                <span className={styles.catCardStat}>
                  <span className={styles.catCardStatLabel}>Distribution</span>
                  {cat.value}%
                </span>
              </div>
              <div className={styles.catCardFooter}>
                <Badge variant={cat.engagement === 'High' ? 'success' : cat.engagement === 'Medium' ? 'primary' : 'neutral'}>
                  {cat.engagement}
                </Badge>
                <Button variant="ghost" size="sm" icon={<Edit2 size={16} />}>Edit</Button>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
