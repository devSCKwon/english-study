import React from 'react';
import { useTheme } from '../context/ThemeContext';
import { useGame } from '../context/GameContext';
import { Moon, Sun, BookOpen, Coins, ShoppingBag } from 'lucide-react';

export default function Header({ onHome, onOpenShop }) {
  const { theme, toggleTheme } = useTheme();
  const { profile, levelInfo } = useGame();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-800 bg-white/80 dark:bg-gray-900/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div onClick={onHome} className="flex items-center cursor-pointer">
            <div className="bg-primary-500 text-white p-2 rounded-xl mr-3">
              <BookOpen size={24} />
            </div>
            <h1 className="text-xl font-extrabold text-gray-900 dark:text-white tracking-tight">
              English Play
            </h1>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={onOpenShop}
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-50 hover:bg-amber-100 dark:bg-amber-900/30 dark:hover:bg-amber-900/50 border border-amber-200 dark:border-amber-800 transition text-xs sm:text-sm font-bold"
              title="카피바라 샵 & 꾸미기"
            >
              <span className="text-purple-700 dark:text-purple-300">Lv.{levelInfo.level}</span>
              <span className="text-gray-300 dark:text-gray-600">|</span>
              <span className="flex items-center gap-1 text-amber-600 dark:text-amber-400">
                <Coins size={15} /> {profile.coins}
              </span>
              <ShoppingBag size={14} className="text-teal-600 dark:text-teal-400 hidden sm:inline" />
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
