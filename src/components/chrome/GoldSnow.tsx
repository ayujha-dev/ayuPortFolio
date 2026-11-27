'use client';

import React, { useEffect, useRef } from 'react';
import { useTheme } from '@/context/ThemeContext';
import { fxRuntimeState } from '@/lib/fxBus';

interface SnowParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  size: number;
  phase: number;
  colorIdx: number;
}

const GOLD_SNOW_COLORS = ['#FFF7E6', '#FFD15C', '#FFAE00', '#D9BA73'];

export const GoldSnow: React.FC = () => {
  const { isGold } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const goldRef = useRef(isGold);
  const prevGoldRef = useRef(isGold);
  const explodeUntilRef = useRef(0);
  const particlesRef = useRef<SnowParticle[]>([]);
  const wakeLoopRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    goldRef.current = isGold;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prevGoldRef.current && !isGold && !reduced) {
      // 0.65s radial exit burst when leaving Gold mode
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w * 0.5;
      const cy = h * 0.5;
      for (const p of particlesRef.current) {
        const dx = p.x - cx;
        const dy = p.y - cy;
        const dist = Math.max(Math.hypot(dx, dy), 1);
        const speed = 280;
        p.vx = (dx / dist) * speed;
        p.vy = (dy / dist) * speed;
      }
      explodeUntilRef.current = performance.now() + 650;
    }
    prevGoldRef.current = isGold;
    if (isGold || performance.now() < explodeUntilRef.current) {
      wakeLoopRef.current?.();
    }
  }, [isGold]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      return;
    }

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let prevWidth = vw;
    let dpr = Math.min(window.devicePixelRatio || 1, vw < 769 ? 1.5 : 2);

    const initParticles = () => {
      const count = vw < 769 ? 900 : 2800;
      const list: SnowParticle[] = new Array(count);
      for (let i = 0; i < count; i++) {
        list[i] = {
          x: Math.random() * vw,
          y: Math.random() * vh,
          vx: 0,
          vy: 0,
          baseSpeed: 24 + Math.random() * 48, // pSpeed: [24, 72] px/s
          size: 0.4 + Math.random() * 0.8, // pSize: [0.4, 1.2] px
          phase: Math.random() * Math.PI * 2,
          colorIdx: i % GOLD_SNOW_COLORS.length,
        };
      }
      particlesRef.current = list;
    };

    const resize = (forceInit = false) => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, vw < 769 ? 1.5 : 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (forceInit || Math.abs(vw - prevWidth) > 2 || !particlesRef.current.length) {
        prevWidth = vw;
        initParticles();
      }
    };
    resize(true);
    const onResize = () => resize(false);
    window.addEventListener('resize', onResize);

    let last = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      rafId = 0;
      const dt = Math.min(0.05, (now - last) / 1000 || 0.016);
      last = now;

      const exploding = now < explodeUntilRef.current;
      const shouldRun = goldRef.current || exploding;

      if (!shouldRun) {
        ctx.clearRect(0, 0, vw, vh);
        return;
      }

      if (!document.hidden) {
        ctx.clearRect(0, 0, vw, vh);
        const list = particlesRef.current;
        const bList = fxRuntimeState.butterflies;
        const t = now * 0.001;
        const burstAlpha = exploding ? Math.max(0, (explodeUntilRef.current - now) / 650) : 1;

        for (let i = 0; i < list.length; i++) {
          const p = list[i];

          if (exploding) {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            p.vx *= 0.96;
            p.vy *= 0.96;
          } else {
            // Butterfly dispersion within 140px
            for (let b = 0; b < bList.length; b++) {
              const bx = bList[b].x;
              const by = bList[b].y;
              const dx = p.x - bx;
              const dy = p.y - by;
              const dist = Math.hypot(dx, dy);
              if (dist > 0.5 && dist < 140) {
                const force = ((140 - dist) / 140) * 2.8 * 85;
                p.vx += (dx / dist) * force * dt;
                p.vy += (dy / dist) * force * dt;
              }
            }

            p.vx *= 0.88;
            p.vy = p.vy * 0.88 + p.baseSpeed * 0.12;
            p.x += p.vx * dt + Math.sin(t + p.phase) * 8 * dt;
            p.y += (p.baseSpeed + p.vy) * dt;

            if (p.y > vh + 4) {
              p.y = -4;
              p.x = Math.random() * vw;
            }
            if (p.x < -4) p.x = vw + 4;
            if (p.x > vw + 4) p.x = -4;
          }

          const twinkle = (0.35 + 0.65 * Math.sin(t * 2.2 + p.phase)) * burstAlpha;
          if (twinkle <= 0.04) continue;
          ctx.globalAlpha = twinkle;
          ctx.fillStyle = GOLD_SNOW_COLORS[p.colorIdx];
          ctx.fillRect(p.x, p.y, p.size * 2, p.size * 2);
        }
        ctx.globalAlpha = 1;
      }

      rafId = requestAnimationFrame(tick);
    };

    const wake = () => {
      if (!rafId) {
        last = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };
    wakeLoopRef.current = wake;

    if (goldRef.current || performance.now() < explodeUntilRef.current) {
      wake();
    }

    return () => {
      wakeLoopRef.current = null;
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="gold-snow-canvas" aria-hidden="true" />;
};
