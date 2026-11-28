import { describe, expect, it } from 'vitest';
import {
  ABOUT_DATA,
  CURATED_PROJECTS,
  LAB_EXPERIMENTS,
  OWNER,
  STACK_AND_CRAFT,
} from '@/data/portfolio';
import { mergeReposWithCurated } from '@/lib/github';
import { ContactPayloadSchema, POST as postContact } from '@/app/api/contact/route';
import { computeAdaptiveUiTokens, getPhaseLabelForHour } from '@/context/CircadianContext';

function luminance(hex: string): number {
  const clean = hex.replace('#', '');
  const [r, g, b] = [0, 2, 4]
    .map((i) => parseInt(clean.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a: string, b: string): number {
  const l1 = luminance(a);
  const l2 = luminance(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

describe('portfolio integrity, themes, and API contracts', () => {
  it('contains verified projects, stack rail, and lab experiments without fabricated data', () => {
    expect(CURATED_PROJECTS.map((p) => p.code)).toEqual([
      'SEC',
      'BLK',
      'PXP',
      'SHD',
      'LLM',
      'BOT',
      'LOG',
      'SDC',
    ]);
    expect(STACK_AND_CRAFT.map((s) => s.code)).toEqual(['LNG', 'AI', 'CLI', 'DSN', 'BLK', 'OFF']);
    expect(LAB_EXPERIMENTS).toHaveLength(4);
    expect(ABOUT_DATA.bioParagraphs).toHaveLength(2);
    expect(OWNER.github).toBe('https://github.com/ayujha-dev');
    expect(OWNER.email).toBe('sg7772904@gmail.com');

    const serialized = JSON.stringify({
      OWNER,
      CURATED_PROJECTS,
      STACK_AND_CRAFT,
      ABOUT_DATA,
      LAB_EXPERIMENTS,
    }).toLowerCase();

    expect(serialized).not.toContain('lorem ipsum');
    expect(serialized).not.toContain('calendly');
    expect(serialized).not.toContain('awwwards');
    expect(serialized).not.toContain('daveholloway');
    expect(serialized).not.toContain('nhs england');
  });

  it('meets WCAG AAA contrast for Light-Blue Normal, Obsidian Gold, error tokens, and project cards', () => {
    expect(contrastRatio('#0B1221', '#D6E7FF')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#263B5E', '#D6E7FF')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#991B1B', '#EBF3FF')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#FFF7E6', '#0B0B0D')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#D9BA73', '#0B0B0D')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#FFAE00', '#0B0B0D')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#FCA5A5', '#141418')).toBeGreaterThanOrEqual(7);

    for (const proj of CURATED_PROJECTS) {
      expect(contrastRatio(proj.normalColors.headerInk, proj.normalColors.headerBg)).toBeGreaterThanOrEqual(7);
      expect(contrastRatio(proj.normalColors.textInk, proj.normalColors.cardBg)).toBeGreaterThanOrEqual(7);
      expect(contrastRatio(proj.goldColors.headerInk, proj.goldColors.headerBg)).toBeGreaterThanOrEqual(7);
      expect(contrastRatio(proj.goldColors.textInk, proj.goldColors.cardBg)).toBeGreaterThanOrEqual(7);
    }
    for (const item of STACK_AND_CRAFT) {
      expect(contrastRatio(item.normalColors.headerInk, item.normalColors.headerBg)).toBeGreaterThanOrEqual(7);
      expect(contrastRatio(item.goldColors.headerInk, item.goldColors.headerBg)).toBeGreaterThanOrEqual(7);
    }
  });

  it('merges GitHub API repos cleanly while preserving SEC and fork metadata', () => {
    const fallback = mergeReposWithCurated([]);
    expect(fallback.some((p) => p.isSecret)).toBe(true);
    expect(fallback.some((p) => p.isFork)).toBe(true);

    const enriched = mergeReposWithCurated([
      {
        name: 'Perplexity-Xplorer',
        description: 'Client-side causal inference',
        html_url: 'https://github.com/ayujha-dev/Perplexity-Xplorer',
        homepage: 'https://perplexity-xplorer.vercel.app',
        stargazers_count: 5,
        language: 'TypeScript',
        fork: false,
        updated_at: '2026-06-01T00:00:00Z',
      },
      {
        name: 'my-new-tool',
        description: 'New open CLI utility',
        html_url: 'https://github.com/ayujha-dev/my-new-tool',
        homepage: null,
        stargazers_count: 2,
        language: 'Rust',
        fork: false,
        updated_at: '2026-10-10T00:00:00Z',
      },
    ]);

    const pxp = enriched.find((p) => p.slug === 'perplexity-xplorer');
    expect(pxp?.tags[0]).toBe('5★');
    expect(enriched.some((p) => p.slug === 'my-new-tool')).toBe(true);
  });

  it('validates contact form payloads and POST /api/contact route responses', async () => {
    expect(
      ContactPayloadSchema.safeParse({
        name: 'Ayush',
        email: 'bad-email',
        message: 'Hello there',
      }).success,
    ).toBe(false);

    expect(
      ContactPayloadSchema.safeParse({
        name: 'Tester',
        email: 'tester@example.com',
        topic: 'BL4NK',
        message: 'Let us collaborate on a clean UI.',
      }).success,
    ).toBe(true);

    const badJsonRes = await postContact(
      new Request('http://localhost/api/contact', { method: 'POST', body: '{bad' }),
    );
    expect(badJsonRes.status).toBe(400);

    const honeypotRes = await postContact(
      new Request('http://localhost/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Bot',
          email: 'bot@example.com',
          message: 'Spam message here',
          company_website: 'https://spam.example',
        }),
      }),
    );
    expect(honeypotRes.status).toBe(200);

    const origKey = process.env.RESEND_API_KEY;
    delete process.env.RESEND_API_KEY;
    const mailtoRes = await postContact(
      new Request('http://localhost/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Tester',
          email: 'tester@example.com',
          topic: 'BL4NK',
          message: 'Hello Ayush, let us build something crisp.',
        }),
      }),
    );
    process.env.RESEND_API_KEY = origKey;
    const mailtoJson = (await mailtoRes.json()) as { ok: boolean; delivery: string; mailtoUrl: string };
    expect(mailtoRes.status).toBe(200);
    expect(mailtoJson.ok).toBe(true);
    expect(mailtoJson.delivery).toBe('mailto_fallback');
    expect(mailtoJson.mailtoUrl).toContain('mailto:sg7772904@gmail.com');
  });

  it('derives WCAG AA+ adaptive circadian UI tokens across day, dusk, and night', () => {
    const midday = computeAdaptiveUiTokens(13);
    const dusk = computeAdaptiveUiTokens(18);
    const night = computeAdaptiveUiTokens(23);

    expect(midday.isDark).toBe(false);
    expect(dusk.isDark).toBe(true);
    expect(night.isDark).toBe(true);

    expect(getPhaseLabelForHour(13)).toBe('Sunlit Midday');
    expect(getPhaseLabelForHour(23)).toBe('Starlit Night');

    expect(contrastRatio(midday.ink, '#F4F8FF')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio(night.ink, '#0D172B')).toBeGreaterThanOrEqual(7);
  });
});
