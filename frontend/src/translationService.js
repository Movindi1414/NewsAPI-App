// src/translationService.js
// Improved translation service with multiple fallback options

// Language code mapping
export const languageCodes = {
  en: 'en',
  si: 'si',  // Sinhala
  ta: 'ta',  // Tamil
  ja: 'ja'   // Japanese
};

// Google Translate API (unofficial, free)
const translateWithGoogle = async (text, targetLang, sourceLang = 'en') => {
  try {
    const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=${sourceLang}&tl=${targetLang}&dt=t&q=${encodeURIComponent(text)}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data && data[0]) {
      // Combine all translated segments
      const translated = data[0].map(item => item[0]).join('');
      return translated;
    }
    
    return text;
  } catch (error) {
    console.error('Google Translate error:', error);
    throw error;
  }
};

// MyMemory Translation API (backup)
const translateWithMyMemory = async (text, targetLang, sourceLang = 'en') => {
  try {
    const langPair = `${sourceLang}|${targetLang}`;
    const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${langPair}`;
    
    const response = await fetch(url);
    const data = await response.json();
    
    if (data.responseStatus === 200 && data.responseData) {
      return data.responseData.translatedText;
    }
    
    return text;
  } catch (error) {
    console.error('MyMemory translation error:', error);
    return text;
  }
};

// LibreTranslate API (third option)
const translateWithLibre = async (text, targetLang, sourceLang = 'en') => {
  try {
    const response = await fetch('https://libretranslate.com/translate', {
      method: 'POST',
      body: JSON.stringify({
        q: text,
        source: sourceLang,
        target: targetLang,
        format: 'text'
      }),
      headers: { 'Content-Type': 'application/json' }
    });

    if (response.ok) {
      const data = await response.json();
      return data.translatedText;
    }
    
    throw new Error('LibreTranslate failed');
  } catch (error) {
    console.error('LibreTranslate error:', error);
    throw error;
  }
};

// Main translate function with multiple fallbacks
export const translateText = async (text, targetLang, sourceLang = 'en') => {
  if (!text || targetLang === sourceLang || text.trim() === '') {
    return text;
  }

  // Limit text length to avoid API issues
  const maxLength = 500;
  let textToTranslate = text;
  let wasTruncated = false;
  
  if (text.length > maxLength) {
    textToTranslate = text.substring(0, maxLength);
    wasTruncated = true;
  }

  try {
    // Try Google Translate first (most reliable)
    const translated = await translateWithGoogle(textToTranslate, targetLang, sourceLang);
    return wasTruncated ? translated + '...' : translated;
  } catch (error1) {
    console.log('Google Translate failed, trying MyMemory...');
    
    try {
      // Try MyMemory as backup
      const translated = await translateWithMyMemory(textToTranslate, targetLang, sourceLang);
      return wasTruncated ? translated + '...' : translated;
    } catch (error2) {
      console.log('MyMemory failed, trying LibreTranslate...');
      
      try {
        // Try LibreTranslate as last resort
        const translated = await translateWithLibre(textToTranslate, targetLang, sourceLang);
        return wasTruncated ? translated + '...' : translated;
      } catch (error3) {
        console.error('All translation services failed');
        return text; // Return original text if all fail
      }
    }
  }
};

// Translate article object
export const translateArticle = async (article, targetLang) => {
  if (targetLang === 'en') {
    return article;
  }

  try {
    console.log(`Translating article: ${article.title.substring(0, 50)}...`);
    
    // Translate title, description, and content
    const translatedTitle = await translateText(article.title, targetLang);
    
    // Add small delay between translations to avoid rate limiting
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const translatedDescription = article.description 
      ? await translateText(article.description, targetLang)
      : '';
    
    await new Promise(resolve => setTimeout(resolve, 200));
    
    const translatedContent = article.content 
      ? await translateText(article.content, targetLang)
      : translatedDescription;

    return {
      ...article,
      title: translatedTitle,
      description: translatedDescription,
      content: translatedContent,
      originalTitle: article.title,
      originalDescription: article.description,
      originalContent: article.content,
      translated: true,
      translatedTo: targetLang
    };
  } catch (error) {
    console.error('Error translating article:', error);
    return {
      ...article,
      translated: false,
      translationError: true
    };
  }
};

// Batch translate multiple articles with progress
export const translateArticles = async (articles, targetLang, onProgress) => {
  if (targetLang === 'en') {
    return articles;
  }

  console.log(`Starting translation of ${articles.length} articles to ${targetLang}`);
  
  const translatedArticles = [];
  const total = articles.length;
  let successCount = 0;
  let failCount = 0;

  for (let i = 0; i < articles.length; i++) {
    try {
      const translated = await translateArticle(articles[i], targetLang);
      translatedArticles.push(translated);
      
      if (translated.translated) {
        successCount++;
      } else {
        failCount++;
      }
      
      if (onProgress) {
        onProgress(i + 1, total);
      }
      
      // Delay between articles to avoid rate limiting
      await new Promise(resolve => setTimeout(resolve, 300));
      
    } catch (error) {
      console.error(`Failed to translate article ${i + 1}:`, error);
      translatedArticles.push({
        ...articles[i],
        translated: false,
        translationError: true
      });
      failCount++;
    }
  }

  console.log(`Translation complete: ${successCount} success, ${failCount} failed`);
  return translatedArticles;
};