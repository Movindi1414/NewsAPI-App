const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Main news endpoint - handles both category and search
app.get('/api/news', async (req, res) => {
  try {
    const { category, query } = req.query;
    
    let url;
    
    // If there's a search query, use the everything endpoint
    if (query && query.trim() !== '') {
      url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&apiKey=${process.env.NEWS_API_KEY}&language=en&sortBy=publishedAt&pageSize=30`;
    } 
    // Otherwise, use top-headlines with category
    else {
      url = `https://newsapi.org/v2/top-headlines?apiKey=${process.env.NEWS_API_KEY}&language=en&pageSize=30`;
      
      // Add category if specified
      if (category && category !== 'general') {
        url += `&category=${category}`;
      }
      
      // For general category, we can add country for better results
      if (!category || category === 'general') {
        url += `&country=us`;
      }
    }
    
    console.log('Fetching from:', url.replace(process.env.NEWS_API_KEY, 'API_KEY_HIDDEN'));
    
    const response = await axios.get(url);
    
    console.log(`✅ Fetched ${response.data.articles?.length || 0} articles`);
    
    res.json(response.data);
  } catch (error) {
    console.error('❌ Error fetching news:', error.response?.data || error.message);
    res.status(500).json({ 
      error: error.response?.data?.message || error.message,
      articles: []
    });
  }
});

// Top headlines by country (backup endpoint)
app.get('/api/top-headlines', async (req, res) => {
  try {
    const { country, category } = req.query;
    
    let url = `https://newsapi.org/v2/top-headlines?apiKey=${process.env.NEWS_API_KEY}&pageSize=30`;
    
    if (country) url += `&country=${country}`;
    if (category) url += `&category=${category}`;
    
    const response = await axios.get(url);
    res.json(response.data);
  } catch (error) {
    console.error('Error fetching headlines:', error.response?.data || error.message);
    res.status(500).json({ 
      error: error.response?.data?.message || error.message,
      articles: []
    });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'Server is running!' });
});

// Test endpoint to verify API key
app.get('/api/test', async (req, res) => {
  try {
    const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${process.env.NEWS_API_KEY}&pageSize=5`;
    const response = await axios.get(url);
    res.json({ 
      success: true, 
      articlesCount: response.data.articles?.length || 0,
      message: 'API key is working!'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false,
      error: error.response?.data?.message || error.message 
    });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
  console.log(`📰 NewsAPI Status: ${process.env.NEWS_API_KEY ? 'API Key Found' : '❌ API Key Missing!'}`);
  console.log(`🧪 Test API: http://localhost:${PORT}/api/test`);
  console.log(`📡 Main Endpoint: http://localhost:${PORT}/api/news?category=technology`);
});
