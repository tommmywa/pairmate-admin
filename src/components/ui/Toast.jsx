import React, { useEffect } from 'react';
import { CheckCircle2, XCircle, AlertTriangle, X } from 'lucide-react';
import styles from './Toast.module.css';

export const Toast = ({ toasts, removeToast }) => {
  return (
    <div className={styles.container}>
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={() => removeToast(toast.id)} />
      ))}
    </div>
  );
};

const ToastItem = ({ toast, onRemove }) => {
  useEffect(() => {
    const t = setTimeout(onRemove, 4000);
    return () => clearTimeout(t);
  }, []);

  const icons = {
    success: <CheckCircle2 size={16} />,
    danger:  <XCircle size={16} />,
    warning: <AlertTriangle size={16} />,
  };

  return (
    <div className={`${styles.toast} ${styles[toast.type]}`}>
      <span className={styles.icon}>{icons[toast.type] ?? icons.success}</span>
      <span className={styles.message}>{toast.message}</span>
      <button className={styles.dismiss} onClick={onRemove} aria-label="Dismiss">
        <X size={14} />
      </button>
    </div>
  );
};
