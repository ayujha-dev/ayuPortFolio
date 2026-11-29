import { CURATED_PROJECTS, type ProjectEntry } from '@/data/portfolio';

export interface GitHubRepoSummary {
  name: string;
  description: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  language: string | null;
  fork: boolean;
  updated_at: string;
}

export const STATIC_FORK_SNAPSHOTS: ProjectEntry[] = [
  {
    slug: 'free-programming-books',
    code: 'FPB',
    title: 'free-programming-books',
    clientOrScope: 'Fork / Open Source Maintenance',
    summary: 'Link validation, alphabetical ordering, and markdown formatting fixes on the community catalog.',
    tags: ['MARKDOWN', 'OPEN SOURCE', 'FORK'],
    isFork: true,
    repoUrl: 'https://github.com/ayujha-dev/free-programming-books',
    featuredMedia: {
      type: 'image',
      src: '/media/oss-plate.png',
      alt: 'Open source repository contribution plate',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'image',
        src: '/media/oss-plate.png',
        alt: 'Open source contribution diff sheet',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#EBF3FF',
      headerBg: '#263B5E',
      headerInk: '#FFFFFF',
      textInk: '#0B1221',
      accent: '#1D4ED8',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#141418',
      headerBg: '#0B0B0D',
      headerInk: '#FFD15C',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
    details: {
      year: 'Ongoing',
      role: 'Contributor',
      architecture: 'Upstream markdown lint & broken link verification commits.',
      deliverables: ['Verified PR Fixes'],
    },
  },
  {
    slug: 'minigit',
    code: 'GIT',
    title: 'minigit',
    clientOrScope: 'Fork / Systems Study',
    summary: 'Exploratory fork studying git internals, object hashing, and staging tree mechanics.',
    tags: ['GIT INTERNALS', 'FORK', 'SYSTEMS'],
    isFork: true,
    repoUrl: 'https://github.com/ayujha-dev/minigit',
    featuredMedia: {
      type: 'image',
      src: '/media/git-plate.png',
      alt: 'minigit DAG inspection plate',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'image',
        src: '/media/git-plate.png',
        alt: 'minigit internal graph card',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#DCEBFF',
      headerBg: '#0B1221',
      headerInk: '#EBF3FF',
      textInk: '#0B1221',
      accent: '#1D4ED8',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#1B1A1F',
      headerBg: '#0B0B0D',
      headerInk: '#FFAE00',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
    details: {
      year: '2025',
      role: 'Systems Learner',
      architecture: 'Object store & index tree study.',
      deliverables: ['Internal Git Study'],
    },
  },
];

function makeRepoCode(name: string): string {
  const letters = name.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();
  return (letters.slice(0, 3) || 'REP').padEnd(3, 'X');
}

export async function fetchGitHubRepos(username = 'ayujha-dev'): Promise<GitHubRepoSummary[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${username}/repos?sort=updated&per_page=100`,
      {
        headers: { Accept: 'application/vnd.github+json' },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(3500),
      },
    );
    if (!res.ok) return [];
    const data = (await res.json()) as GitHubRepoSummary[];
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

export function mergeReposWithCurated(
  liveRepos: GitHubRepoSummary[],
  curated: ProjectEntry[] = CURATED_PROJECTS,
  forkSnapshots: ProjectEntry[] = STATIC_FORK_SNAPSHOTS,
): ProjectEntry[] {
  if (!liveRepos.length) {
    return [...curated, ...forkSnapshots];
  }

  const byRepoName = new Map<string, GitHubRepoSummary>();
  for (const r of liveRepos) {
    byRepoName.set(r.name.toLowerCase(), r);
  }

  const seenNames = new Set<string>();
  const enrichedCurated = [...curated, ...forkSnapshots].map((entry) => {
    const matchName = entry.repoUrl?.split('/').pop()?.toLowerCase();
    const live = matchName ? byRepoName.get(matchName) : undefined;
    if (!live) return entry;
    seenNames.add(live.name.toLowerCase());
    return {
      ...entry,
      isFork: live.fork,
      liveUrl: entry.liveUrl || (live.homepage || undefined),
      summary: entry.summary || live.description || entry.summary,
      tags:
        live.stargazers_count > 0 && !entry.tags.some((t) => t.includes('★'))
          ? [`${live.stargazers_count}★`, ...entry.tags]
          : entry.tags,
    };
  });

  const usedSlugs = new Set(enrichedCurated.map((p) => p.slug));
  const extraRepos: ProjectEntry[] = liveRepos
    .filter((r) => !seenNames.has(r.name.toLowerCase()) && !r.fork)
    .map((repo) => {
      const baseSlug =
        repo.name
          .toLowerCase()
          .replace(/[^a-z0-9-]+/g, '-')
          .replace(/^-+|-+$/g, '') || 'repo';
      const slug = usedSlugs.has(baseSlug) ? `${baseSlug}-gh` : baseSlug;
      usedSlugs.add(slug);
      return {
        slug,
        code: makeRepoCode(repo.name),
        title: repo.name,
        clientOrScope: `GitHub · ${repo.language || 'Web'}`,
        summary: repo.description || 'Public repository by Ayush Kumar Jha.',
        tags: [repo.language?.toUpperCase() || 'CODE', `${repo.stargazers_count}★`, 'GITHUB'],
        isFork: repo.fork,
        repoUrl: repo.html_url,
        liveUrl: repo.homepage || undefined,
        featuredMedia: {
          type: 'image',
          src: repo.name.toLowerCase().includes('ayuportfolio')
            ? '/media/ayu-home.png'
            : '/media/bl4nk-plate.png',
          alt: `${repo.name} homepage preview`,
          width: 1440,
          height: 900,
        },
        gallery: [
          {
            type: 'image',
            src: repo.name.toLowerCase().includes('ayuportfolio')
              ? '/media/ayu-home.png'
              : '/media/bl4nk-plate.png',
            alt: `${repo.name} homepage preview`,
            width: 1440,
            height: 900,
          },
        ],
        normalColors: {
          cardBg: '#EBF3FF',
          headerBg: '#183E9E',
          headerInk: '#FFFFFF',
          textInk: '#0B1221',
          accent: '#183E9E',
          border: '#0B1221',
        },
      goldColors: {
        cardBg: '#141418',
        headerBg: '#0B0B0D',
        headerInk: '#FFAE00',
        textInk: '#FFF7E6',
        accent: '#FFAE00',
        border: '#FFAE00',
      },
      details: {
        year: new Date(repo.updated_at).getFullYear().toString(),
        role: 'Author',
        architecture: repo.description || 'Public GitHub project.',
        deliverables: ['GitHub Repository'],
      },
    };
    });

  return [...enrichedCurated, ...extraRepos];
}

export async function getMergedPortfolioProjects(): Promise<ProjectEntry[]> {
  const repos = await fetchGitHubRepos('ayujha-dev');
  return mergeReposWithCurated(repos);
}
