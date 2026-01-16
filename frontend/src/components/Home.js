// src/pages/Home.js
// Example of how to update your Home page to use translations

import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../LanguageContext';
import './Home.css';

const Home = () => {
  const { t } = useLanguage(); // Use this hook to get translations
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:5000/api/news?limit=12');
      const data = await response.json();
      
      if (data.success) {
        setNews(data.data);
      } else {
        setError(data.message);
      }
    } catch (err) {
      setError(t('error')); // Use translation
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>{t('loading')}</p> {/* Use translation */}
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p>{error}</p>
        <button onClick={fetchNews}>{t('tryAgain')}</button> {/* Use translation */}
      </div>
    );
  }

  return (
    <div className="home-page">
      <div className="container">
        <div className="news-grid">
          {news.map((article) => (
            <div key={article.id} className="news-card">
              <img 
                src={article.image} 
                alt={article.title}
                className="news-image"
              />
              <div className="news-content">
                <span className="news-category">{t(article.category.toLowerCase())}</span>
                <h3 className="news-title">{article.title}</h3>
                <p className="news-description">{article.description}</p>
                <div className="news-footer">
                  <span className="news-date">{article.date}</span>
                  <Link to={`/article/${article.id}`} className="read-more">
                    {t('readMore')} →  {/* Use translation */}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;