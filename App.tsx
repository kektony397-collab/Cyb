
import React, { useState } from 'react';
import Header from './components/Header';
import Services from './components/Services';
import RateList from './components/RateList';
import PaymentNotice from './components/PaymentNotice';
import Footer from './components/Footer';
import { Language } from './types';
import { translations } from './constants/translations';

const App: React.FC = () => {
  const [language, setLanguage] = useState<Language>(Language.Gujarati);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
  };

  const T = translations[language];
  const langFontClass = language === Language.Hindi ? 'font-hindi' : language === Language.Gujarati ? 'font-gujarati' : '';

  return (
    <div className={`min-h-screen bg-gray-50 text-gray-800 ${langFontClass}`}>
      <div className="from-blue-600 to-indigo-800 bg-gradient-to-br">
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
    </div>
  );
};

export default App;
