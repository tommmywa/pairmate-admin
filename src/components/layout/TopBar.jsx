import React from 'react';
import { Search, Bell, Menu } from 'lucide-react';
import styles from './TopBar.module.css';

export const TopBar = ({ onMenuClick }) => {
  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <button className={styles.menuBtn} onClick={onMenuClick} aria-label="Open menu">
          <Menu size={20} />
        </button>
        <div className={styles.search}>
          <Search size={18} color="var(--text-muted)" />
          <input
            type="text"
            placeholder="Search users, emails..."
            className={styles.searchInput}
          />
        </div>
      </div>

      <div className={styles.actions}>
        <button className={styles.iconButton}>
          <Bell size={20} />
          <span className={styles.notificationBadge}>3</span>
        </button>
      </div>
    </header>
  );
};
