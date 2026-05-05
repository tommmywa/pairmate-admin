import React, { useState } from 'react';
import { Card, CardHeader, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { FaqEditor } from '../components/ui/FaqEditor';
import { LegalUploader } from '../components/ui/LegalUploader';
import { Toast } from '../components/ui/Toast';
import { Save } from 'lucide-react';
import styles from './CMS.module.css';

export const CMS = () => {
  const [activeSection, setActiveSection] = useState('landing');
  const [toasts, setToasts] = useState([]);

  const addToast = (message, type = 'success') => {
    const id = Date.now();
    setToasts(t => [...t, { id, message, type }]);
  };

  const removeToast = (id) => setToasts(t => t.filter(x => x.id !== id));

  const handlePublish = () => {
    const labels = { landing: 'Landing Page', onboarding: 'Onboarding Flow', faqs: 'FAQs', legal: 'Legal & Privacy' };
    addToast(`${labels[activeSection]} published successfully.`, 'success');
  };

  return (
    <div>
      <Toast toasts={toasts} removeToast={removeToast} />
      <div className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>Content Management</h1>
        <p className={styles.pageSubtitle}>Edit copy and assets for the main application.</p>
      </div>

      <div className={styles.grid}>
        <Card noPadding style={{ alignSelf: 'start' }}>
          <div className={styles.sectionList} style={{ padding: '1rem' }}>
            <div 
              className={`${styles.sectionItem} ${activeSection === 'landing' ? styles.active : ''}`}
              onClick={() => setActiveSection('landing')}
            >
              Landing Page
            </div>
            <div 
              className={`${styles.sectionItem} ${activeSection === 'onboarding' ? styles.active : ''}`}
              onClick={() => setActiveSection('onboarding')}
            >
              Onboarding Flow
            </div>
            <div 
              className={`${styles.sectionItem} ${activeSection === 'faqs' ? styles.active : ''}`}
              onClick={() => setActiveSection('faqs')}
            >
              FAQs
            </div>
            <div 
              className={`${styles.sectionItem} ${activeSection === 'legal' ? styles.active : ''}`}
              onClick={() => setActiveSection('legal')}
            >
              Legal & Privacy
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader title={`Editing: ${activeSection === 'landing' ? 'Landing Page' : activeSection === 'onboarding' ? 'Onboarding Flow' : activeSection === 'faqs' ? 'FAQs' : 'Legal & Privacy'}`} />
          <CardContent>
            {activeSection === 'landing' && (
              <div className={styles.editorContainer}>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Hero Headline</label>
                  <input type="text" className={styles.input} defaultValue="Find what you're looking for, effortlessly." />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Hero Subheadline</label>
                  <textarea className={styles.textarea} rows={3} defaultValue="Join Pairmate to connect with people looking for exactly the same thing as you. No games, just genuine intent." />
                </div>
                <div className={styles.inputGroup}>
                  <label className={styles.label}>Call to Action Text</label>
                  <input type="text" className={styles.input} defaultValue="Join for Free" />
                </div>
              </div>
            )}
            {activeSection === 'faqs' && (
              <FaqEditor />
            )}
            {activeSection === 'legal' && (
              <LegalUploader />
            )}
            {activeSection !== 'landing' && activeSection !== 'faqs' && activeSection !== 'legal' && (
              <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>
                Content editor for {activeSection} loads here.
              </div>
            )}

            <div className={styles.actions}>
              <Button variant="ghost">Cancel</Button>
              <Button variant="primary" icon={<Save size={16} />} onClick={handlePublish}>Publish Changes</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
