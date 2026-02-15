/**
 * Get localized field from data object
 * Handles dual-property pattern (name/nameEn, description/descriptionEn, etc.)
 *
 * @param {Object} item - The data object
 * @param {string} fieldName - The base field name (e.g., 'name', 'description')
 * @param {string} language - Current language ('ar' or 'en')
 * @returns {string} - The localized value
 */
export const getLocalizedField = (item, fieldName, language) => {
  if (!item) return '';

  // For English, try the English version first
  if (language === 'en') {
    const enField = `${fieldName}En`;
    if (item[enField]) {
      return item[enField];
    }
  }

  // Fallback to Arabic/default field
  return item[fieldName] || '';
};

/**
 * Get text direction for a language
 *
 * @param {string} language - Language code ('ar' or 'en')
 * @returns {string} - Direction ('rtl' or 'ltr')
 */
export const getDirection = (language) => {
  return language === 'ar' ? 'rtl' : 'ltr';
};

/**
 * Update HTML document attributes
 *
 * @param {string} language - Language code
 * @param {string} direction - Text direction
 */
export const updateHTMLAttributes = (language, direction) => {
  document.documentElement.setAttribute('lang', language);
  document.documentElement.setAttribute('dir', direction);
};

/**
 * Check if language is RTL
 *
 * @param {string} language - Language code
 * @returns {boolean} - True if RTL, false otherwise
 */
export const isRTLLanguage = (language) => {
  return language === 'ar';
};
