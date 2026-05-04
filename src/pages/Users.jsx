import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { TableContainer, Table, TableHead, TableBody, TableRow, TableHeader, TableCell } from '../components/ui/Table';
import { Badge } from '../components/ui/Badge';
import { Download, Filter, MessageCircle, Send } from 'lucide-react';
import { usersData } from '../utils/mockData';
import styles from './Users.module.css';

export const Users = () => {
  const [filterPlan, setFilterPlan] = useState('All');
  
  const filteredUsers = filterPlan === 'All' 
    ? usersData 
    : usersData.filter(u => u.plan === filterPlan);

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
          
          <select 
            className={styles.filterSelect}
            value={filterPlan}
            onChange={(e) => setFilterPlan(e.target.value)}
          >
            <option value="All">All Plans</option>
            <option value="Premium">Premium</option>
            <option value="Free">Free</option>
          </select>
          
          <select className={styles.filterSelect}>
            <option value="All">All Categories</option>
            <option value="Serious Relationship">Serious Relationship</option>
            <option value="Casual Dating">Casual Dating</option>
          </select>
          
          <select className={styles.filterSelect}>
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Flagged">Flagged</option>
            <option value="Banned">Banned</option>
          </select>
        </div>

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
                <TableRow key={user.id}>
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
      </Card>
    </div>
  );
};
