import React, { useState } from 'react';
import Header from './components/Header';
import Services from './components/Services';
import RateList from './components/RateList';
import PaymentNotice from './components/PaymentNotice';
import Footer from './components/Footer';
import ThemeSwitcher from './components/ThemeSwitcher';
import { Language, ThemeName } from './types';
import { translations } from './constants/translations';
import { themes } from './constants/themes';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.Gujarati);
  const [themeName, setThemeName] = useState<ThemeName>('ocean');

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const T = translations[language];
  const currentTheme = themes[themeName];
  const langFontClass = language === Language.Hindi ? 'font-hindi' : language === Language.Gujarati ? 'font-gujarati' : '';

  return (
    <div style={currentTheme.colors as React.CSSProperties} className={`min-h-screen ${langFontClass} transition-colors duration-500`}>
      <div className="bg-gradient-to-b from-[var(--background-start)] to-[var(--background-end)] text-[var(--text-primary)]">
        <div className="from-[var(--header-start)] to-[var(--header-end)] bg-gradient-to-br">
          <div className="container mx-auto px-4 pt-6 pb-20">
            <Header
              currentLanguage={language}
              onLanguageChange={handleLanguageChange}
              T={T}
            />
          </div>
        </div>
        
        <main className="container mx-auto px-4 -mt-16">
          <Services T={T} />
          <RateList T={T} />
          <PaymentNotice T={T} />
        </main>
        
        <Footer T={T} />

        <ThemeSwitcher currentTheme={themeName} setTheme={setThemeName} />
      </div>
    </div>
  );
};

export default App;