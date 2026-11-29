'use client';

import React from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { LenisProvider } from '@/context/LenisContext';
import { TransitionProvider } from '@/context/TransitionContext';
import { UnifiedParticleField } from '@/components/canvas/UnifiedParticleField';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { ScrollRuler } from './ScrollRuler';
import { TransitionOverlay } from './TransitionOverlay';

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <ThemeProvider>
      <LenisProvider>
        <TransitionProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>

          {/* Single persistent fixed full-viewport WebGL canvas behind all UI layers */}
          <UnifiedParticleField />

          <SiteHeader />

          <main id="main-content" style={{ position: 'relative', zIndex: 1 }}>
            {children}
            <SiteFooter />
          </main>

          <ScrollRuler />
          <TransitionOverlay />
        </TransitionProvider>
      </LenisProvider>
    </ThemeProvider>
  );
};
