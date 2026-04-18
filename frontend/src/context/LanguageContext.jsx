import { createContext, useContext, useState } from 'react';
import mr from '../locales/mr';
import en from '../locales/en';

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(localStorage.getItem('lang') || 'mr');
  const t = lang === 'mr' ? mr : en;

  const toggleLang = () => {
    const newLang = lang === 'mr' ? 'en' : 'mr';
    setLang(newLang);
    localStorage.setItem('lang', newLang);
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLang = () => useContext(LanguageContext);
