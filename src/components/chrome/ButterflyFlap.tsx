'use client';

import React, { useEffect, useRef } from 'react';
import { ensureGsapRegistered, gsap } from '@/lib/gsap';
import { useTheme } from '@/context/ThemeContext';
import { fxRuntimeState } from '@/lib/fxBus';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  size: number;
  hue: number;
}

export const ButterflyFlap: React.FC = () => {
  const { isGold } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const b1Ref = useRef<SVGGElement | null>(null);
  const b2Ref = useRef<SVGGElement | null>(null);
  const goldRef = useRef(isGold);

  useEffect(() => {
    goldRef.current = isGold;
  }, [isGold]);

  useEffect(() => {
    ensureGsapRegistered();
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    const b1 = b1Ref.current;
    const b2 = b2Ref.current;
    if (!canvas || !b1 || !b2) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, vw < 769 ? 1.5 : 2);
    let pointerInfluence = 0;

    const resize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, vw < 769 ? 1.5 : 2);
      canvas.width = Math.floor(vw * dpr);
      canvas.height = Math.floor(vh * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const onPointerMove = (e: PointerEvent) => {
      fxRuntimeState.spotlight.x = e.clientX / Math.max(vw, 1);
      fxRuntimeState.spotlight.y = e.clientY / Math.max(vh, 1);
      pointerInfluence = 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // ~6Hz wing flap animation via GSAP scaleX oscillation
    const wings1 = b1.querySelectorAll<SVGGElement>('[data-wing]');
    const wings2 = b2.querySelectorAll<SVGGElement>('[data-wing]');
    const flap1 = gsap.to(wings1, {
      scaleX: 0.24,
      duration: 0.085,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      transformOrigin: '50% 50%',
    });
    const flap2 = gsap.to(wings2, {
      scaleX: 0.24,
      duration: 0.095,
      repeat: -1,
      yoyo: true,
      delay: 0.04,
      ease: 'sine.inOut',
      transformOrigin: '50% 50%',
    });

    const sparks: Spark[] = [];
    const MAX_SPARKS = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      if (!document.hidden) {
        const t = (now - start) / 1000;
        const speedBoost = 1 + pointerInfluence * 0.45;
        pointerInfluence *= 0.94;
        flap1.timeScale(speedBoost);
        flap2.timeScale(speedBoost);

        const mobile = vw < 769;
        const cx1 = mobile ? vw * 0.72 : vw * 0.56;
        const cy1 = mobile ? vh * 0.22 : vh * 0.24;
        const rx1 = mobile ? vw * 0.14 : vw * 0.08;
        const ry1 = mobile ? vh * 0.05 : vh * 0.06;

        const w1 = (Math.PI * 2) / 5.4;
        const x1 = cx1 + Math.sin(t * w1) * rx1 + Math.cos(t * w1 * 2) * (rx1 * 0.22);
        const y1 = cy1 + Math.sin(t * w1 * 2) * ry1;
        const dx1 = Math.cos(t * w1) * rx1 * w1;
        const dy1 = Math.cos(t * w1 * 2) * ry1 * 2 * w1;
        const deg1 = (Math.atan2(dy1, dx1) * 180) / Math.PI + 90;

        const cx2 = mobile ? vw * 0.84 : vw * 0.88;
        const cy2 = mobile ? vh * 0.34 : vh * 0.28;
        const rx2 = mobile ? vw * 0.08 : vw * 0.05;
        const ry2 = mobile ? vh * 0.035 : vh * 0.06;
        const x2 = cx2 + Math.cos((t + 1.9) * w1 * 0.9) * rx2;
        const y2 = cy2 + Math.sin((t + 1.9) * w1 * 1.8) * ry2;
        const deg2 = 12 * Math.sin(t * 2.1);

        gsap.set(b1, { x: x1, y: y1, rotation: deg1 });
        gsap.set(b2, { x: x2, y: y2, rotation: deg2, scale: 0.78 });

        fxRuntimeState.butterflies[0] = { x: x1, y: y1 };
        fxRuntimeState.butterflies[1] = { x: x2, y: y2 };

        // Emit 12-14 particles/frame capped at 900 with 0.012 decay
        const emitCount = goldRef.current ? 12 : 4;
        for (let i = 0; i < emitCount; i++) {
          if (sparks.length >= MAX_SPARKS) sparks.shift();
          const host = i % 2 === 0 ? fxRuntimeState.butterflies[0] : fxRuntimeState.butterflies[1];
          sparks.push({
            x: host.x + (Math.random() - 0.5) * 12,
            y: host.y + (Math.random() - 0.5) * 10,
            vx: (Math.random() - 0.5) * 1.1,
            vy: -0.25 + Math.random() * 0.9,
            alpha: goldRef.current ? 0.85 : 0.45,
            size: 1.1 + Math.random() * 1.6,
            hue: goldRef.current ? 38 + Math.random() * 20 : 215 + Math.random() * 16,
          });
        }

        ctx.clearRect(0, 0, vw, vh);
        for (let i = sparks.length - 1; i >= 0; i--) {
          const p = sparks[i];
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= 0.012;
          if (p.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          ctx.fillStyle = goldRef.current
            ? `hsla(${p.hue.toFixed(0)}, 98%, 62%, ${p.alpha.toFixed(2)})`
            : `hsla(${p.hue.toFixed(0)}, 90%, 96%, ${p.alpha.toFixed(2)})`;
          ctx.fillRect(p.x, p.y, p.size, p.size);
        }
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      flap1.kill();
      flap2.kill();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  const wingPrimary = isGold ? '#FFAE00' : '#3B82F6';
  const wingHighlight = isGold ? '#FFD15C' : '#93C5FD';
  const stroke = isGold ? '#0B0B0D' : '#0B1221';

  return (
    <>
      <canvas ref={canvasRef} className="butterfly-layer" aria-hidden="true" />
      <svg className="butterfly-layer" aria-hidden="true">
        <g ref={b1Ref} transform="translate(-100, -100)">
          <g data-wing="left">
            <path
              d="M0,0 C-9,-14 -24,-14 -21,-1 C-19,8 -10,12 0,6 Z"
              fill={wingPrimary}
              stroke={stroke}
              strokeWidth="1.2"
            />
          </g>
          <g data-wing="right">
            <path
              d="M0,0 C9,-14 24,-14 21,-1 C19,8 10,12 0,6 Z"
              fill={wingPrimary}
              stroke={stroke}
              strokeWidth="1.2"
            />
          </g>
          <line x1="0" y1="-6" x2="0" y2="8" stroke={stroke} strokeWidth="1.6" />
        </g>

        <g ref={b2Ref} transform="translate(-100, -100) scale(0.78)">
          <g data-wing="left">
            <path
              d="M0,0 C-9,-14 -24,-14 -21,-1 C-19,8 -10,12 0,6 Z"
              fill={wingHighlight}
              stroke={stroke}
              strokeWidth="1.2"
            />
          </g>
          <g data-wing="right">
            <path
              d="M0,0 C9,-14 24,-14 21,-1 C19,8 10,12 0,6 Z"
              fill={wingHighlight}
              stroke={stroke}
              strokeWidth="1.2"
            />
          </g>
          <line x1="0" y1="-6" x2="0" y2="8" stroke={stroke} strokeWidth="1.6" />
        </g>
      </svg>
    </>
  );
};
