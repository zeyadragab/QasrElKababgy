import { useContext, useMemo } from 'react';
import LanguageContext from '../context/LanguageContext';
import { ar } from '../translations/ar';
import { en } from '../translations/en';

export const useTranslation = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error('useTranslation must be used within a LanguageProvider');
  }

  const { language, setLanguage, toggleLanguage, isRTL } = context;

  // Get translations based on current language
  const translations = useMemo(() => {
    return language === 'ar' ? ar : en;
  }, [language]);

  // Translation function - supports nested keys like 'nav.home'
  const t = (key) => {
    const keys = key.split('.');
    let value = translations;

    for (const k of keys) {
      value = value?.[k];
      if (value === undefined) {
        console.warn(`Translation key "${key}" not found for language "${language}"`);
        return key;
      }
    }

    return value;
  };

  return {
    t,
    language,
    setLanguage,
    toggleLanguage,
    isRTL,
  };
};
