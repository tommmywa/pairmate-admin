import React, { useState } from 'react';
import {
  X, MapPin, Tag, Calendar, Clock, MessageCircle, Send,
  Eye, Edit2, ShieldOff, Ghost, Crown, Trash2, AlertTriangle,
  Check, ChevronRight,
} from 'lucide-react';
import { Badge } from './Badge';
import { Button } from './Button';
import { Toast } from './Toast';
import styles from './UserPanel.module.css';

// ─── Inline confirm row ───────────────────────────────────────────────────────
const ConfirmRow = ({ label, icon, onYes, onNo, yesLabel = 'Yes', noLabel = 'No', tone = 'neutral' }) => (
  <div className={`${styles.confirmRow} ${styles[`confirmRow_${tone}`]}`}>
    <span className={styles.confirmLabel}>
      {icon}
      {label}
    </span>
    <div className={styles.confirmBtns}>
      <button className={`${styles.confirmBtn} ${styles.confirmBtnNo}`} onClick={onNo}>
        {noLabel}
      </button>
      <button className={`${styles.confirmBtn} ${styles.confirmBtnYes} ${styles[`confirmBtnYes_${tone}`]}`} onClick={onYes}>
        {yesLabel}
      </button>
    </div>
  </div>
);

// ─── Edit profile form ────────────────────────────────────────────────────────
const EditForm = ({ user, onSave, onCancel }) => {
  const [form, setForm] = useState({
    name:  user.name  ?? '',
    email: user.email ?? '',
    phone: user.phone ?? '',
    dob:   user.dob   ?? '',
  });

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }));

  return (
    <div className={styles.editForm}>
      <div className={styles.editField}>
        <label className={styles.editLabel}>Full Name</label>
        <input className={styles.editInput} value={form.name} onChange={set('name')} />
      </div>
      <div className={styles.editField}>
        <label className={styles.editLabel}>Email</label>
        <input className={styles.editInput} type="email" value={form.email} onChange={set('email')} />
      </div>
      <div className={styles.editField}>
        <label className={styles.editLabel}>Phone</label>
        <input className={styles.editInput} type="tel" value={form.phone} onChange={set('phone')} placeholder="+1 555 000 0000" />
      </div>
      <div className={styles.editField}>
        <label className={styles.editLabel}>Date of Birth</label>
        <input className={styles.editInput} type="date" value={form.dob} onChange={set('dob')} />
      </div>
      <div className={styles.editActions}>
        <button className={styles.editCancel} onClick={onCancel}>Cancel</button>
        <button className={styles.editSave} onClick={() => onSave(form)}>
          <Check size={14} /> Save Changes
        </button>
      </div>
    </div>
  );
};

// ─── Main panel ───────────────────────────────────────────────────────────────
export const UserPanel = ({ user, onClose }) => {
  const [activeImage, setActiveImage] = useState(0);

  // which action is in confirm/edit mode: null | 'edit' | 'premium' | 'suspend' | 'shadowban' | 'ban' | 'delete'
  const [activeAction, setActiveAction] = useState(null);

  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts((t) => [...t, { id, message, type }]);
  };

  const removeToast = (id) => setToasts((t) => t.filter((x) => x.id !== id));

  const cancel = () => setActiveAction(null);

  const handleSaveProfile = (form) => {
    cancel();
    addToast(`Profile updated for ${form.name}.`, 'success');
  };

  const handleConfirm = (action) => {
    cancel();
    const messages = {
      premium:  { msg: `Premium granted to ${user.name}.`,          type: 'success' },
      suspend:  { msg: `${user.name}'s account has been suspended.`, type: 'warning' },
      shadowban:{ msg: `${user.name} has been shadowbanned.`,        type: 'warning' },
      ban:      { msg: `${user.name}'s account has been banned.`,    type: 'danger'  },
      delete:   { msg: `${user.name}'s account has been deleted.`,   type: 'danger'  },
    };
    const { msg, type } = messages[action];
    addToast(msg, type);
  };

  const handleDecline = (action) => {
    cancel();
    const labels = {
      premium:   'Grant Premium',
      suspend:   'Suspend Account',
      shadowban: 'Shadowban',
      ban:       'Ban Account',
      delete:    'Delete Account',
    };
    addToast(`${labels[action]} cancelled.`, 'warning');
  };

  if (!user) return null;

  const getStatusVariant = (status) => {
    switch (status) {
      case 'Active':  return 'success';
      case 'Banned':  return 'danger';
      case 'Flagged': return 'warning';
      default:        return 'neutral';
    }
  };

  const getPlanVariant = (plan) => (plan === 'Premium' ? 'primary' : 'neutral');

  return (
    <>
      <Toast toasts={toasts} removeToast={removeToast} />

      <div className={styles.overlay} onClick={onClose} />

      <aside className={styles.panel}>
        {/* Header */}
        <div className={styles.panelHeader}>
          <span className={styles.panelTitle}>User Detail</span>
          <button className={styles.closeBtn} onClick={onClose} aria-label="Close panel">
            <X size={18} />
          </button>
        </div>

        <div className={styles.body}>
          {/* Profile hero */}
          <div className={styles.profileHero}>
            <img src={user.avatar} alt={user.name} className={styles.heroAvatar} />
            <div className={styles.heroInfo}>
              <h2 className={styles.heroName}>{user.name}, {user.age}</h2>
              <div className={styles.heroBadges}>
                <Badge variant={getStatusVariant(user.status)}>{user.status}</Badge>
                <Badge variant={getPlanVariant(user.plan)}>{user.plan}</Badge>
              </div>
            </div>
          </div>

          {/* Meta */}
          <div className={styles.metaList}>
            <div className={styles.metaItem}><MapPin size={14} className={styles.metaIcon} />{user.location}</div>
            <div className={styles.metaItem}><Tag size={14} className={styles.metaIcon} />{user.category}</div>
            <div className={styles.metaItem}><Calendar size={14} className={styles.metaIcon} />Joined {user.joinDate}</div>
            <div className={styles.metaItem}><Clock size={14} className={styles.metaIcon} />Active {user.lastActive}</div>
          </div>

          {/* Bio */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>Bio</div>
            <p className={styles.bio}>{user.bio}</p>
          </div>

          {/* Photos */}
          {user.profileImages?.length > 0 && (
            <div className={styles.section}>
              <div className={styles.sectionLabel}>Photos</div>
              <div className={styles.photoGrid}>
                {user.profileImages.map((src, i) => (
                  <button
                    key={i}
                    className={`${styles.photoThumb} ${i === activeImage ? styles.photoThumbActive : ''}`}
                    onClick={() => setActiveImage(i)}
                  >
                    <img src={src} alt={`Photo ${i + 1}`} />
                  </button>
                ))}
              </div>
              <div className={styles.photoPreview}>
                <img src={user.profileImages[activeImage]} alt="Preview" />
              </div>
            </div>
          )}

          {/* Activity metrics */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>Activity Metrics</div>
            <div className={styles.metricsGrid}>
              <div className={styles.metric}>
                <Eye size={16} className={styles.metricIcon} />
                <div className={styles.metricValue}>{user.profileViews.toLocaleString()}</div>
                <div className={styles.metricLabel}>Profile Views</div>
              </div>
              <div className={styles.metric}>
                <MessageCircle size={16} className={styles.metricIcon} style={{ color: '#25D366' }} />
                <div className={styles.metricValue}>{user.waClicks}</div>
                <div className={styles.metricLabel}>WhatsApp Clicks</div>
              </div>
              <div className={styles.metric}>
                <Send size={16} className={styles.metricIcon} style={{ color: '#0088cc' }} />
                <div className={styles.metricValue}>{user.tgClicks}</div>
                <div className={styles.metricLabel}>Telegram Clicks</div>
              </div>
              <div className={styles.metric}>
                <AlertTriangle size={16} className={styles.metricIcon} style={{ color: 'var(--color-accent-yellow)' }} />
                <div className={styles.metricValue}>{user.reportCount}</div>
                <div className={styles.metricLabel}>Reports</div>
              </div>
            </div>
          </div>

          {/* Admin actions */}
          <div className={styles.section}>
            <div className={styles.sectionLabel}>Admin Actions</div>
            <div className={styles.actions}>

              {/* Edit Profile */}
              {activeAction === 'edit' ? (
                <EditForm user={user} onSave={handleSaveProfile} onCancel={cancel} />
              ) : (
                <button
                  className={`${styles.actionBtn}`}
                  onClick={() => setActiveAction('edit')}
                >
                  <Edit2 size={15} />
                  Edit Profile
                  <ChevronRight size={14} className={styles.actionChevron} />
                </button>
              )}

              {/* Grant Premium */}
              {activeAction === 'premium' ? (
                <ConfirmRow
                  label="Grant Premium"
                  icon={<Crown size={15} />}
                  tone="success"
                  yesLabel="Yes, grant"
                  noLabel="Cancel"
                  onYes={() => handleConfirm('premium')}
                  onNo={() => handleDecline('premium')}
                />
              ) : (
                <button className={styles.actionBtn} onClick={() => setActiveAction('premium')}>
                  <Crown size={15} />
                  Grant Premium
                  <ChevronRight size={14} className={styles.actionChevron} />
                </button>
              )}

              {/* Suspend */}
              {activeAction === 'suspend' ? (
                <ConfirmRow
                  label="Suspend Account"
                  icon={<ShieldOff size={15} />}
                  tone="warning"
                  yesLabel="Yes, suspend"
                  noLabel="Cancel"
                  onYes={() => handleConfirm('suspend')}
                  onNo={() => handleDecline('suspend')}
                />
              ) : (
                <button className={styles.actionBtn} onClick={() => setActiveAction('suspend')}>
                  <ShieldOff size={15} />
                  Suspend Account
                  <ChevronRight size={14} className={styles.actionChevron} />
                </button>
              )}

              {/* Shadowban */}
              {activeAction === 'shadowban' ? (
                <ConfirmRow
                  label="Shadowban"
                  icon={<Ghost size={15} />}
                  tone="warning"
                  yesLabel="Yes, shadowban"
                  noLabel="Cancel"
                  onYes={() => handleConfirm('shadowban')}
                  onNo={() => handleDecline('shadowban')}
                />
              ) : (
                <button className={styles.actionBtn} onClick={() => setActiveAction('shadowban')}>
                  <Ghost size={15} />
                  Shadowban
                  <ChevronRight size={14} className={styles.actionChevron} />
                </button>
              )}

              {/* Ban */}
              {activeAction === 'ban' ? (
                <ConfirmRow
                  label="Ban Account"
                  icon={<ShieldOff size={15} />}
                  tone="ban"
                  yesLabel="Yes, ban"
                  noLabel="Cancel"
                  onYes={() => handleConfirm('ban')}
                  onNo={() => handleDecline('ban')}
                />
              ) : (
                <button className={`${styles.actionBtn} ${styles.actionBan}`} onClick={() => setActiveAction('ban')}>
                  <ShieldOff size={15} />
                  Ban Account
                  <ChevronRight size={14} className={styles.actionChevron} />
                </button>
              )}

              {/* Delete */}
              {activeAction === 'delete' ? (
                <ConfirmRow
                  label="Delete Account"
                  icon={<Trash2 size={15} />}
                  tone="danger"
                  yesLabel="Yes, delete"
                  noLabel="Cancel"
                  onYes={() => handleConfirm('delete')}
                  onNo={() => handleDecline('delete')}
                />
              ) : (
                <button className={`${styles.actionBtn} ${styles.actionDelete}`} onClick={() => setActiveAction('delete')}>
                  <Trash2 size={15} />
                  Delete Account
                  <ChevronRight size={14} className={styles.actionChevron} />
                </button>
              )}

            </div>
          </div>
        </div>
      </aside>
    </>
  );
};
