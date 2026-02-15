import { createContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [language, setLanguageState] = useState(() => {
    // Initialize from localStorage or default to Arabic
    const savedLanguage = localStorage.getItem('preferred-language');
    return savedLanguage || 'ar';
  });

  // Update HTML attributes and localStorage whenever language changes
  useEffect(() => {
    const direction = language === 'ar' ? 'rtl' : 'ltr';

    // Update HTML tag attributes
    document.documentElement.setAttribute('lang', language);
    document.documentElement.setAttribute('dir', direction);

    // Persist to localStorage
    localStorage.setItem('preferred-language', language);
  }, [language]);

  const setLanguage = (lang) => {
    if (lang === 'ar' || lang === 'en') {
      setLanguageState(lang);
    }
  };

  const toggleLanguage = () => {
    setLanguageState(prevLang => prevLang === 'ar' ? 'en' : 'ar');
  };

  const isRTL = () => language === 'ar';

  const value = {
    language,
    setLanguage,
    toggleLanguage,
    isRTL,
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export default LanguageContext;
