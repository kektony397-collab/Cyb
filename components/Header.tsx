
import React from 'react';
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
          ? 'bg-white text-blue-700 font-semibold shadow'
          : 'bg-white/20 text-white hover:bg-white/40'
      }`}
    >
      {label}
    </button>
  );
};

const Header: React.FC<HeaderProps> = ({ currentLanguage, onLanguageChange, T }) => {
  return (
    <header className="text-white">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-shadow" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.2)'}}>{T.title}</h1>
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
         <div className="w-24 h-1 bg-yellow-400 rounded-full"></div>
      </div>
    </header>
  );
};

export default Header;
