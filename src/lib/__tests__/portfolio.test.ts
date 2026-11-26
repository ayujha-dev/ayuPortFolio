import { describe, expect, it } from 'vitest';
import {
  ABOUT_DATA,
  CURATED_PROJECTS,
  LAB_EXPERIMENTS,
  OWNER,
  STACK_AND_CRAFT,
} from '@/data/portfolio';
import { mergeReposWithCurated } from '@/lib/github';
import { ContactPayloadSchema } from '@/app/api/contact/route';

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

  it('meets WCAG AAA contrast for Light-Blue Normal and Obsidian Gold tokens', () => {
    expect(contrastRatio('#0B1221', '#D6E7FF')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#263B5E', '#D6E7FF')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#FFF7E6', '#0B0B0D')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#D9BA73', '#0B0B0D')).toBeGreaterThanOrEqual(7);
    expect(contrastRatio('#FFAE00', '#0B0B0D')).toBeGreaterThanOrEqual(7);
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

  it('validates contact form payloads safely', () => {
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
  });
});
