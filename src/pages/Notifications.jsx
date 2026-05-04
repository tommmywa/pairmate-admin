import React from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Send } from 'lucide-react';
import styles from './Notifications.module.css';

export const Notifications = () => {
  return (
    <div>
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Broadcast Notifications</h1>
        <p className={styles.pageSubtitle}>Send messages to specific user segments.</p>
      </div>

      <Card>
        <CardHeader title="New Broadcast" />
        <CardContent>
          <div className={styles.formGrid}>
            <div className={styles.formGroup}>
              <label className={styles.label}>Target Segment</label>
              <select className={styles.select}>
                <option>All Users</option>
                <option>Free Users</option>
                <option>Premium Users</option>
                <option>Active in last 7 days</option>
              </select>
            </div>
            
            <div className={styles.formGroup}>
              <label className={styles.label}>Category</label>
              <select className={styles.select}>
                <option>All Categories</option>
                <option>Serious Relationship</option>
                <option>Casual Dating</option>
              </select>
            </div>
          </div>

          <div className={styles.formGroup} style={{ marginBottom: '1.5rem' }}>
            <label className={styles.label}>Delivery Method</label>
            <div style={{ display: 'flex', gap: '1.5rem' }}>
              <label className={styles.checkboxGroup}>
                <input type="checkbox" defaultChecked />
                In-App Notification
              </label>
              <label className={styles.checkboxGroup}>
                <input type="checkbox" />
                Email
              </label>
            </div>
          </div>

          <div className={styles.formGroup} style={{ marginBottom: '1.5rem' }}>
            <label className={styles.label}>Message Title</label>
            <input type="text" className={styles.input} placeholder="e.g. Try our new Premium features!" />
          </div>

          <div className={styles.formGroup}>
            <label className={styles.label}>Message Body</label>
            <textarea className={styles.textarea} rows={4} placeholder="Type your message here..." />
          </div>

          <div className={styles.actions}>
            <Button variant="ghost">Save Draft</Button>
            <Button variant="primary" icon={<Send size={16} />}>Send Broadcast</Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
