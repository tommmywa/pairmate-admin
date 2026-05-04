import React from 'react';
import styles from './Button.module.css';

export const Button = ({ children, variant = 'primary', className = '', icon, onClick, disabled }) => {
  const variantClass = styles[`btn_${variant}`] || styles.btn_primary;
  
  return (
    <button 
      className={`${styles.btn} ${variantClass} ${className}`}
      onClick={onClick}
      disabled={disabled}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {children}
    </button>
  );
};
