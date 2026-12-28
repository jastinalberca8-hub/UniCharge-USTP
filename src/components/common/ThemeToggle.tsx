import React from 'react';
import { Moon, Sun } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle: React.FC = () => {
  const { themeMode, toggleTheme } = useTheme();
  const nextTheme = themeMode === 'light' ? 'dark' : 'light';
  const Icon = themeMode === 'light' ? Moon : Sun;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${nextTheme} mode`}
      title={`Switch to ${nextTheme} mode`}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[#64748B] transition-colors hover:bg-[#EDF2F5] hover:text-[#1E293B]"
    >
      <Icon className="h-5 w-5" aria-hidden="true" />
    </button>
  );
};
