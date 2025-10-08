import React from 'react';
import { SunIcon, MoonIcon } from './icons';

interface HeaderProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ theme, toggleTheme }) => {
  return (
    <header className="bg-white/80 dark:bg-[#0A192F]/80 backdrop-blur-lg p-4 sticky top-0 z-50 border-b border-slate-200 dark:border-blue-800/50 animate-fade-in-up">
      <div className="container mx-auto flex justify-between items-center">
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-sky-500 rounded-xl flex items-center justify-center text-white dark:text-[#0A192F] text-2xl font-bold font-serif shadow-lg shadow-sky-500/20">
                ک
            </div>
            <div>
                <h1 className="text-2xl font-bold text-slate-800 dark:text-gray-100">کۆمپانیای کۆشش</h1>
                <p className="text-sm text-slate-500 dark:text-gray-400">بۆ بەڵێندەرایەتی گشتی</p>
            </div>
        </div>
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full text-slate-500 dark:text-gray-400 hover:bg-slate-200 dark:hover:bg-blue-900/50 transition-colors"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? <MoonIcon className="w-6 h-6" /> : <SunIcon className="w-6 h-6" />}
        </button>
      </div>
    </header>
  );
};

export default Header;