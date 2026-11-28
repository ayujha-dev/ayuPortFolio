export function buildLanyardFrontSvgUrl(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1440" viewBox="0 0 1024 1440">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0F172A" />
      <stop offset="55%" stop-color="#1E293B" />
      <stop offset="100%" stop-color="#0B1220" />
    </linearGradient>
    <linearGradient id="accent" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#38BDF8" />
      <stop offset="100%" stop-color="#F59E0B" />
    </linearGradient>
    <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
      <path d="M 48 0 L 0 0 0 48" fill="none" stroke="rgba(255,255,255,0.06)" stroke-width="1.5" />
    </pattern>
  </defs>
  <rect width="1024" height="1440" fill="url(#bg)" />
  <rect width="1024" height="1440" fill="url(#grid)" />
  <circle cx="840" cy="240" r="240" fill="rgba(56,189,248,0.12)" />
  <circle cx="180" cy="1220" r="260" fill="rgba(245,158,11,0.1)" />

  <rect x="72" y="170" width="880" height="1190" rx="44" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" stroke-width="2" />
  <line x1="72" y1="310" x2="952" y2="310" stroke="rgba(255,255,255,0.14)" stroke-width="2" />

  <text x="120" y="254" fill="rgba(248,250,252,0.78)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="28" letter-spacing="6">STUDIO PASS · 2026</text>
  <circle cx="882" cy="244" r="14" fill="url(#accent)" />

  <rect x="120" y="380" width="210" height="210" rx="34" fill="rgba(255,255,255,0.06)" stroke="rgba(255,255,255,0.22)" stroke-width="2.5" />
  <text x="225" y="514" text-anchor="middle" fill="#F8FAFC" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="88" letter-spacing="-3">AYJ</text>

  <text x="120" y="720" fill="#F8FAFC" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="78" letter-spacing="-2">Ayush</text>
  <text x="120" y="808" fill="#F8FAFC" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="78" letter-spacing="-2">Kumar Jha</text>

  <text x="120" y="902" fill="#94A3B8" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="32" letter-spacing="1">CS · NST ADYPU Pune</text>
  <rect x="120" y="952" width="276" height="60" rx="30" fill="rgba(56,189,248,0.16)" stroke="rgba(56,189,248,0.45)" stroke-width="2" />
  <text x="258" y="992" text-anchor="middle" fill="#E0F2FE" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="700" font-size="28" letter-spacing="2">Team BL4NK</text>

  <line x1="120" y1="1150" x2="904" y2="1150" stroke="rgba(255,255,255,0.14)" stroke-width="2" />
  <text x="120" y="1220" fill="rgba(248,250,252,0.72)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="26" letter-spacing="3">PORTFOLIO · CREATIVE DEV</text>
  <text x="120" y="1272" fill="rgba(148,163,184,0.85)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="24">Drag to swing · Click to flip</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function buildLanyardBackSvgUrl(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1440" viewBox="0 0 1024 1440">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0B1120" />
      <stop offset="100%" stop-color="#172554" />
    </linearGradient>
    <pattern id="dots" width="36" height="36" patternUnits="userSpaceOnUse">
      <circle cx="18" cy="18" r="1.5" fill="rgba(255,255,255,0.12)" />
    </pattern>
  </defs>
  <rect width="1024" height="1440" fill="url(#bg)" />
  <rect width="1024" height="1440" fill="url(#dots)" />
  <rect x="72" y="170" width="880" height="1190" rx="44" fill="rgba(255,255,255,0.03)" stroke="rgba(255,255,255,0.18)" stroke-width="2" />

  <circle cx="512" cy="600" r="170" fill="none" stroke="rgba(255,255,255,0.2)" stroke-width="3" />
  <circle cx="512" cy="600" r="142" fill="rgba(255,255,255,0.05)" stroke="rgba(56,189,248,0.45)" stroke-width="2" />
  <text x="512" y="636" text-anchor="middle" fill="#F8FAFC" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="112" letter-spacing="-4">AYJ</text>

  <text x="512" y="886" text-anchor="middle" fill="#E2E8F0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="34" letter-spacing="2">github.com/ayujha-dev</text>
  <text x="512" y="1248" text-anchor="middle" fill="rgba(148,163,184,0.88)" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-size="26" letter-spacing="2">Click to flip · Scroll</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function buildLanyardStrapSvgUrl(): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="512" height="96" viewBox="0 0 512 96">
  <rect width="512" height="96" fill="#0F172A" />
  <line x1="0" y1="10" x2="512" y2="10" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
  <line x1="0" y1="86" x2="512" y2="86" stroke="rgba(255,255,255,0.16)" stroke-width="2" />
  <text x="24" y="58" fill="#E2E8F0" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="700" font-size="28" letter-spacing="6">AYJ · TEAM BL4NK ·</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
