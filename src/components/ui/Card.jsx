import React from 'react';
import styles from './Card.module.css';

export const Card = ({ children, className = '', noPadding = false }) => {
  return (
    <div className={`${styles.card} ${noPadding ? styles.noPadding : ''} ${className}`}>
      {children}
    </div>
  );
};

export const CardHeader = ({ title, children, className = '' }) => {
  return (
    <div className={`${styles.cardHeader} ${className}`}>
      {title && <h3 className={styles.cardTitle}>{title}</h3>}
      {children}
    </div>
  );
};

export const CardContent = ({ children, className = '' }) => {
  return <div className={className}>{children}</div>;
};
