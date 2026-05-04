import React from 'react';
import styles from './Table.module.css';

export const TableContainer = ({ children }) => {
  return <div className={styles.tableContainer}>{children}</div>;
};

export const Table = ({ children }) => {
  return <table className={styles.table}>{children}</table>;
};

export const TableHead = ({ children }) => {
  return <thead>{children}</thead>;
};

export const TableBody = ({ children }) => {
  return <tbody>{children}</tbody>;
};

export const TableRow = ({ children, onClick, className = '' }) => {
  return (
    <tr 
      className={`${styles.tr} ${className}`} 
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {children}
    </tr>
  );
};

export const TableHeader = ({ children, className = '' }) => {
  return <th className={`${styles.th} ${className}`}>{children}</th>;
};

export const TableCell = ({ children, className = '' }) => {
  return <td className={`${styles.td} ${className}`}>{children}</td>;
};
