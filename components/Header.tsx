import React from 'react';
import { motion } from 'framer-motion';
import { Language, TranslationSet } from '../types';

interface HeaderProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  T: TranslationSet;
}

const LanguageButton: React.FC<{
  lang: Language;
  label: string;
  currentLanguage: Language;
  onClick: (lang: Language) => void;
  langFontClass: string;
}> = ({ lang, label, currentLanguage, onClick, langFontClass }) => {
  const isActive = currentLanguage === lang;
  return (
    <button
      onClick={() => onClick(lang)}
      className={`px-3 py-1 text-sm rounded-full transition-colors duration-300 ${langFontClass} ${
        isActive
          ? 'bg-[var(--text-header)] text-[var(--icon-color)] font-semibold shadow'
          : 'bg-white/20 text-[var(--text-header)] hover:bg-white/40'
      }`}
    >
      {label}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ currentLanguage, onLanguageChange, T }) => {
  return (
    <motion.header 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="text-[var(--text-header)]"
    >
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.2)'}}>{T.title}</h1>
        <div className="flex space-x-2 bg-black/10 p-1 rounded-full">
          <LanguageButton
            lang={Language.English}
            label="English"
            currentLanguage={currentLanguage}
            onClick={onLanguageChange}
            langFontClass=""
          />
          <LanguageButton
            lang={Language.Hindi}
            label="हिन्दी"
            currentLanguage={currentLanguage}
            onClick={onLanguageChange}
            langFontClass="font-hindi"
          />
          <LanguageButton
            lang={Language.Gujarati}
            label="ગુજરાતી"
            currentLanguage={currentLanguage}
            onClick={onLanguageChange}
            langFontClass="font-gujarati"
          />
        </div>
      </div>
      <div className="flex justify-center mt-2">
         <div className="w-24 h-1 bg-[var(--accent)] rounded-full"></div>
      </div>
    </motion.header>
  );
};

export default Header;