'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';

export default function ThemeToggle() {
  const [dark, setDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setDark(document.documentElement.classList.contains('dark'));
  }, []);

  const toggleTheme = () => {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle('dark', next);
    localStorage.setItem('teras-theme', next ? 'dark' : 'light');
  };

  if (!mounted) {
    return (
      <div className="w-9 h-9 rounded-lg border border-line bg-surface" />
    );
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={dark ? 'Aktifkan Mode Terang' : 'Aktifkan Mode Gelap'}
      title={dark ? 'Mode Terang' : 'Mode Gelap'}
      className="w-9 h-9 rounded-lg border border-line bg-surface hover:bg-cream-100 text-ink-soft hover:text-ink flex items-center justify-center transition-all duration-200 cursor-pointer"
    >
      {dark ? (
        <Sun className="w-4 h-4 text-gold-400 transition-transform duration-300 rotate-0" />
      ) : (
        <Moon className="w-4 h-4 text-ink-soft transition-transform duration-300" />
      )}
    </button>
  );
}