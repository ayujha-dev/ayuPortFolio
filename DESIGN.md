---
name: "Ayush Kumar Jha Portfolio"
description: "Editorial Light-Blue Normal (#D6E7FF) and Obsidian-Gold (#0B0B0D + #FFAE00) developer portfolio pairing 10px Swiss outer frame rails, Gasoek One & Alumni Sans condensed display, Three.js 12x12 distortion shaders, interactive ProfileCard springs, pendulum stack cards, Matter.js stadium physics, and 6-string guitar harmonic motion."
colors:
  light-sky-canvas: "#D6E7FF"
  light-ice-surface: "#EBF3FF"
  light-ice-tint: "#F3F7FF"
  light-band-blue: "#BED8FF"
  light-card-wash: "#DCEBFF"
  light-card-pale: "#E3EEFF"
  light-card-slate: "#E8F0FC"
  light-scrim-top: "#DFECFF"
  light-scrim-base: "#BFD9FF"
  ink-navy: "#0B1221"
  ink-navy-muted: "#263B5E"
  accent-cobalt: "#1D4ED8"
  accent-navy-link: "#183E9E"
  accent-blue-bright: "#3B82F6"
  cta-amber: "#FFAE00"
  amber-soft: "#FFD15C"
  amber-paper: "#FFEFC7"
  gold-obsidian: "#0B0B0D"
  gold-elevated: "#141418"
  gold-band: "#1B1A1F"
  gold-footer: "#050507"
  gold-ivory: "#FFF7E6"
  gold-muted: "#D9BA73"
  surface-white: "#FFFFFF"
  status-online: "#16A34A"
  status-error: "#B91C1C"
typography:
  display:
    fontFamily: "var(--font-gasoek-one), sans-serif"
    fontSize: "clamp(120px, 10vw, 600px)"
    fontWeight: 400
    lineHeight: 0.82
    letterSpacing: "-0.02em"
  headline:
    fontFamily: "var(--font-alumni-sans), sans-serif"
    fontSize: "clamp(36px, 5vw, 120px)"
    fontWeight: 600
    lineHeight: 0.85
    letterSpacing: "0.02em"
  title:
    fontFamily: "var(--font-alumni-sans), sans-serif"
    fontSize: "clamp(24px, 2.5vw, 48px)"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.03em"
  body:
    fontFamily: "var(--font-onest), system-ui, sans-serif"
    fontSize: "clamp(14px, 1.25vw, 18px)"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  label:
    fontFamily: "ui-monospace, 'SFMono-Regular', Menlo, Monaco, Consolas, monospace"
    fontSize: "12px"
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: "0.05em"
rounded:
  xxs: "clamp(2px, 0.5vw, 4px)"
  xs: "clamp(4px, 0.8vw, 8px)"
  s: "clamp(8px, 1.2vw, 16px)"
  m: "clamp(16px, 2vw, 40px)"
  l: "clamp(24px, 2.5vw, 48px)"
  xl: "clamp(32px, 3vw, 64px)"
  xxl: "clamp(48px, 4vw, 80px)"
  pill: "9999px"
spacing:
  rail: "10px"
  gutter-sm: "1.5vw"
  gutter: "2.5vw"
  margin: "5vw"
  header: "68px"
components:
  outline-button:
    backgroundColor: "var(--color-bg-elevated)"
    textColor: "var(--color-ink)"
    typography: "{typography.title}"
    rounded: "{rounded.l}"
    padding: "10px 22px"
    height: "46px"
  profile-card:
    backgroundColor: "var(--color-bg-elevated)"
    textColor: "var(--color-ink)"
    rounded: "16px"
    padding: "16px"
  work-carousel-card:
    backgroundColor: "var(--color-bg-elevated)"
    textColor: "var(--color-ink)"
    rounded: "{rounded.l}"
    padding: "24px"
  hanging-stack-card:
    backgroundColor: "var(--color-bg-elevated)"
    textColor: "var(--color-ink)"
    rounded: "{rounded.l}"
    width: "clamp(280px, 24vw, 350px)"
  header-bar:
    backgroundColor: "var(--color-bg-elevated)"
    textColor: "var(--color-ink)"
    typography: "{typography.label}"
    height: "{spacing.header}"
    padding: "0 28px"
---

# Design System: Ayush Kumar Jha Portfolio

## Overview

**Creative North Star: "Editorial Light-Blue Paper & Obsidian Gold Instrument Panel"**

This Next.js App Router portfolio renders every view inside a permanent `10px` Swiss outer viewport frame (`border-width: 2px`) calibrated for WCAG AAA legibility across two reversible visual worlds:

- **Light-Blue Normal (`[data-theme='normal']`):** Airy `#D6E7FF` canvas, `#EBF3FF` elevated cards, `#0B1221` deep navy ink (`12.8:1` contrast), `#263B5E` secondary metadata (`8.95:1`), `#1D4ED8` / `#183E9E` structural blue accents, and crisp `#FFAE00` / `#0B1221` action highlights.
- **Obsidian Gold (`[data-theme='gold']`):** Deep `#0B0B0D` canvas, `#141418` cards, `#FFF7E6` ivory ink (`18.1:1`), `#D9BA73` muted amber metadata (`10.51:1`), and `#FFAE00` interactive rails (`10.7:1`), accompanied by an ambient canvas particle field (`GoldSnow`) and dual spring-damped `ButterflyFlap` cursors.

## Typography & Fluid Scales

Fonts are loaded natively through `next/font/google` (`Gasoek_One`, `Alumni_Sans`, `Onest`) plus `ui-monospace` (`Menlo` / `Consolas`):

- **Display (`--alt-font`):** `Gasoek One` for `HEY!`, giant project codes (`SEC`, `BLK`, `PXP`, `SHD`, `LLM`, `BOT`, `LOG`, `SDC`), and stack codes (`LNG`, `AI`, `CLI`, `DSN`, `BLK`, `OFF`).
- **Headline (`--heading-font`):** `Alumni Sans` for uppercase poster headings (`WORK`, `STACK & CRAFT`, `ABOUT`, `LET'S BUILD`, `EXPERIMENTS LAB`), card headings, navigation items, and action triggers across responsive clamp steps (`11px`, `12px`, `13px`, `14px`, `15px`, `16px`, `18px`, `20px`, `22px`, `24px`, `26px`, `28px`, `30px`, `32px`, `34px`, `36px`, `38px`, `40px`, `42px`, `44px`, `46px`, `48px`, `52px`, `54px`, `56px`, `60px`, `62px`, `66px`, `72px`, `84px`, `120px`, `180px`, `360px`, `480px`, `600px`).
- **Body (`--body-font`):** `Onest` for factual personal narrative, repo summaries, and case-study architecture notes (`14px–18px`).
- **Metadata (`--mono-font`):** `10px–13px` bold monospace for repository tags, years, API indicators, and terminal code snippets, always placed **below** headings rather than above as eyebrows.

## Motion, Shaders & Physics

1. **Interactive Portrait (`ProfileCard.tsx`):** `24/120` spring-damper 3D tilt, radial holographic foil, SVG fractal grain, `<HugeiconsIcon />` action trigger, and stripped `public/portrait/ay-portrait.svg` framed behind theme-aware scrims.
2. **Work Shader Engine (`PixelDistortionImage.tsx`):** Three.js `12×12` `FloatType` velocity `DataTexture` (`LinearFilter` smoothness) supporting both `THREE.Texture` plates and muted `THREE.VideoTexture` loops with cover-aspect UV math and a strict global `<= 4` live WebGL context cap.
3. **Pendulum Stack Rail (`ServiceCardScroller.tsx`):** GSAP `Draggable` + `InertiaPlugin` scaling horizontal drag velocity into elastic pendulum rotation across 6 clipped cards over 5 scrubbed `MorphSVGPlugin` background waves.
4. **About Physics Arena (`StadiumBall.tsx` + `AboutSection.tsx`):** Matter.js rigid-body pitch with gravity (`0.85`), restitution (`0.7`), ground shadow rendering, goal sensors updating scoreboard counters (`HOME` / `AWAY`), pointer impulse kicks, scroll-linked pitch zoom, and infinite marquee ticker (`AwardsTicker.tsx`).
5. **Contact & 6-String Guitar (`GuitarInteractive.tsx` + `/api/contact`):** Real-time SVG damped sinusoidal string plucking paired with Zod-validated `POST /api/contact` submission and `mailto:` fallback.
6. **Route Curtains & Drawers (`TransitionContext.tsx`, `/work/[slug]`, `/lab`):** 12-row horizontal sweep into `30% / 70%` case studies with scoped Lenis scrolling, and 6-column sweep into the `41.5% / 58.5%` Experimental Lab grid with portal-mounted `clip-path` slide-over drawer (`Escape` + Prev/Next focus restoration).

## Verified Guardrails

- Maintain WCAG AAA primary/muted/accent contrast in both Normal and Gold themes (`>= 7:1`).
- Keep headings first (`Heading-First Rule`), use inline `<svg>` / `@hugeicons/react` icons rather than raw ASCII arrows or emoji stand-ins, and honor `prefers-reduced-motion: reduce` everywhere.
- Preserve truthful personal milestones (`Ayush Kumar Jha`, `ayujha-dev`, `NST ADYPU Pune`, `BL4NK`, `sg7772904@gmail.com`).
