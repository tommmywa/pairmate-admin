import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { UserPanel } from '../components/ui/UserPanel';
import { Download, Filter, MessageCircle, Send } from 'lucide-react';
import { FilterPill } from '../components/ui/FilterPill';
import { usersData } from '../utils/mockData';
import styles from './Users.module.css';

export const Users = () => {
  const [filterPlan, setFilterPlan] = useState('All');
  const [filterCategory, setFilterCategory] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All');
  const [selectedUser, setSelectedUser] = useState(null);

  const filteredUsers = usersData.filter((u) => {
    if (filterPlan !== 'All' && u.plan !== filterPlan) return false;
    if (filterCategory !== 'All' && u.category !== filterCategory) return false;
    if (filterStatus !== 'All' && u.status !== filterStatus) return false;
    return true;
  });

  const getStatusVariant = (status) => {
    switch(status) {
      case 'Active': return 'success';
      case 'Banned': return 'danger';
      case 'Flagged': return 'warning';
      default: return 'neutral';
    }
  };

  const getPlanVariant = (plan) => {
    return plan === 'Premium' ? 'primary' : 'neutral';
  };

  return (
    <div>
      <div className={styles.pageHeader}>
        <div>
          <h1 className={styles.pageTitle}>User Management</h1>
          <p className={styles.pageSubtitle}>Manage and monitor all platform users.</p>
        </div>
        <Button variant="outline" icon={<Download size={16} />}>Export CSV</Button>
      </div>

      <Card noPadding>
        <div className={styles.filters}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-secondary)' }}>
            <Filter size={16} />
            <span style={{ fontSize: '0.875rem', fontWeight: 500 }}>Filters</span>
          </div>

          <FilterPill
            value={filterPlan}
            onChange={setFilterPlan}
            options={[
              { value: 'All', label: 'All Plans' },
              { value: 'Premium', label: 'Premium' },
              { value: 'Free', label: 'Free' },
            ]}
          />

          <FilterPill
            value={filterCategory}
            onChange={setFilterCategory}
            options={[
              { value: 'All', label: 'All Categories' },
              { value: 'Serious Relationship', label: 'Serious Relationship' },
              { value: 'Casual Dating', label: 'Casual Dating' },
            ]}
          />

          <FilterPill
            value={filterStatus}
            onChange={setFilterStatus}
            options={[
              { value: 'All', label: 'All Statuses' },
              { value: 'Active', label: 'Active' },
              { value: 'Flagged', label: 'Flagged' },
              { value: 'Banned', label: 'Banned' },
            ]}
          />
        </div>

        {/* Desktop table */}
        <div className={styles.tableView}>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableHeader>User</TableHeader>
                  <TableHeader>Location</TableHeader>
                  <TableHeader>Category</TableHeader>
                  <TableHeader>Plan</TableHeader>
                  <TableHeader>Status</TableHeader>
                  <TableHeader>Outbound Clicks</TableHeader>
                  <TableHeader>Join Date</TableHeader>
                </TableRow>
              </TableHead>
              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow
                    key={user.id}
                    onClick={() => setSelectedUser(user)}
                  >
                    <TableCell>
                      <div className={styles.userProfileCell}>
                        <img src={user.avatar} alt={user.name} className={styles.avatar} />
                        <div className={styles.userInfo}>
                          <span className={styles.userName}>{user.name}, {user.age}</span>
                          <span className={styles.userEmail}>{user.email}</span>
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.location}</TableCell>
                    <TableCell>{user.category}</TableCell>
                    <TableCell>
                      <Badge variant={getPlanVariant(user.plan)}>{user.plan}</Badge>
                    </TableCell>
                    <TableCell>
                      <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className={styles.contactIcons}>
                        <div className={styles.contactBadge}>
                          <MessageCircle size={14} color="#25D366" />
                          {user.waClicks}
                        </div>
                        <div className={styles.contactBadge}>
                          <Send size={14} color="#0088cc" />
                          {user.tgClicks}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>{user.joinDate}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </div>

        {/* Mobile card list */}
        <div className={styles.cardView}>
          {filteredUsers.map((user) => (
            <div
              key={user.id}
              className={styles.userCard}
              onClick={() => setSelectedUser(user)}
            >
              <div className={styles.userCardTop}>
                <div className={styles.userProfileCell}>
                  <img src={user.avatar} alt={user.name} className={styles.avatar} />
                  <div className={styles.userInfo}>
                    <span className={styles.userName}>{user.name}, {user.age}</span>
                    <span className={styles.userEmail}>{user.email}</span>
                  </div>
                </div>
                <div className={styles.userCardBadges}>
                  <Badge variant={getPlanVariant(user.plan)}>{user.plan}</Badge>
                  <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
                </div>
              </div>
              <div className={styles.userCardMeta}>
                <span className={styles.userCardMetaItem}>{user.location}</span>
                <span className={styles.userCardMetaDot}>·</span>
                <span className={styles.userCardMetaItem}>{user.category}</span>
              </div>
              <div className={styles.userCardFooter}>
                <div className={styles.contactIcons}>
                  <div className={styles.contactBadge}>
                    <MessageCircle size={13} color="#25D366" />
                    {user.waClicks}
                  </div>
                  <div className={styles.contactBadge}>
                    <Send size={13} color="#0088cc" />
                    {user.tgClicks}
                  </div>
                </div>
                <span className={styles.userCardDate}>{user.joinDate}</span>
              </div>
            </div>
          ))}
        </div>
      </Card>

      <UserPanel user={selectedUser} onClose={() => setSelectedUser(null)} />
    </div>
  );
};
