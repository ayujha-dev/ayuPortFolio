'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export interface CircadianTokens {
  surface: string;
  surfaceStrong: string;
  border: string;
  ink: string;
  inkMuted: string;
  accent: string;
  accentInk: string;
  isDark: boolean;
}

interface CircadianContextValue {
  hour: number;
  liveMode: boolean;
  phaseLabel: string;
  isDark: boolean;
  cyclingActive: boolean;
  setManualHour: (hour: number) => void;
  resetToLive: () => void;
  setCyclingActive: (active: boolean) => void;
}

const PHASE_LABELS: Array<{ maxHour: number; label: string }> = [
  { maxHour: 4.5, label: 'Moonlit Night' },
  { maxHour: 5.8, label: 'Pre-Dawn' },
  { maxHour: 7.4, label: 'Rose Dawn' },
  { maxHour: 11.2, label: 'Breezy Morning' },
  { maxHour: 15.2, label: 'Sunlit Midday' },
  { maxHour: 17.5, label: 'Warm Afternoon' },
  { maxHour: 19.0, label: 'Golden Hour' },
  { maxHour: 20.5, label: 'Blue Hour' },
  { maxHour: 24.1, label: 'Starlit Night' },
];

export function getCurrentIRLHour(): number {
  const now = new Date();
  return now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;
}

export function getPhaseLabelForHour(hour: number): string {
  const h = ((hour % 24) + 24) % 24;
  for (const item of PHASE_LABELS) {
    if (h < item.maxHour) return item.label;
  }
  return 'Starlit Night';
}

export function formatHour24(hour: number): string {
  const wrapped = ((hour % 24) + 24) % 24;
  const hrs = Math.floor(wrapped);
  const mins = Math.floor((wrapped - hrs) * 60);
  return `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}`;
}

export function computeAdaptiveUiTokens(hour: number): CircadianTokens {
  const h = ((hour % 24) + 24) % 24;
  if (h >= 6.2 && h < 17.8) {
    return {
      surface: 'rgba(246, 250, 255, 0.78)',
      surfaceStrong: 'rgba(255, 255, 255, 0.90)',
      border: 'rgba(11, 24, 44, 0.24)',
      ink: '#0B1221',
      inkMuted: '#283D5E',
      accent: '#183E9E',
      accentInk: '#FFFFFF',
      isDark: false,
    };
  }
  if ((h >= 17.8 && h < 19.8) || (h >= 4.8 && h < 6.2)) {
    return {
      surface: 'rgba(22, 20, 34, 0.78)',
      surfaceStrong: 'rgba(18, 17, 29, 0.90)',
      border: 'rgba(255, 214, 158, 0.28)',
      ink: '#FFF7EA',
      inkMuted: '#E6C89C',
      accent: '#FFAE00',
      accentInk: '#0B0B0D',
      isDark: true,
    };
  }
  return {
    surface: 'rgba(10, 18, 34, 0.80)',
    surfaceStrong: 'rgba(8, 15, 29, 0.92)',
    border: 'rgba(185, 214, 255, 0.24)',
    ink: '#F2F7FF',
    inkMuted: '#B4CBE8',
    accent: '#60A5FA',
    accentInk: '#08101E',
    isDark: true,
  };
}

function applyAdaptiveUiTokens(tokens: CircadianTokens) {
  const root = document.documentElement;
  root.dataset.circadian = tokens.isDark ? 'dark' : 'light';
  const s = root.style;
  s.setProperty('--ui-surface', tokens.surface);
  s.setProperty('--ui-surface-strong', tokens.surfaceStrong);
  s.setProperty('--ui-border', tokens.border);
  s.setProperty('--ui-ink', tokens.ink);
  s.setProperty('--ui-ink-muted', tokens.inkMuted);
  s.setProperty('--ui-accent', tokens.accent);
  s.setProperty('--ui-accent-ink', tokens.accentInk);

  // Bridge legacy editorial variables cleanly to adaptive circadian tokens
  s.setProperty('--color-bg', 'transparent');
  s.setProperty('--color-bg-elevated', tokens.surfaceStrong);
  s.setProperty('--color-bg-band', tokens.surface);
  s.setProperty('--color-ink', tokens.ink);
  s.setProperty('--color-ink-muted', tokens.inkMuted);
  s.setProperty('--color-accent', tokens.accent);
  s.setProperty('--color-accent-link', tokens.accent);
  s.setProperty('--color-border-strong', tokens.border);
  s.setProperty('--color-cta-bg', tokens.accent);
  s.setProperty('--color-cta-ink', tokens.accentInk);
  s.setProperty('--color-cta-hover-bg', tokens.ink);
  s.setProperty('--color-cta-hover-ink', tokens.isDark ? '#0B0B0D' : '#FFFFFF');
  s.setProperty('--color-error', tokens.isDark ? '#FCA5A5' : '#991B1B');
}

const CircadianContext = createContext<CircadianContextValue | null>(null);

export const CircadianProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [hour, setHour] = useState<number>(12.75);
  const [liveMode, setLiveMode] = useState<boolean>(true);
  const [cyclingActive, setCyclingActive] = useState<boolean>(false);
  const liveRef = useRef<boolean>(true);

  useEffect(() => {
    liveRef.current = liveMode;
  }, [liveMode]);

  useEffect(() => {
    const syncNow = () => {
      const h = getCurrentIRLHour();
      setHour(h);
      applyAdaptiveUiTokens(computeAdaptiveUiTokens(h));
    };

    syncNow();
    const id = window.setInterval(() => {
      if (liveRef.current) syncNow();
    }, 1000);

    return () => window.clearInterval(id);
  }, []);

  const setManualHour = useCallback((nextHour: number) => {
    const wrapped = ((nextHour % 24) + 24) % 24;
    setLiveMode(false);
    setHour(wrapped);
    applyAdaptiveUiTokens(computeAdaptiveUiTokens(wrapped));
  }, []);

  const resetToLive = useCallback(() => {
    const h = getCurrentIRLHour();
    setLiveMode(true);
    setHour(h);
    applyAdaptiveUiTokens(computeAdaptiveUiTokens(h));
  }, []);

  const tokens = computeAdaptiveUiTokens(hour);
  const phaseLabel = getPhaseLabelForHour(hour);

  return (
    <CircadianContext.Provider
      value={{
        hour,
        liveMode,
        phaseLabel,
        isDark: tokens.isDark,
        cyclingActive,
        setManualHour,
        resetToLive,
        setCyclingActive,
      }}
    >
      {children}
    </CircadianContext.Provider>
  );
};

export function useCircadian(): CircadianContextValue {
  const ctx = useContext(CircadianContext);
  if (!ctx) throw new Error('useCircadian must be used inside CircadianProvider');
  return ctx;
}
