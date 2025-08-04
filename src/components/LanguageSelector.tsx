'use client';

import { useTranslation } from 'react-i18next';

export default function LanguageSelector() {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ar' : 'en';
    i18n.changeLanguage(newLang);
    document.dir = newLang === 'ar' ? 'rtl' : 'ltr';
  };

  return (
    <button
      onClick={toggleLanguage}
      className="bg-white/20 text-white px-4 py-2 rounded-lg hover:bg-white/30 transition-colors"
    >
      {i18n.language === 'en' ? 'العربية' : 'English'}
    </button>
  );
} 