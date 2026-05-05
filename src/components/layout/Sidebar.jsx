import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, Users, ShieldAlert, CreditCard, Activity,
  Tags, FileText, Bell, LifeBuoy, Settings, Heart
} from 'lucide-react';
import styles from './Sidebar.module.css';

const navItems = [
  { path: '/',              label: 'Dashboard',     icon: <LayoutDashboard size={20} /> },
  { path: '/users',         label: 'Users',         icon: <Users size={20} /> },
  { path: '/moderation',    label: 'Moderation',    icon: <ShieldAlert size={20} /> },
  { path: '/subscriptions', label: 'Subscriptions', icon: <CreditCard size={20} /> },
  { path: '/activity',      label: 'Activity',      icon: <Activity size={20} /> },
  { path: '/categories',    label: 'Categories',    icon: <Tags size={20} /> },
  { path: '/cms',           label: 'CMS',           icon: <FileText size={20} /> },
  { path: '/notifications', label: 'Notifications', icon: <Bell size={20} /> },
  { path: '/support',       label: 'Support',       icon: <LifeBuoy size={20} /> },
  { path: '/settings',      label: 'Settings',      icon: <Settings size={20} /> },
];

export const Sidebar = ({ open, onClose }) => {
  return (
    <aside className={`${styles.sidebar} ${open ? styles.sidebarOpen : ''}`}>
      <div className={styles.logo}>
        <Heart size={24} color="var(--accent-green)" fill="var(--accent-green)" />
        Pairmate Admin
      </div>

      <nav className={styles.nav}>
        {navItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
            }
          >
            {item.icon}
            {item.label}
          </NavLink>
        ))}
      </nav>

      <div className={styles.user}>
        <div className={styles.avatar}>A</div>
        <div className={styles.userInfo}>
          <span className={styles.userName}>Admin User</span>
          <span className={styles.userRole}>Super Admin</span>
        </div>
      </div>
    </aside>
  );
};
