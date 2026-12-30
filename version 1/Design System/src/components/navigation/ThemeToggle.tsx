'use client';

import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { IconButton } from '../actions/IconButton';

type Theme = 'light' | 'dark';
const read = (): Theme => (document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');

/** Switches data-theme on <html> and remembers the choice. The pre-paint script in index.html applies it on load. */
export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() => (typeof document === 'undefined' ? 'dark' : read()));
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem('wt-theme', theme); } catch { /* private mode */ }
  }, [theme]);
  const next = theme === 'dark' ? 'light' : 'dark';
  return <IconButton label={`Switch to ${next} theme`} icon={theme === 'dark' ? <Sun aria-hidden /> : <Moon aria-hidden />} onClick={() => setTheme(next)} />;
}
