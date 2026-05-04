import React from 'react';
import { Search, Bell, Plus } from 'lucide-react';
import { Button } from '../ui/Button';
import styles from './TopBar.module.css';

export const TopBar = () => {
  return (
    <header className={styles.topbar}>
      <div className={styles.search}>
        <Search size={18} color="var(--text-muted)" />
        <input 
          type="text" 
          placeholder="Search users, emails..." 
          className={styles.searchInput}
        />
      </div>

      <div className={styles.actions}>
        <Button variant="outline" icon={<Plus size={16} />}>
          Quick Action
        </Button>
        
        <button className={styles.iconButton}>
          <Bell size={20} />
          <span className={styles.notificationBadge}>3</span>
        </button>
      </div>
    </header>
  );
};
