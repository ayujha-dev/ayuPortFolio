'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { gsap } from '@/lib/gsap';

export type SiteTheme = 'normal' | 'gold';

interface ThemeContextValue {
  theme: SiteTheme;
  isGold: boolean;
  setTheme: (next: SiteTheme) => void;
  toggleTheme: () => void;
  lastToggleOrigin: { x: number; y: number; seq: number };
  markToggleOrigin: (x: number, y: number) => void;
}

const STORAGE_KEY = 'ayujha-theme';

const NORMAL_VARS: Record<string, string> = {
  '--color-bg': '#D6E7FF',
  '--color-bg-elevated': '#EBF3FF',
  '--color-bg-band': '#BED8FF',
  '--color-ink': '#0B1221',
  '--color-ink-muted': '#263B5E',
  '--color-accent': '#1D4ED8',
  '--color-accent-link': '#183E9E',
  '--color-border-strong': '#0B1221',
  '--color-error': '#991B1B',
};

const GOLD_VARS: Record<string, string> = {
  '--color-bg': '#0B0B0D',
  '--color-bg-elevated': '#141418',
  '--color-bg-band': '#1B1A1F',
  '--color-ink': '#FFF7E6',
  '--color-ink-muted': '#D9BA73',
  '--color-accent': '#FFAE00',
  '--color-accent-link': '#FFD15C',
  '--color-border-strong': '#FFAE00',
  '--color-error': '#FCA5A5',
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setThemeState] = useState<SiteTheme>('normal');
  const [lastToggleOrigin, setLastToggleOrigin] = useState({ x: 0, y: 0, seq: 0 });

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      const initial: SiteTheme = saved === 'gold' ? 'gold' : 'normal';
      setThemeState(initial);
      document.documentElement.dataset.theme = initial;
    } catch {
      document.documentElement.dataset.theme = 'normal';
    }
  }, []);

  const applyRootTheme = useCallback((next: SiteTheme, animate: boolean) => {
    const root = document.documentElement;
    root.dataset.theme = next;
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignore storage failures in private browsing contexts
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targetVars = next === 'gold' ? GOLD_VARS : NORMAL_VARS;

    if (!animate || reduced) {
      gsap.killTweensOf(root);
      Object.entries(targetVars).forEach(([k, v]) => root.style.setProperty(k, v));
      return;
    }

    gsap.to(root, {
      ...targetVars,
      duration: 0.75,
      ease: 'power3.inOut',
      overwrite: true,
    });
  }, []);

  const setTheme = useCallback(
    (next: SiteTheme) => {
      setThemeState(next);
      applyRootTheme(next, true);
    },
    [applyRootTheme],
  );

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => {
      const next: SiteTheme = prev === 'normal' ? 'gold' : 'normal';
      applyRootTheme(next, true);
      return next;
    });
  }, [applyRootTheme]);

  const markToggleOrigin = useCallback((x: number, y: number) => {
    setLastToggleOrigin((prev) => ({ x, y, seq: prev.seq + 1 }));
  }, []);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        isGold: theme === 'gold',
        setTheme,
        toggleTheme,
        lastToggleOrigin,
        markToggleOrigin,
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
