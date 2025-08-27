import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeName, ThemeSet } from '../types';
import { themes } from '../constants/themes';

interface ThemeSwitcherProps {
  currentTheme: ThemeName;
  setTheme: (themeName: ThemeName) => void;
}

const ThemeSwitcher: React.FC<ThemeSwitcherProps> = ({ currentTheme, setTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-5 right-5 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            transition={{ duration: 0.2 }}
            className="flex flex-col items-center gap-2 mb-2 p-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm rounded-lg shadow-lg"
          >
            {Object.keys(themes).map((themeKey) => {
              const theme = themes[themeKey as ThemeName];
              const isActive = currentTheme === themeKey;
              return (
                <button
                  key={themeKey}
                  onClick={() => {
                    setTheme(themeKey as ThemeName);
                    setIsOpen(false);
                  }}
                  title={theme.name}
                  className={`w-8 h-8 rounded-full transition-transform transform hover:scale-110 ${isActive ? 'ring-2 ring-offset-2 ring-[var(--accent)]' : ''}`}
                  style={{
                    background: `linear-gradient(135deg, ${theme.colors['--header-start']}, ${theme.colors['--header-end']})`,
                  }}
                />
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full flex items-center justify-center text-white shadow-xl"
        style={{
          background: `linear-gradient(135deg, var(--header-start), var(--header-end))`,
        }}
        aria-label="Change theme"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
        </svg>
      </motion.button>
    </div>
  );
};

export default ThemeSwitcher;
