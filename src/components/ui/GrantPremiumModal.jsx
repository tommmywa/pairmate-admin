import React, { useState, useRef, useEffect } from 'react';
import { Search, X, Crown, User } from 'lucide-react';
import { usersData } from '../../utils/mockData';
import styles from './GrantPremiumModal.module.css';

export const GrantPremiumModal = ({ onClose, onGrant }) => {
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState([]);
  const inputRef = useRef(null);

  // Focus search on open
  useEffect(() => { inputRef.current?.focus(); }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [onClose]);

  const freUsers = usersData.filter(u => u.plan !== 'Premium');

  const results = query.trim().length > 0
    ? freUsers.filter(u =>
        u.name.toLowerCase().includes(query.toLowerCase()) ||
        u.email.toLowerCase().includes(query.toLowerCase())
      )
    : [];

  const isSelected = (user) => selected.some(s => s.id === user.id);

  const toggle = (user) => {
    setSelected(prev =>
      isSelected(user) ? prev.filter(s => s.id !== user.id) : [...prev, user]
    );
  };

  const remove = (id) => setSelected(prev => prev.filter(s => s.id !== id));

  const handleGrant = () => {
    onGrant(selected);
    onClose();
  };

  return (
    <>
      <div className={styles.backdrop} onClick={onClose} />
      <div className={styles.modal} role="dialog" aria-modal="true" aria-label="Grant Premium">

        {/* Header */}
        <div className={styles.header}>
          <div className={styles.headerLeft}>
            <Crown size={18} className={styles.headerIcon} />
            <span className={styles.headerTitle}>Grant Manual Premium</span>
          </div>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close">
            <X size={16} />
          </button>
        </div>

        {/* Search */}
        <div className={styles.searchWrap}>
          <Search size={15} className={styles.searchIcon} />
          <input
            ref={inputRef}
            className={styles.searchInput}
            placeholder="Search by name or email…"
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
          {query && (
            <button className={styles.clearBtn} onClick={() => setQuery('')} aria-label="Clear">
              <X size={13} />
            </button>
          )}
        </div>

        {/* Search results */}
        {results.length > 0 && (
          <div className={styles.results}>
            {results.map(user => (
              <button
                key={user.id}
                className={`${styles.resultItem} ${isSelected(user) ? styles.resultItemSelected : ''}`}
                onClick={() => toggle(user)}
              >
                <img src={user.avatar} alt={user.name} className={styles.resultAvatar} />
                <div className={styles.resultInfo}>
                  <span className={styles.resultName}>{user.name}</span>
                  <span className={styles.resultEmail}>{user.email}</span>
                </div>
                <div className={styles.resultCheck}>
                  {isSelected(user) && <X size={13} />}
                  {!isSelected(user) && <span className={styles.addHint}>Add</span>}
                </div>
              </button>
            ))}
          </div>
        )}

        {query.trim().length > 0 && results.length === 0 && (
          <div className={styles.empty}>No free-plan users match "{query}"</div>
        )}

        {/* Selected users */}
        {selected.length > 0 && (
          <div className={styles.selectedSection}>
            <div className={styles.selectedLabel}>
              Selected users
              <span className={styles.selectedCount}>{selected.length}</span>
            </div>
            <div className={styles.chips}>
              {selected.map(user => (
                <div key={user.id} className={styles.chip}>
                  <img src={user.avatar} alt={user.name} className={styles.chipAvatar} />
                  <span className={styles.chipName}>{user.name}</span>
                  <button className={styles.chipRemove} onClick={() => remove(user.id)} aria-label={`Remove ${user.name}`}>
                    <X size={11} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Empty state when nothing selected and no query */}
        {selected.length === 0 && query.trim().length === 0 && (
          <div className={styles.emptyState}>
            <User size={32} className={styles.emptyIcon} />
            <p>Search for users above to add them to the grant list.</p>
          </div>
        )}

        {/* Footer */}
        <div className={styles.footer}>
          <button className={styles.cancelBtn} onClick={onClose}>Cancel</button>
          <button
            className={styles.grantBtn}
            disabled={selected.length === 0}
            onClick={handleGrant}
          >
            <Crown size={15} />
            {selected.length > 0
              ? `Grant Premium (${selected.length})`
              : 'Grant Premium'}
          </button>
        </div>

      </div>
    </>
  );
};
