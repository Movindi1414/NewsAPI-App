// src/App.js
// Complete App.js with Video Background - Replace Your Entire App.js

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { 
  Search, 
  TrendingUp, 
  Globe, 
  Zap, 
  Briefcase, 
  Heart, 
  Cpu, 
  Award,
  Bookmark,
  BookmarkCheck,
  ChevronRight,
  Calendar,
  User,
  RefreshCw,
  X,
  Filter
} from 'lucide-react';
import './App.css';
import { LanguageProvider, useLanguage } from './LanguageContext';
import SettingsModal from './components/SettingsModal';
import FilterSidebar from './components/FilterSidebar';
import VideoBackground from './components/VideoBackground';
import Navbar from './components/Navbar';
import Notification from './components/Notification';
import { translateArticles } from './translationService';

// Main App Content Component
function AppContent() {
  const { t, language } = useLanguage();
  
  const [articles, setArticles] = useState([]);
  const [originalArticles, setOriginalArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('general');
  const [savedArticles, setSavedArticles] = useState([]);
  const [darkMode, setDarkMode] = useState(true);
  const [notification, setNotification] = useState(null);
  const [showSaved, setShowSaved] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [translationProgress, setTranslationProgress] = useState(null);
  const [currentTranslationLang, setCurrentTranslationLang] = useState('en');

  const categories = [
    { id: 'general', name: t('general'), icon: TrendingUp, color: 'from-emerald-600 to-green-700' },
    { id: 'business', name: t('business'), icon: Briefcase, color: 'from-green-600 to-teal-600' },
    { id: 'technology', name: t('technology'), icon: Cpu, color: 'from-teal-600 to-emerald-600' },
    { id: 'sports', name: t('sports'), icon: Award, color: 'from-green-700 to-emerald-700' },
    { id: 'health', name: t('health'), icon: Heart, color: 'from-emerald-600 to-teal-700' },
    { id: 'science', name: t('science'), icon: Zap, color: 'from-teal-700 to-green-700' },
  ];

  const fetchNews = async (category = 'general', query = '') => {
    setLoading(true);
    try {
      const response = await axios.get('http://localhost:5000/api/news', {
        params: { category, query }
      });
      const fetchedArticles = response.data.articles || [];
      setArticles(fetchedArticles);
      setOriginalArticles(fetchedArticles);
      setCurrentTranslationLang('en');
      showNotification(`Loaded ${fetchedArticles.length} articles successfully`, 'success');
    } catch (error) {
      console.error('Error fetching news:', error);
      showNotification(t('error'), 'error');
      setArticles([]);
      setOriginalArticles([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchNews(selectedCategory, searchQuery);
    const savedFromStorage = JSON.parse(localStorage.getItem('savedArticles')) || [];
    setSavedArticles(savedFromStorage);
  }, [selectedCategory]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchNews(selectedCategory, searchQuery);
  };

  const handleTranslate = async (targetLang) => {
    if (targetLang === currentTranslationLang) {
      showNotification('Already in this language', 'info');
      return;
    }

    setIsTranslating(true);
    setTranslationProgress({ current: 0, total: originalArticles.length });

    try {
      if (targetLang === 'en') {
        setArticles(originalArticles);
        setCurrentTranslationLang('en');
        showNotification('Returned to original language', 'success');
      } else {
        const translated = await translateArticles(
          originalArticles,
          targetLang,
          (current, total) => {
            setTranslationProgress({ current, total });
          }
        );
        setArticles(translated);
        setCurrentTranslationLang(targetLang);
        showNotification(`News translated successfully!`, 'success');
      }
      setIsFilterOpen(false);
    } catch (error) {
      console.error('Translation error:', error);
      showNotification('Translation failed. Please try again.', 'error');
    } finally {
      setIsTranslating(false);
      setTranslationProgress(null);
    }
  };

  const saveArticle = (article) => {
    const isAlreadySaved = savedArticles.some(saved => saved.url === article.url);
    
    if (isAlreadySaved) {
      const updated = savedArticles.filter(saved => saved.url !== article.url);
      setSavedArticles(updated);
      localStorage.setItem('savedArticles', JSON.stringify(updated));
      showNotification('Article removed from saved', 'info');
    } else {
      const updated = [...savedArticles, article];
      setSavedArticles(updated);
      localStorage.setItem('savedArticles', JSON.stringify(updated));
      showNotification('Article saved successfully!', 'success');
    }
  };

  const isArticleSaved = (article) => {
    return savedArticles.some(saved => saved.url === article.url);
  };

  const showNotification = (message, type) => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    showNotification(`${!darkMode ? 'Dark' : 'Light'} mode activated`, 'info');
  };

  const ArticleCard = ({ article }) => {
    return (
      <div className={`group relative rounded-xl overflow-hidden transition-all duration-300 hover:shadow-2xl ${
        darkMode 
          ? 'bg-gray-900/70 backdrop-blur-sm border border-emerald-900/30 hover:border-emerald-700/50' 
          : 'bg-white/90 backdrop-blur-sm shadow-lg hover:shadow-emerald-200/50 border border-gray-200'
      }`}>
        
        <div className="relative h-48 overflow-hidden bg-gradient-to-br from-emerald-600 to-teal-700">
          {article.urlToImage ? (
            <img 
              src={article.urlToImage} 
              alt={article.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <Globe className="w-20 h-20 text-white/20" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
          
          <button
            onClick={() => saveArticle(article)}
            className={`absolute top-3 right-3 p-2.5 rounded-lg backdrop-blur-md transition-all duration-300 ${
              isArticleSaved(article)
                ? 'bg-emerald-600/90 scale-105'
                : 'bg-black/30 hover:bg-black/50'
            } shadow-lg`}
          >
            {isArticleSaved(article) ? (
              <BookmarkCheck className="w-4 h-4 text-white" />
            ) : (
              <Bookmark className="w-4 h-4 text-white" />
            )}
          </button>

          <div className="absolute top-3 left-3 flex gap-2">
            <span className={`px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-md bg-gradient-to-r ${
              categories.find(cat => cat.id === selectedCategory)?.color || 'from-emerald-600 to-green-700'
            } shadow-lg`}>
              {categories.find(cat => cat.id === selectedCategory)?.name || selectedCategory}
            </span>
            {article.translated && (
              <span className="px-3 py-1 rounded-md text-[10px] font-bold uppercase tracking-wide text-white backdrop-blur-md bg-blue-600 shadow-lg">
                Translated
              </span>
            )}
          </div>
        </div>

        <div className="p-5 space-y-3">
          <h3 className={`text-lg font-bold leading-tight line-clamp-2 ${
            darkMode ? 'text-white' : 'text-gray-900'
          } group-hover:text-emerald-600 transition-colors duration-300`}>
            {article.title}
          </h3>

          <p className={`text-sm leading-relaxed line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            {article.description || t('noResults')}
          </p>

          <div className={`flex items-center gap-4 text-xs ${darkMode ? 'text-gray-500' : 'text-gray-500'} pt-2 border-t ${darkMode ? 'border-gray-800' : 'border-gray-200'}`}>
            <div className="flex items-center gap-1.5">
              <User className="w-3.5 h-3.5" />
              <span className="font-medium">{article.source?.name || t('author')}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5" />
              <span>{new Date(article.publishedAt).toLocaleDateString()}</span>
            </div>
          </div>

          <a
            href={article.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-sm transition-all duration-300 ${
              darkMode
                ? 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500'
                : 'bg-gradient-to-r from-emerald-600 to-green-600 hover:from-emerald-700 hover:to-green-700'
            } text-white shadow-md hover:shadow-lg transform hover:-translate-y-0.5`}
          >
            {t('readMore')}
            <ChevronRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    );
  };

  return (
    <div className={`min-h-screen transition-all duration-500 relative ${
      darkMode 
        ? 'bg-gradient-to-br from-gray-950 via-gray-900 to-emerald-950/20' 
        : 'bg-gradient-to-br from-gray-50 via-white to-emerald-50/30'
    }`}>
      {/* Professional Video Background */}
      <VideoBackground darkMode={darkMode} />
      
      {/* All Content Above Video */}
      <div className="relative z-10">
        {notification && (
          <Notification
            message={notification.message}
            type={notification.type}
            onClose={() => setNotification(null)}
          />
        )}

        <Navbar
          darkMode={darkMode}
          toggleDarkMode={toggleDarkMode}
          savedCount={savedArticles.length}
          onSavedClick={() => setShowSaved(!showSaved)}
          onSettingsClick={() => setIsSettingsOpen(true)}
        />

        <SettingsModal 
          isOpen={isSettingsOpen} 
          onClose={() => setIsSettingsOpen(false)} 
        />

        <FilterSidebar
          isOpen={isFilterOpen}
          onClose={() => setIsFilterOpen(false)}
          darkMode={darkMode}
          onTranslate={handleTranslate}
          isTranslating={isTranslating}
          translationProgress={translationProgress}
        />

        <button
          onClick={() => setIsFilterOpen(true)}
          className={`fixed right-6 bottom-6 z-50 w-14 h-14 rounded-full shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${
            darkMode
              ? 'bg-gradient-to-r from-emerald-600 to-teal-600'
              : 'bg-gradient-to-r from-emerald-600 to-green-600'
          } text-white`}
          title="Translation Settings"
        >
          <Filter size={24} />
        </button>

        {showSaved && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <div 
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setShowSaved(false)}
            ></div>
            <div className={`relative w-full max-w-lg h-full overflow-y-auto ${
              darkMode ? 'bg-gray-900' : 'bg-white'
            } shadow-2xl`}>
              <div className={`sticky top-0 z-10 px-6 py-5 border-b ${
                darkMode ? 'bg-gray-900/95 border-emerald-900/30 backdrop-blur-lg' : 'bg-white/95 border-gray-200 backdrop-blur-lg'
              }`}>
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className={`text-2xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                      Saved Articles
                    </h2>
                    <p className={`text-sm ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {savedArticles.length} {savedArticles.length === 1 ? 'article' : 'articles'} saved
                    </p>
                  </div>
                  <button
                    onClick={() => setShowSaved(false)}
                    className={`p-2 rounded-lg transition-all ${
                      darkMode ? 'hover:bg-gray-800 text-gray-400' : 'hover:bg-gray-100 text-gray-600'
                    }`}
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>
              </div>
              <div className="p-6 space-y-4">
                {savedArticles.map((article, index) => (
                  <ArticleCard key={index} article={article} />
                ))}
                {savedArticles.length === 0 && (
                  <div className="text-center py-20">
                    <BookmarkCheck className={`w-16 h-16 mx-auto mb-4 ${darkMode ? 'text-gray-700' : 'text-gray-300'}`} />
                    <p className={`text-lg font-medium ${darkMode ? 'text-gray-500' : 'text-gray-400'}`}>
                      No saved articles yet
                    </p>
                    <p className={`text-sm mt-2 ${darkMode ? 'text-gray-600' : 'text-gray-500'}`}>
                      Start saving articles to read them later
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="max-w-7xl mx-auto px-6 py-10">
          <div className="text-center mb-14 space-y-5">
            <h2 className={`text-5xl md:text-6xl font-black leading-tight ${
              darkMode 
                ? 'bg-gradient-to-r from-emerald-400 via-white to-teal-400 bg-clip-text text-transparent'
                : 'bg-gradient-to-r from-emerald-700 via-green-700 to-teal-700 bg-clip-text text-transparent'
            }`}>
              {t('appTitle')}
            </h2>
            <p className={`text-lg ${darkMode ? 'text-gray-400' : 'text-gray-600'} max-w-2xl mx-auto`}>
              {t('tagline')}
            </p>
          </div>

          <form onSubmit={handleSearch} className="mb-12">
            <div className={`relative max-w-3xl mx-auto rounded-xl overflow-hidden shadow-xl backdrop-blur-sm ${
              darkMode ? 'bg-gray-900/60 border border-emerald-900/30' : 'bg-white/80 border border-gray-200'
            }`}>
              <Search className={`absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 ${
                darkMode ? 'text-emerald-500' : 'text-emerald-600'
              }`} />
              <input
                type="text"
                placeholder={t('searchPlaceholder')}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className={`w-full pl-14 pr-32 py-4 text-base outline-none ${
                  darkMode 
                    ? 'bg-transparent text-white placeholder-gray-500' 
                    : 'bg-transparent text-gray-900 placeholder-gray-400'
                }`}
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2.5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-lg font-semibold hover:from-emerald-500 hover:to-teal-500 transition-all shadow-md"
              >
                {t('searchButton')}
              </button>
            </div>
          </form>

          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className={`w-1 h-6 rounded-full bg-gradient-to-b ${darkMode ? 'from-emerald-500 to-teal-600' : 'from-emerald-600 to-green-700'}`}></div>
              <h3 className={`text-xl font-bold ${darkMode ? 'text-white' : 'text-gray-900'}`}>
                {t('categories')}
              </h3>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`p-4 rounded-xl transition-all duration-300 backdrop-blur-sm ${
                      selectedCategory === category.id
                        ? `bg-gradient-to-r ${category.color} text-white shadow-lg scale-105`
                        : darkMode
                        ? 'bg-gray-900/60 text-gray-400 hover:bg-gray-800/60 border border-emerald-900/30'
                        : 'bg-white/80 text-gray-600 hover:bg-emerald-50/80 shadow-md border border-gray-200'
                    }`}
                  >
                    <Icon className="w-6 h-6 mx-auto mb-2" />
                    <span className="text-xs font-semibold block">{category.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex justify-center mb-10">
            <button
              onClick={() => fetchNews(selectedCategory, searchQuery)}
              disabled={loading}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all backdrop-blur-sm ${
                darkMode
                  ? 'bg-gray-900/60 hover:bg-gray-800/60 text-white border border-emerald-900/30'
                  : 'bg-white/80 hover:bg-emerald-50/80 text-gray-900 shadow-md border border-gray-200'
              } disabled:opacity-50`}
            >
              <RefreshCw className={`w-5 h-5 ${loading ? 'animate-spin' : ''} ${darkMode ? 'text-emerald-400' : 'text-emerald-600'}`} />
              Refresh News
            </button>
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-24">
              <div className="w-16 h-16 border-4 border-emerald-900/20 border-t-emerald-600 rounded-full animate-spin mb-6"></div>
              <p className={`text-lg font-semibold ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('loading')}
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {articles.map((article, index) => (
                <ArticleCard key={index} article={article} />
              ))}
            </div>
          )}

          {!loading && articles.length === 0 && (
            <div className="text-center py-24">
              <Globe className={`w-20 h-20 mx-auto mb-6 ${darkMode ? 'text-gray-800' : 'text-gray-300'}`} />
              <p className={`text-xl font-semibold mb-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                {t('noResults')}
              </p>
              <p className={`text-sm ${darkMode ? 'text-gray-600' : 'text-gray-500'}`}>
                {t('tryAgain')}
              </p>
            </div>
          )}
        </div>

        <footer className={`mt-24 py-8 border-t backdrop-blur-sm ${
          darkMode ? 'bg-gray-900/60 border-emerald-900/20' : 'bg-white/70 border-gray-200'
        }`}>
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className={`text-sm ${darkMode ? 'text-gray-500' : 'text-gray-600'}`}>
              © 2024 {t('appTitle')}. Powered by NewsAPI. All rights reserved.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}

export default App;