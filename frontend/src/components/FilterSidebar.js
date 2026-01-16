// src/components/FilterSidebar.js
// Create this file in your src/components folder

import React, { useState } from 'react';
import { useLanguage } from '../LanguageContext';
import { 
  Languages, 
  Globe2, 
  Check, 
  Loader2,
  X,
  Sparkles,
  ChevronRight
} from 'lucide-react';
import './FilterSidebar.css';

const FilterSidebar = ({ 
  isOpen, 
  onClose, 
  darkMode, 
  onTranslate,
  isTranslating,
  translationProgress 
}) => {
  const { language, t } = useLanguage();
  const [selectedTranslationLang, setSelectedTranslationLang] = useState(language);

  const translationLanguages = [
    { code: 'en', name: t('english'), flag: '🇬🇧', nativeName: 'English' },
    { code: 'si', name: t('sinhala'), flag: '🇱🇰', nativeName: 'සිංහල' },
    { code: 'ta', name: t('tamil'), flag: '🇮🇳', nativeName: 'தமிழ்' },
    { code: 'ja', name: t('japanese'), flag: '🇯🇵', nativeName: '日本語' }
  ];

  const handleTranslate = () => {
    if (onTranslate) {
      onTranslate(selectedTranslationLang);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div 
        className={`filter-backdrop ${isOpen ? 'active' : ''}`}
        onClick={onClose}
      />

      {/* Sidebar */}
      <div className={`filter-sidebar ${isOpen ? 'open' : ''} ${darkMode ? 'dark' : 'light'}`}>
        {/* Header */}
        <div className="filter-header">
          <div className="filter-header-content">
            <div className="filter-icon-wrapper">
              <Languages className="filter-header-icon" />
            </div>
            <div>
              <h2 className="filter-title">Translation Settings</h2>
              <p className="filter-subtitle">Translate news to your language</p>
            </div>
          </div>
          <button className="filter-close-btn" onClick={onClose}>
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="filter-content">
          {/* Translation Section */}
          <div className="filter-section">
            <div className="section-header">
              <Globe2 className="section-icon" />
              <h3 className="section-title">Select Translation Language</h3>
            </div>
            <p className="section-description">
              Choose a language to translate all news articles
            </p>

            {/* Language Options */}
            <div className="language-grid">
              {translationLanguages.map((lang) => (
                <button
                  key={lang.code}
                  className={`language-card ${selectedTranslationLang === lang.code ? 'active' : ''}`}
                  onClick={() => setSelectedTranslationLang(lang.code)}
                  disabled={isTranslating}
                >
                  <div className="language-card-header">
                    <span className="language-flag">{lang.flag}</span>
                    {selectedTranslationLang === lang.code && (
                      <div className="check-badge">
                        <Check size={16} />
                      </div>
                    )}
                  </div>
                  <div className="language-card-body">
                    <h4 className="language-name">{lang.name}</h4>
                    <p className="language-native">{lang.nativeName}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Translation Progress */}
          {isTranslating && translationProgress && (
            <div className="translation-progress">
              <div className="progress-header">
                <Loader2 className="progress-spinner" />
                <span>Translating articles...</span>
              </div>
              <div className="progress-bar-container">
                <div 
                  className="progress-bar"
                  style={{ 
                    width: `${(translationProgress.current / translationProgress.total) * 100}%` 
                  }}
                />
              </div>
              <p className="progress-text">
                {translationProgress.current} of {translationProgress.total} articles
              </p>
            </div>
          )}

         
        </div>

        {/* Footer */}
        <div className="filter-footer">
          <button 
            className="cancel-btn"
            onClick={onClose}
            disabled={isTranslating}
          >
            Cancel
          </button>
          <button 
            className="translate-btn"
            onClick={handleTranslate}
            disabled={isTranslating || selectedTranslationLang === language}
          >
            {isTranslating ? (
              <>
                <Loader2 className="btn-icon spinning" size={18} />
                Translating...
              </>
            ) : (
              <>
                <Languages className="btn-icon" size={18} />
                Translate News
                <ChevronRight size={18} />
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
};

export default FilterSidebar;