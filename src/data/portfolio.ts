export type MediaAsset =
  | { type: 'image'; src: string; alt: string; width?: number; height?: number }
  | { type: 'video'; src: string; poster: string; alt: string; width?: number; height?: number };

export interface CardPalette {
  cardBg: string;
  headerBg: string;
  headerInk: string;
  textInk: string;
  accent: string;
  border: string;
}

export interface ProjectEntry {
  slug: string;
  code: string;
  title: string;
  clientOrScope: string;
  summary: string;
  tags: string[];
  isSecret?: boolean;
  isFork?: boolean;
  repoUrl?: string;
  liveUrl?: string;
  featuredMedia: MediaAsset;
  gallery: MediaAsset[];
  normalColors: CardPalette;
  goldColors: CardPalette;
  details: {
    year: string;
    role: string;
    architecture: string;
    deliverables: string[];
  };
}

export interface StackCraftItem {
  code: string;
  category: string;
  title: string;
  description: string;
  items: string[];
  footerTag: string;
  normalColors: CardPalette;
  goldColors: CardPalette;
}

export interface LabExperiment {
  slug: string;
  code: string;
  title: string;
  category: string;
  year: string;
  summary: string;
  media: MediaAsset;
  notes: string[];
  snippet: string;
  repoUrl?: string;
  liveUrl?: string;
}

export const OWNER = {
  name: 'Ayush Kumar Jha',
  handle: 'ayujha-dev',
  title: 'B.Tech CSE (AI) · BL4NK',
  statusLine: '1st-Year B.Tech CSE (AI) Student at NST, ADYPU Pune',
  origin: 'Saharsa, Bihar → Pune, Maharashtra',
  email: 'sg7772904@gmail.com',
  github: 'https://github.com/ayujha-dev',
  linkedin: 'https://www.linkedin.com/in/ayush-jha-8037a0411/',
  studio: 'BL4NK',
} as const;

export const CURATED_PROJECTS: ProjectEntry[] = [
  {
    slug: 'secret-project',
    code: 'SEC',
    title: 'SECRET Project ?',
    clientOrScope: 'Personal Project · Private',
    summary: 'Under wraps for now. Keeping the details quiet until it is ready to ship.',
    tags: ['CLASSIFIED', 'IN BUILD', 'PRIVATE'],
    isSecret: true,
    featuredMedia: {
      type: 'image',
      src: '/media/secret-teaser.png',
      alt: 'Classified project encrypted schematic placeholder',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'image',
        src: '/media/secret-teaser.png',
        alt: 'SECRET Project teaser frame',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#EBF3FF',
      headerBg: '#BED8FF',
      headerInk: '#0B1221',
      textInk: '#0B1221',
      accent: '#1D4ED8',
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
      year: 'Ongoing',
      role: 'Creator',
      architecture: 'Details intentionally withheld pending public launch.',
      deliverables: ['Classified Release · Stay Tuned'],
    },
  },
  {
    slug: 'bl4nk',
    code: 'BLK',
    title: 'BL4NK',
    clientOrScope: 'Team Studio · Engineering, Design & Hackathons',
    summary:
      'Building with my team at BL4NK—we create fast, clean software that solves tedious tasks, design clean, interesting, and interactive web apps and interfaces, and participate in hackathons under the BL4NK name.',
    tags: ['TEAM STUDIO', 'UTILITIES', 'WEB APPS', 'HACKATHONS'],
    repoUrl: 'https://github.com/ayujha-dev',
    featuredMedia: {
      type: 'video',
      src: '/media/bl4nk-loop.mp4',
      poster: '/media/bl4nk-plate.png',
      alt: 'BL4NK minimalist interface loop preview',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'video',
        src: '/media/bl4nk-loop.mp4',
        poster: '/media/bl4nk-plate.png',
        alt: 'BL4NK motion study clip',
        width: 1200,
        height: 800,
      },
      {
        type: 'image',
        src: '/media/bl4nk-plate.png',
        alt: 'BL4NK Swiss hairline specification plate',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#F3F7FF',
      headerBg: '#D6E7FF',
      headerInk: '#0B1221',
      textInk: '#0B1221',
      accent: '#1D4ED8',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#141418',
      headerBg: '#FFAE00',
      headerInk: '#0B0B0D',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
    details: {
      year: 'Ongoing',
      role: 'Co-Builder · Frontend & Systems UI',
      architecture: 'Lean vanilla + TypeScript architecture prioritizing clarity, keyboard ergonomics, and zero bloat.',
      deliverables: ['Team Utilities', 'Interactive Web Interfaces', 'Hackathon Prototypes'],
    },
  },
  {
    slug: 'perplexity-xplorer',
    code: 'PXP',
    title: 'Perplexity-Xplorer',
    clientOrScope: 'Browser AI · TypeScript · DistilGPT-2',
    summary:
      'Interactive museum-grade browser lab for LLM perplexity & next-token prediction running DistilGPT-2 causal inference via Transformers.js directly in-browser.',
    tags: ['TYPESCRIPT', 'TRANSFORMERS.JS', 'DISTILGPT2', 'CLIENT AI'],
    repoUrl: 'https://github.com/ayujha-dev/Perplexity-Xplorer',
    liveUrl: 'https://perplexity-xplorer.vercel.app',
    featuredMedia: {
      type: 'video',
      src: '/media/pxp-loop.mp4',
      poster: '/media/pxp-plate.png',
      alt: 'Perplexity-Xplorer causal inference live animation',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'video',
        src: '/media/pxp-loop.mp4',
        poster: '/media/pxp-plate.png',
        alt: 'Perplexity-Xplorer inference loop',
        width: 1200,
        height: 800,
      },
      {
        type: 'image',
        src: '/media/pxp-plate.png',
        alt: 'Token surprisal readout plate',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#DCEBFF',
      headerBg: '#0B1221',
      headerInk: '#FFAE00',
      textInk: '#0B1221',
      accent: '#1D4ED8',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#1B1A1F',
      headerBg: '#0B0B0D',
      headerInk: '#FFD15C',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
    details: {
      year: '2026',
      role: 'Author · Browser ML Engineering',
      architecture: 'Runs client-side WebAssembly/ONNX inference via Xenova/distilgpt2 without backend proxy calls.',
      deliverables: ['Perplexity Scorer', 'Next-Token Logit Inspector', 'Zero-Server Client UI'],
    },
  },
  {
    slug: 'construct',
    code: 'SHD',
    title: 'Construct (ShieldStaff)',
    clientOrScope: 'Security & Compliance Copilot · TypeScript',
    summary:
      'Evidence-first document intelligence platform and conversational copilot for security questionnaires, contract risk triage, and compliance audits (AST ingestion + 7-agent verification pipeline).',
    tags: ['TYPESCRIPT', 'AST INGESTION', 'AUDIT COPILOT', 'AGENTS'],
    repoUrl: 'https://github.com/ayujha-dev/Construct',
    liveUrl: 'https://shieldstaff.vercel.app',
    featuredMedia: {
      type: 'image',
      src: '/media/shd-plate.png',
      alt: 'Construct ShieldStaff evidence verification interface plate',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'image',
        src: '/media/shd-plate.png',
        alt: 'Construct multi-agent audit surface',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#E3EEFF',
      headerBg: '#183E9E',
      headerInk: '#FFFFFF',
      textInk: '#0B1221',
      accent: '#183E9E',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#141418',
      headerBg: '#1B1A1F',
      headerInk: '#FFAE00',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
    details: {
      year: '2026',
      role: 'Builder · Document Pipeline & Frontend',
      architecture: 'AST-driven policy extraction paired with grounded citation tracing across questionnaires.',
      deliverables: ['Contract Risk Triage UI', 'Evidence Verification Pipeline', 'Vercel Production App'],
    },
  },
  {
    slug: 'llm-pipeline',
    code: 'LLM',
    title: 'llmPipeline',
    clientOrScope: 'Visualization Workbench · Vanilla JS',
    summary:
      'Zero-dependency interactive browser workbench visualizing BPE tokenization, 4D vector embedding, semantic similarity, and 3D spatial clustering.',
    tags: ['VANILLA JS', 'BPE TOKENS', '3D CLUSTERS', 'EMBEDDINGS'],
    repoUrl: 'https://github.com/ayujha-dev/llmPipeline',
    liveUrl: 'https://llmpipeline-chi.vercel.app',
    featuredMedia: {
      type: 'image',
      src: '/media/llm-plate.png',
      alt: 'llmPipeline vector clustering canvas',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'image',
        src: '/media/llm-plate.png',
        alt: 'llmPipeline embedding projection view',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#EBF3FF',
      headerBg: '#263B5E',
      headerInk: '#EBF3FF',
      textInk: '#0B1221',
      accent: '#1D4ED8',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#141418',
      headerBg: '#0B0B0D',
      headerInk: '#FFF7E6',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
    details: {
      year: '2026',
      role: 'Author · Visual Math & UI',
      architecture: 'Zero framework runtime; custom HTML/JS canvas geometry projecting multi-axis token neighbors.',
      deliverables: ['BPE Tokenizer Visualizer', '4D Vector Projection', 'Cosine Similarity Clusters'],
    },
  },
  {
    slug: 'askbot',
    code: 'BOT',
    title: 'AskBOT',
    clientOrScope: 'Desktop AI Chat · ES Modules · Pyodide',
    summary:
      'Zero-build client-side multi-provider AI desktop chat app with Brave Search grounding, Pyodide Python execution, and Groq parameter controls.',
    tags: ['ES MODULES', 'PYODIDE', 'GROQ', 'BRAVE SEARCH'],
    repoUrl: 'https://github.com/ayujha-dev/AskBOT',
    liveUrl: 'https://askbot-rust.vercel.app',
    featuredMedia: {
      type: 'image',
      src: '/media/bot-plate.png',
      alt: 'AskBOT multi-provider client workbench plate',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'image',
        src: '/media/bot-plate.png',
        alt: 'AskBOT multi-provider chat interface',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#D6E7FF',
      headerBg: '#183E9E',
      headerInk: '#FFFFFF',
      textInk: '#0B1221',
      accent: '#183E9E',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#1B1A1F',
      headerBg: '#FFAE00',
      headerInk: '#0B0B0D',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
    details: {
      year: '2026',
      role: 'Author · Pure ESM Client App',
      architecture: 'Direct browser ES modules executing Python kernels via Pyodide alongside configurable LLM inference.',
      deliverables: ['Zero-Build Chat Runtime', 'Pyodide Python Sandbox', 'Search-Grounded Prompt UI'],
    },
  },
  {
    slug: 'syslog-summary-maker',
    code: 'LOG',
    title: 'syslog-summary-maker',
    clientOrScope: 'CLI Utility · Python',
    summary: 'Terminal-first system log summarization tool designed for fast incident triage.',
    tags: ['PYTHON', 'CLI TOOL', 'LOG TRIAGE'],
    repoUrl: 'https://github.com/ayujha-dev/syslog-summary-maker',
    featuredMedia: {
      type: 'image',
      src: '/media/log-plate.png',
      alt: 'syslog-summary-maker CLI summary output',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'image',
        src: '/media/log-plate.png',
        alt: 'syslog-summary-maker terminal pipeline preview',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#E8F0FC',
      headerBg: '#0B1221',
      headerInk: '#D6E7FF',
      textInk: '#0B1221',
      accent: '#1D4ED8',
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
      year: '2025',
      role: 'Author · Python CLI',
      architecture: 'Stream-parsing Python CLI distilling noisy syslog streams into actionable summary blocks.',
      deliverables: ['Terminal Log Parser', 'Severity Aggregation'],
    },
  },
  {
    slug: 'sdc-entry-hackathon',
    code: 'SDC',
    title: 'SDC-entryHackathon',
    clientOrScope: 'Hackathon Build · JavaScript',
    summary: 'Hackathon entry web application deployed for rapid product demonstration.',
    tags: ['JAVASCRIPT', 'HACKATHON', 'WEB APP'],
    repoUrl: 'https://github.com/ayujha-dev/SDC-entryHackathon',
    liveUrl: 'https://sdc-entry-hackathon.vercel.app',
    featuredMedia: {
      type: 'image',
      src: '/media/sdc-plate.png',
      alt: 'SDC-entryHackathon web app visual plate',
      width: 1200,
      height: 800,
    },
    gallery: [
      {
        type: 'image',
        src: '/media/sdc-plate.png',
        alt: 'SDC hackathon web prototype screen',
        width: 1200,
        height: 800,
      },
    ],
    normalColors: {
      cardBg: '#FFEFC7',
      headerBg: '#FFAE00',
      headerInk: '#0B1221',
      textInk: '#0B1221',
      accent: '#0B1221',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#1B1A1F',
      headerBg: '#FFAE00',
      headerInk: '#0B0B0D',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
    details: {
      year: '2025',
      role: 'Builder · Hackathon Prototype',
      architecture: 'Focused JavaScript UI shipped under timed hackathon constraints.',
      deliverables: ['Live Vercel Prototype'],
    },
  },
];

export const STACK_AND_CRAFT: StackCraftItem[] = [
  {
    code: 'LNG',
    category: 'CORE STACK',
    title: 'Languages',
    description: 'Strict typing, modular browser state, and clean semantic foundations.',
    items: ['TypeScript', 'JavaScript (ES6+)', 'Python', 'HTML5 & CSS3'],
    footerTag: 'SRC → SYS',
    normalColors: {
      cardBg: '#EBF3FF',
      headerBg: '#0B1221',
      headerInk: '#FFAE00',
      textInk: '#0B1221',
      accent: '#1D4ED8',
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
  },
  {
    code: 'AI',
    category: 'APPLIED AI',
    title: 'Frameworks & AI',
    description: 'Client-side model execution and calm multi-provider interfaces.',
    items: ['React & Next.js', 'Flutter', 'Transformers.js', 'Local LLM Runners'],
    footerTag: 'MOD → APP',
    normalColors: {
      cardBg: '#DCEBFF',
      headerBg: '#183E9E',
      headerInk: '#FFFFFF',
      textInk: '#0B1221',
      accent: '#183E9E',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#1B1A1F',
      headerBg: '#FFAE00',
      headerInk: '#0B0B0D',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
  },
  {
    code: 'CLI',
    category: 'WORKFLOW',
    title: 'Workflow & CLI',
    description: 'Reproducible shell workflows, git discipline, and video/frame automation.',
    items: ['Git & GitHub', 'Zsh / Bash', 'FFmpeg Pipelines', 'Terminal Tooling'],
    footerTag: 'CMD → PIP',
    normalColors: {
      cardBg: '#F3F7FF',
      headerBg: '#263B5E',
      headerInk: '#FFFFFF',
      textInk: '#0B1221',
      accent: '#183E9E',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#141418',
      headerBg: '#1B1A1F',
      headerInk: '#FFD15C',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
  },
  {
    code: 'DSN',
    category: 'CRAFT',
    title: 'Design Focus',
    description: 'Zero-bloat surfaces inspired by architectural zines and modern tools.',
    items: ['Minimalist UI', 'Editorial Type', 'Glass & Scrims', 'Systems Design'],
    footerTag: 'TYP → UX',
    normalColors: {
      cardBg: '#BED8FF',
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
  },
  {
    code: 'BLK',
    category: 'STUDIO',
    title: 'BL4NK Studio',
    description: 'Co-building fast software utilities, interactive web apps, and hackathon ships.',
    items: ['Team Builds', 'Rapid Utilities', 'Interactive Apps', 'Hackathons'],
    footerTag: 'IDE → SHP',
    normalColors: {
      cardBg: '#FFEFC7',
      headerBg: '#FFAE00',
      headerInk: '#0B1221',
      textInk: '#0B1221',
      accent: '#0B1221',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#141418',
      headerBg: '#FFAE00',
      headerInk: '#0B0B0D',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
  },
  {
    code: 'OFF',
    category: 'PERSONAL',
    title: 'Beyond Terminal',
    description: 'Precision patterns across games, physical mechanics, and media capture.',
    items: ['Sekiro (#98 Run)', 'Chess Positions', 'Metal Beyblades', 'Frame-Exact FFmpeg'],
    footerTag: 'AFK → LAB',
    normalColors: {
      cardBg: '#E3EEFF',
      headerBg: '#183E9E',
      headerInk: '#FFFFFF',
      textInk: '#0B1221',
      accent: '#183E9E',
      border: '#0B1221',
    },
    goldColors: {
      cardBg: '#1B1A1F',
      headerBg: '#0B0B0D',
      headerInk: '#FFD15C',
      textInk: '#FFF7E6',
      accent: '#FFAE00',
      border: '#FFAE00',
    },
  },
];

export const ABOUT_DATA = {
  heading: 'ABOUT',
  badge: 'NST · ADYPU PUNE',
  bioParagraphs: [
    'Self-taught since 8th grade after discovering how software works on YouTube—starting with HTML & CSS and spending 3+ years focused on clean typography, intentional layouts, and zero-bloat front-end engineering.',
    '1st-Year B.Tech CSE (AI) student in Pune building browser-first AI inspection tools and lightweight utilities alongside my team BL4NK.',
  ],
  beyondTerminal: [
    'Playing Sekiro: Shadows Die Twice (#98 post-launch global speedrun)',
    'Studying tactical chess positions',
    'Collecting classic metal Beyblades',
    'Cutting frame-accurate animations with FFmpeg',
  ],
  tickerItems: [
    'TYPESCRIPT',
    'REACT',
    'TRANSFORMERS.JS',
    'LOCAL LLM RUNNERS',
    'BL4NK',
    'FFMPEG',
    'ZERO-BLOAT UI',
  ],
};

export const LAB_EXPERIMENTS: LabExperiment[] = [
  {
    slug: 'perplexity-explorer',
    code: 'EXP 01',
    title: 'Perplexity Explorer',
    category: 'BROWSER NLP',
    year: '2026',
    summary: 'Client-side Xenova/distilgpt2 token probability & perplexity visualizer in TypeScript.',
    media: {
      type: 'video',
      src: '/media/pxp-loop.mp4',
      poster: '/media/pxp-plate.png',
      alt: 'Perplexity Explorer live token inference capture',
      width: 1200,
      height: 800,
    },
    notes: [
      'Executes causal DistilGPT-2 next-token inference completely client-side via WebAssembly/ONNX runtime.',
      'Visualizes log-likelihood surprisal per token inline so unnatural completions stand out immediately.',
      'Deployed live on Vercel without any backend inference key exposure.',
    ],
    snippet: 'const out = await model(inputIds); // softmax -> exp(-mean log P)',
    repoUrl: 'https://github.com/ayujha-dev/Perplexity-Xplorer',
    liveUrl: 'https://perplexity-xplorer.vercel.app',
  },
  {
    slug: 'llm-pipeline',
    code: 'EXP 02',
    title: 'llmPipeline Vector Workbench',
    category: 'SPATIAL EMBEDDINGS',
    year: '2026',
    summary: 'Interactive browser sandbox projecting BPE tokens and semantic embeddings into 3D space.',
    media: {
      type: 'image',
      src: '/media/llm-plate.png',
      alt: '3D vector embedding clusters in llmPipeline',
      width: 1200,
      height: 800,
    },
    notes: [
      'Demonstrates subword tokenization boundaries in real time before projection.',
      'Computes pairwise cosine similarity across semantic concepts with zero external charting bloat.',
      'Hosted on Vercel as a zero-dependency vanilla web build.',
    ],
    snippet: 'cosSim(a, b) = dot(a, b) / (norm(a) * norm(b)); // spatial cluster projection',
    repoUrl: 'https://github.com/ayujha-dev/llmPipeline',
    liveUrl: 'https://llmpipeline-chi.vercel.app',
  },
  {
    slug: 'ffmpeg-cli-motion',
    code: 'EXP 03',
    title: 'FFmpeg CLI Motion Pipeline',
    category: 'MEDIA TOOLING',
    year: '2026',
    summary: 'Deterministic Zsh & FFmpeg pipelines for frame-accurate UI captures and looping showcase clips.',
    media: {
      type: 'video',
      src: '/media/bl4nk-loop.mp4',
      poster: '/media/bl4nk-plate.png',
      alt: 'FFmpeg encoded showcase video loop',
      width: 1200,
      height: 800,
    },
    notes: [
      'Replaces heavy timeline GUI editors with reproducible single-command FFmpeg filtergraphs.',
      'Produces fast-start muted MP4 clips tuned for WebGL VideoTexture binding.',
      'Inspects frame pacing at exact 60fps timestamps across animations.',
    ],
    snippet: 'ffmpeg -y -i raw.mov -vf "fps=60,scale=1200:-1:flags=lanczos" -an -movflags +faststart out.mp4',
  },
  {
    slug: 'askbot-pyodide',
    code: 'EXP 04',
    title: 'AskBOT Zero-Build Client Runtime',
    category: 'AI WORKBENCH',
    year: '2026',
    summary: 'Pure ES-module AI chat desktop pairing Groq controls, Brave Search grounding, and in-browser Pyodide Python.',
    media: {
      type: 'image',
      src: '/media/bot-plate.png',
      alt: 'AskBOT multi-provider client workbench',
      width: 1200,
      height: 800,
    },
    notes: [
      'Ships without a bundler step using native browser ES module imports.',
      'Runs isolated Python snippets inside WebAssembly via Pyodide alongside API-grounded responses.',
      'Maintains transparent token & parameter visibility directly in the message tray.',
    ],
    snippet: 'const py = await loadPyodide(); const res = await py.runPythonAsync(userSnippet);',
    repoUrl: 'https://github.com/ayujha-dev/AskBOT',
    liveUrl: 'https://askbot-rust.vercel.app',
  },
];
