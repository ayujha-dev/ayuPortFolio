# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (App Router, Vercel hosting) + React + TypeScript + GSAP (`ScrollTrigger`, `SplitText`, `InertiaPlugin`, `MorphSVGPlugin`, `Observer`, `Draggable`) + Lenis + Three.js + Matter.js + `@hugeicons/react` / `@hugeicons/core-free-icons`.

## Users

Prospective engineering/design clients, hackathon collaborators, creative directors, and technical recruiters evaluating **Ayush Kumar Jha (`ayujha-dev`)** and team **BL4NK**'s frontend craft, AI/systems projects, and interactive engineering depth.

## Product Purpose

Redesign and architect Ayush Kumar Jha's personal portfolio website across `/`, `/work/[slug]`, and `/lab` using the editorial structure, scroll choreography, WebGL/physics interactions, and multi-route curtain wipes of `https://daveholloway.uk/`, re-anchored around:
- **Normal Theme (Default):** Calibrated, WCAG AA+/AAA **light-blue** design system.
- **Gold Theme:** High-contrast **dark/black (`#0B0B0D` / `#141418`) + gold (`#FFAE00` / `#FFD15C`)** night palette.
- **Hero Centerpiece:** React Bits `<ProfileCard />` housing the owner's SVG portrait (`~/Desktop/AY.svg`), synced dynamically across both themes.

## Positioning

Combines calm editorial typography, Swiss `10px`-inset structural framing, physical scroll choreography, and a holographic `<ProfileCard />` hero with real AI/developer projects (`Perplexity-Xplorer`, `Construct`/ShieldStaff, `llmPipeline`, `AskBOT`, **BL4NK**, and a classified **SECRET Project ?**) pulled seamlessly with live GitHub `ayujha-dev` metadata.

## Operating Context

- **Hosting & Runtime:** Vercel Next.js App Router (supporting `POST /api/contact` route handler for the in-page contact form and ISR/cached GitHub API fetching for `ayujha-dev` repos).
- **Routes & Drawers:**
  - `/` — Hero (`<ProfileCard />` + `HEY!` intro), Work (`SECRET ?`, `BL4NK`, and `ayujha-dev` GitHub projects), Stack & Craft hanging rail, About (pinned stadium + Bio + Beyond the Terminal + Matter.js physics arena + marquee ticker), Contact (interactive guitar + in-page contact form + Email/LinkedIn/GitHub), and `AYJ` Footer.
  - `/work/[slug]` — Fixed 30% left project rail + 70% custom-scrollbar gallery supporting both **images and looping showcase videos** + `ProjectInfo` drawer.
  - `/lab` — Asymmetric `41.5% / 58.5%` experiment/article grid with pixelated tile reveal and an **in-page clip-path slide-over drawer** (no separate `/lab/[slug]` routes, no Calendly redirects).

## Capabilities and Constraints

- **Confirmed Visual & Component Constraints:**
  - Inspected `~/Desktop/AY.svg` (`2508×2508`, transparent background, `251` paths, `15` linear gradients, `343,749` bytes with `~45KB` `<c2pa:manifest>` metadata, `preserveAspectRatio="none"` trap, cornflower-blue shirt down to `y = 100%`). Must strip `<c2pa:manifest>`, prevent `4:5` aspect squashing (`object-fit: cover; object-position: center bottom` via optimized static SVG asset or `xMidYMax slice`), and tune light-blue frosted vs dark obsidian `.profile-card__scrim` for crisp legibility over the shirt.
  - Custom `AYJ` stylized geometric vector monogram replaces the reference `dh` logo in `LoadingSequence`, `SiteHeader`, and `SiteFooter` staggered letter reveal.
  - Clean-room rebuilds of all 5 remaining `.riv` assets (butterfly, `GOLD` toggle pill, cycling/backdrop landscape, outline buttons, acoustic guitar).
  - Support unified `image | video` media across `PortfolioCarousel`, `PixelDistortionImage` (Three.js `Texture` + `VideoTexture` capped at 6 live WebGL contexts), `/work/[slug]` gallery, and `/lab` drawer.
  - Contact flow: `LET'S TALK`, `Get in Touch`, and `<ProfileCard />` Contact button route to `#contact` / focus the in-page contact form alongside direct Mail (`sg7772904@gmail.com`), GitHub (`ayujha-dev`), and LinkedIn links—never Calendly.

## Brand Commitments

- **Owner:** Ayush Kumar Jha (`ayujha-dev`), 1st-Year B.Tech CSE (AI) Student at NST, ADYPU Pune; building alongside **BL4NK**.
- **Monogram:** Stylized `AYJ` vector wordmark/monogram.
- **Reference Anchor:** `https://daveholloway.uk/` and `Screen Recording 2026-11-26 at 12.43.11 AM.mov`, transformed into Light Blue (`Normal`) and Obsidian+Gold (`Gold`) with `<ProfileCard />`.

## Evidence on Hand

- Live DOM, CSS, JS, and route inspection of `https://daveholloway.uk/` + frame-by-frame audit of `Screen Recording 2026-11-26 at 12.43.11 AM.mov`.
- Inspected portrait artwork at `/Users/ayu/Desktop/AY.svg` (rendered against `#D6E7FF` and `#141418`).
- Inspected live GitHub `ayujha-dev` profile and 8 public repositories (6 non-fork: `Perplexity-Xplorer`, `AskBOT`, `llmPipeline`, `Construct`, `syslog-summary-maker`, `SDC-entryHackathon`; 2 forks: `free-programming-books`, `minigit`).
- Complete `<ProfileCard />` source (`ProfileCard.jsx` & `ProfileCard.css`) and owner portfolio copy.

## Product Principles

1. **Calm, zero-bloat minimalism with physical craft:** Strip clutter while keeping tactile physics, shaders, and choreographed transitions intact.
2. **Verified contrast in both polarities:** Every card, scrim, border, and headline passes WCAG AA+ in both Light Blue Normal and Obsidian Gold themes.
3. **Live engineering proof:** Surface real `ayujha-dev` deployments, video/image showcases, and interactive labs rather than filler copy.
4. **Clean-room ownership & graceful degradation:** Own every SVG/Canvas/WebGL/GSAP module with deterministic cleanup and `prefers-reduced-motion` support.

## Accessibility & Inclusion

- Minimum WCAG AA+ contrast (`>= 4.5:1` body text, `>= 3:1` large display/UI indicators) across Normal Light Blue and Gold Dark themes.
- Full keyboard navigation, skip link, focus-visible rings, Escape-dismissible `/lab` & `/work/[slug]` drawers, accessible form validation, and `prefers-reduced-motion` fallbacks.
