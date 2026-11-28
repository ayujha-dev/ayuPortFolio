'use client';

import React, { createContext, useCallback, useContext, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { ensureGsapRegistered, gsap, ScrollTrigger } from '@/lib/gsap';

export interface ScrollToOptions {
  offset?: number;
  duration?: number;
  immediate?: boolean;
  focusSelector?: string;
}

interface LenisContextValue {
  scrollTo: (target: string | number | HTMLElement, opts?: ScrollToOptions) => void;
  resetScrollTop: () => void;
  mountScopedLenis: (wrapper: HTMLElement, content: HTMLElement) => () => void;
}

const LenisContext = createContext<LenisContextValue | null>(null);

export const LenisProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    ensureGsapRegistered();

    let disposed = false;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const mq = window.matchMedia('(min-width: 769px)');
    let currentLenis: Lenis | null = null;

    const onTick = (time: number) => {
      currentLenis?.raf(time * 1000);
    };

    const mountMain = () => {
      if (currentLenis || reduced || !mq.matches) {
        ScrollTrigger.refresh();
        return;
      }
      const lenis = new Lenis({
        lerp: 0.15,
        orientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 2,
      });
      currentLenis = lenis;
      lenisRef.current = lenis;
      lenis.on('scroll', ScrollTrigger.update);
    };

    const destroyMain = () => {
      if (!currentLenis) return;
      currentLenis.destroy();
      currentLenis = null;
      lenisRef.current = null;
    };

    const gsapCtx = gsap.context(() => {
      mountMain();
      gsap.ticker.add(onTick);
      gsap.ticker.lagSmoothing(0);
    });

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        if (!disposed) ScrollTrigger.refresh();
      });
    }

    const onBpChange = () => {
      if (mq.matches) {
        mountMain();
      } else {
        destroyMain();
        ScrollTrigger.refresh();
      }
    };
    mq.addEventListener('change', onBpChange);

    return () => {
      disposed = true;
      mq.removeEventListener('change', onBpChange);
      gsap.ticker.remove(onTick);
      gsapCtx.revert();
      destroyMain();
    };
  }, []);

  const focusTarget = (selector?: string) => {
    if (!selector) return;
    window.setTimeout(() => {
      const el = document.querySelector<HTMLElement>(selector);
      el?.focus({ preventScroll: true });
    }, 320);
  };

  const scrollTo = useCallback((target: string | number | HTMLElement, opts: ScrollToOptions = {}) => {
    const header = document.querySelector<HTMLElement>('.site-header');
    const headerOffset = opts.offset ?? -(header ? header.offsetHeight : 76);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const lenis = lenisRef.current;

    let resolved: HTMLElement | number | null = null;
    if (typeof target === 'number') {
      resolved = target;
    } else if (typeof target === 'string') {
      resolved = document.querySelector<HTMLElement>(target);
    } else {
      resolved = target;
    }

    if (resolved === null) return;

    if (reduced || !lenis || opts.immediate) {
      if (typeof resolved === 'number') {
        window.scrollTo(0, resolved);
      } else {
        const y = resolved.getBoundingClientRect().top + window.scrollY + headerOffset;
        window.scrollTo(0, Math.max(0, y));
      }
      focusTarget(opts.focusSelector);
      return;
    }

    lenis.scrollTo(resolved, {
      offset: headerOffset,
      duration: opts.duration ?? 1.0,
      onComplete: () => focusTarget(opts.focusSelector),
    });
  }, []);

  const resetScrollTop = useCallback(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  const mountScopedLenis = useCallback((wrapper: HTMLElement, content: HTMLElement) => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isDesktop = window.matchMedia('(min-width: 769px)').matches;
    if (reduced || !isDesktop) return () => {};

    const scoped = new Lenis({
      wrapper,
      content,
      lerp: 0.15,
      orientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    const onTick = (time: number) => scoped.raf(time * 1000);
    gsap.ticker.add(onTick);
    return () => {
      gsap.ticker.remove(onTick);
      scoped.destroy();
    };
  }, []);

  return (
    <LenisContext.Provider value={{ scrollTo, resetScrollTop, mountScopedLenis }}>
      {children}
    </LenisContext.Provider>
  );
};

export function useLenis(): LenisContextValue {
  const ctx = useContext(LenisContext);
  if (!ctx) throw new Error('useLenis must be used inside LenisProvider');
  return ctx;
}
