import React from 'react';
import { Sun, Moon, Palette } from 'lucide-react';

interface ThemeSelectorProps {
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  accentColor: 'blue' | 'green' | 'purple';
  setAccentColor: (color: 'blue' | 'green' | 'purple') => void;
}

export default function ThemeSelector({
  darkMode,
  setDarkMode,
  accentColor,
  setAccentColor
}: ThemeSelectorProps) {
  return (
    <div className="flex items-center gap-2 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md p-1.5 rounded-full border border-gray-200 dark:border-slate-800 shadow-sm" id="theme-selector">
      <button
        onClick={() => setDarkMode(!darkMode)}
        className="p-1.5 rounded-full hover:bg-gray-100 dark:hover:bg-slate-800 transition-colors text-gray-600 dark:text-gray-300"
        title="Toggle Light/Dark Mode"
      >
        {darkMode ? <Sun className="w-4.5 h-4.5" /> : <Moon className="w-4.5 h-4.5" />}
      </button>

      <div className="h-4 w-[1px] bg-gray-200 dark:bg-slate-800 mx-1"></div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => setAccentColor('blue')}
          className={`w-4 h-4 rounded-full bg-blue-500 border-2 transition-transform ${
            accentColor === 'blue' ? 'border-white dark:border-slate-950 scale-120 shadow-md' : 'border-transparent hover:scale-110'
          }`}
          title="Blue Theme"
        />
        <button
          onClick={() => setAccentColor('green')}
          className={`w-4 h-4 rounded-full bg-emerald-500 border-2 transition-transform ${
            accentColor === 'green' ? 'border-white dark:border-slate-950 scale-120 shadow-md' : 'border-transparent hover:scale-110'
          }`}
          title="Green Theme"
        />
        <button
          onClick={() => setAccentColor('purple')}
          className={`w-4 h-4 rounded-full bg-purple-500 border-2 transition-transform ${
            accentColor === 'purple' ? 'border-white dark:border-slate-950 scale-120 shadow-md' : 'border-transparent hover:scale-110'
          }`}
          title="Purple Theme"
        />
      </div>
    </div>
  );
}
