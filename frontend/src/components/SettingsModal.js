// src/components/SettingsModal.js
// Create this file in your src/components folder

import React from 'react';
import { useLanguage } from '../LanguageContext';
import './SettingsModal.css';

const SettingsModal = ({ isOpen, onClose }) => {
  const { language, changeLanguage, t } = useLanguage();

  if (!isOpen) return null;

  const languages = [
    { code: 'en', name: 'english', flag: '🇬🇧' },
    { code: 'si', name: 'sinhala', flag: '🇱🇰' },
    { code: 'ta', name: 'tamil', flag: '🇮🇳' },
    { code: 'ja', name: 'japanese', flag: '🇯🇵' }
  ];

  const handleLanguageChange = (langCode) => {
    changeLanguage(langCode);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{t('settingsTitle')}</h2>
          <button className="close-button" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="settings-section">
            <h3>{t('languageSettings')}</h3>
            <p className="section-description">{t('selectLanguage')}</p>
            
            <div className="language-options">
              {languages.map((lang) => (
                <div
                  key={lang.code}
                  className={`language-option ${language === lang.code ? 'active' : ''}`}
                  onClick={() => handleLanguageChange(lang.code)}
                >
                  <span className="language-flag">{lang.flag}</span>
                  <span className="language-name">{t(lang.name)}</span>
                  {language === lang.code && (
                    <span className="checkmark">✓</span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button className="close-modal-button" onClick={onClose}>
            {t('close')}
          </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsModal;