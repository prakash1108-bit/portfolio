/*
 * Single source of truth for everything the site says.
 *
 * Content and presentation are now separated: no section component owns its
 * own copy. Every fact here was carried over verbatim from the previous
 * implementation — nothing is invented. Metrics, clients, technologies and
 * responsibilities are all real.
 */

export const PROFILE = {
  name: 'Prakash Mansuriya',
  role: 'Software Engineer',
  location: 'Rajkot, India',
  timezone: 'Asia/Kolkata',
  email: 'prakashmansuriya.pm@gmail.com',
  github: 'https://github.com/prakash1108-bit',
  linkedin: 'https://linkedin.com/in/prakash-mansuriya-88a31b205',
  /** The one-line thesis. Set at t-hero in section 000. */
  statement: 'I build the retrieval layer that keeps AI honest.',
  live: {
    label: 'Building an in-product RAG assistant for an enterprise knowledge platform',
    detail: 'pgvector semantic search · cosine-distance gating · NestJS',
  },
} as const;

export const SECTIONS = [
  { id: 'index', no: '000', label: 'Index' },
  { id: 'signal', no: '001', label: 'Signal' },
  { id: 'topology', no: '002', label: 'Topology' },
  { id: 'retrieval', no: '003', label: 'Retrieval' },
  { id: 'ledger', no: '004', label: 'Ledger' },
  { id: 'trajectory', no: '005', label: 'Trajectory' },
  { id: 'method', no: '006', label: 'Method' },
  { id: 'query', no: '007', label: 'Query' },
] as const;

export type SectionId = (typeof SECTIONS)[number]['id'];

/* ── 001 / SIGNAL ─────────────────────────────────────────────
   Three statements, each with the original paragraph as its
   margin annotation. The prose is his, close to verbatim.
   ───────────────────────────────────────────────────────────── */

export const STATEMENTS = [
  {
    id: 's1',
    display: 'I’d rather ship the boring thing that works than the clever thing that impresses other engineers.',
    annotation:
      'I gravitated to the backend early on because that’s where the real decisions live — data models, the queries that either fly or crawl, the quiet reliability of an API that just doesn’t break.',
  },
  {
    id: 's2',
    display: 'The hardest part of any application is the data model.',
    annotation:
      'I spent my first years shipping full-stack Laravel applications end-to-end. You learn fast when there’s no one else to hand the bug to. I write React and TypeScript because typed components make a UI something you can change six months later without holding your breath.',
  },
  {
    id: 's3',
    display: 'Getting a model to say “I don’t know” instead of inventing an answer.',
    annotation:
      'Lately my focus has shifted deeply into AI and retrieval. Beyond the hype of LLMs, the actual engineering challenge is context: embeddings, vector search, and getting a model to answer strictly from your data. Building the retrieval pipeline behind a production RAG assistant is the most fun I’ve had engineering in years.',
  },
] as const;

/** Four ticks on the orbit ring, not four cards. */
export const PRINCIPLES = [
  {
    id: '01',
    title: 'Systems',
    description:
      'Software is only useful if it runs. I prefer boring, predictable architectures over trendy frameworks that break in production.',
  },
  {
    id: '02',
    title: 'Data',
    description:
      'The hardest part of any application is the data model. If the schema is wrong, no amount of frontend polish can save the product.',
  },
  {
    id: '03',
    title: 'Retrieval',
    description:
      'LLMs are only as smart as the context you provide. Building a reliable vector search pipeline is engineering, not magic.',
  },
  {
    id: '04',
    title: 'Reliability',
    description:
      'I assume things will fail. Designing for graceful degradation and writing tests isn’t an afterthought, it’s the job.',
  },
] as const;

/* ── 002 / TOPOLOGY ───────────────────────────────────────────
   The real stack graph. `related` edges drive the drawn
   connections; `tier` drives node size. Unchanged data — only
   its presentation is new.
   ───────────────────────────────────────────────────────────── */

export type Tier = 'core' | 'working' | 'supporting';

export interface TechNode {
  id: string;
  name: string;
  tier: Tier;
  role: string;
  related: string[];
}

export interface Layer {
  id: string;
  title: string;
  nodes: TechNode[];
}

export const TOPOLOGY: Layer[] = [
  {
    id: 'frontend',
    title: 'Interfaces',
    nodes: [
      { id: 'react', name: 'React', tier: 'working', role: 'Component-driven frontends and SPAs', related: ['typescript', 'tailwind'] },
      { id: 'typescript', name: 'TypeScript', tier: 'working', role: 'Type-safe interface contracts', related: ['react', 'nestjs'] },
      { id: 'tailwind', name: 'Tailwind CSS', tier: 'working', role: 'Utility-first styling systems', related: ['react'] },
    ],
  },
  {
    id: 'ai',
    title: 'Retrieval & AI',
    nodes: [
      { id: 'rag', name: 'RAG Pipelines', tier: 'working', role: 'Context-augmented generation workflows', related: ['pgvector', 'qdrant', 'openai'] },
      { id: 'openai', name: 'LLM APIs', tier: 'working', role: 'Reasoning and synthesis engines', related: ['rag'] },
    ],
  },
  {
    id: 'backend',
    title: 'Core Backend',
    nodes: [
      { id: 'laravel', name: 'Laravel', tier: 'core', role: 'Primary monolith and robust REST APIs', related: ['php', 'mysql', 'postgres'] },
      { id: 'php', name: 'PHP', tier: 'core', role: 'Business logic and deep application architecture', related: ['laravel'] },
      { id: 'nestjs', name: 'NestJS', tier: 'working', role: 'Scalable Node.js microservices', related: ['typescript', 'postgres'] },
    ],
  },
  {
    id: 'data',
    title: 'Data Layer',
    nodes: [
      { id: 'mysql', name: 'MySQL', tier: 'core', role: 'Primary relational data storage', related: ['laravel'] },
      { id: 'postgres', name: 'PostgreSQL', tier: 'working', role: 'Advanced relational schemas and text search', related: ['pgvector', 'nestjs'] },
      { id: 'pgvector', name: 'pgvector', tier: 'working', role: 'High-dimensional vector storage for semantic search', related: ['postgres', 'rag'] },
      { id: 'qdrant', name: 'Qdrant', tier: 'working', role: 'Dedicated high-performance vector DB', related: ['rag'] },
    ],
  },
  {
    id: 'infra',
    title: 'Infrastructure',
    nodes: [
      { id: 'git', name: 'Git', tier: 'core', role: 'Version control and CI/CD triggers', related: [] },
      { id: 'docker', name: 'Docker', tier: 'supporting', role: 'Containerized development environments', related: ['mysql', 'postgres'] },
      { id: 'postman', name: 'Postman', tier: 'working', role: 'API contract validation', related: ['laravel', 'nestjs'] },
    ],
  },
];

export const ALL_NODES: TechNode[] = TOPOLOGY.flatMap((l) => l.nodes);

/* ── 003 / RETRIEVAL ──────────────────────────────────────────
   The featured project, as a six-beat scrubbed sequence.
   Parameters below are the system's real values, confirmed.
   The employer is named — no NDA framing, consistent with the
   experience section.
   ───────────────────────────────────────────────────────────── */

export const FEATURED = {
  figure: 'FIG. 03',
  title: 'Enterprise AI Knowledge Platform',
  employer: 'Artisans Commerce Cloud',
  summary:
    'A full-stack SaaS knowledge base built to solve the hallucination problem by enforcing strict retrieval-augmented generation over corporate documents.',
  constraint:
    'Keyword search returns noise, but native LLMs confidently invent facts. The system required a vector pipeline that mathematically proves relevance before generating an answer.',
  tech: ['PostgreSQL', 'pgvector', 'React', 'NestJS', 'OpenAI'],
  params: {
    embedding: 'text-embedding-3-small',
    index: 'HNSW',
    metric: 'cosine distance',
    threshold: 0.78,
  },
} as const;

export interface Beat {
  id: string;
  no: string;
  title: string;
  caption: string;
  /** Scroll progress window this beat owns, normalized 0–1. */
  from: number;
  to: number;
}

export const BEATS: Beat[] = [
  {
    id: 'corpus',
    no: '01',
    title: 'Corpus',
    caption:
      'Company documents are chunked and embedded once, at ingest. Each chunk becomes a point in a high-dimensional space stored in PostgreSQL via pgvector, indexed with HNSW.',
    from: 0.0,
    to: 0.15,
  },
  {
    id: 'query',
    no: '02',
    title: 'Query',
    caption:
      'A user question arrives. It is not passed to the model. It is embedded first, with the same text-embedding-3-small model used at ingest — the two vectors must live in the same space to be comparable.',
    from: 0.15,
    to: 0.3,
  },
  {
    id: 'embed',
    no: '03',
    title: 'Search',
    caption:
      'Cosine distance is computed between the query vector and the corpus. This is arithmetic, not inference. Nothing has been generated yet.',
    from: 0.3,
    to: 0.45,
  },
  {
    id: 'gate',
    no: '04',
    title: 'Gate',
    caption:
      'The confidence gate. Chunks below a cosine similarity of 0.78 are discarded outright. This threshold is the entire safety mechanism — it decides what the model is even allowed to see.',
    from: 0.45,
    to: 0.62,
  },
  {
    id: 'synthesize',
    no: '05',
    title: 'Synthesize',
    caption:
      'Only the surviving chunks are passed as context. The model is instructed to answer from that context alone, and the sources are returned alongside the answer so a human can verify it.',
    from: 0.62,
    to: 0.82,
  },
  {
    id: 'reject',
    no: '06',
    title: 'Reject',
    caption:
      'The case that matters. When a question has no supporting context, nothing clears the gate — and the correct answer is to say so. A system that cannot refuse is not a retrieval system.',
    from: 0.82,
    to: 1.0,
  },
];

export const DEMO = {
  query: 'What is the refund window for enterprise plans?',
  passed: 6,
  scanned: 2431,
  answer:
    'Enterprise plans carry a 30-day refund window from the invoice date, subject to the terms in the master agreement.',
  sources: ['billing-policy.md #4', 'msa-v3.pdf #11', 'enterprise-faq.md #2'],
  rejectQuery: 'Who won the 2019 league final?',
  rejectAnswer: 'I don’t know.',
  rejectNote: 'No chunk cleared the 0.78 threshold. Nothing was sent to the model.',
} as const;

/* ── 004 / LEDGER ─────────────────────────────────────────────
   Three real projects. No screenshots exist and no links were
   available, so each gets a generated glyph rather than a
   fabricated UI mockup.
   ───────────────────────────────────────────────────────────── */

export interface Project {
  id: string;
  no: string;
  title: string;
  role: string;
  context: string;
  blurb: string;
  tech: string[];
  /** Seed for the procedural glyph drawn on hover. */
  seed: number;
}

export const PROJECTS: Project[] = [
  {
    id: 'blogpilot',
    no: '04.1',
    title: 'BlogPilot AI',
    role: 'Full-Stack Engineer',
    context: 'Content Platform',
    blurb:
      'A blogging platform integrating AI-assisted drafting directly into the editorial workflow. Owned end-to-end from database schema to production deployment.',
    tech: ['Laravel', 'MySQL', 'LLM Integration', 'Bootstrap'],
    seed: 17,
  },
  {
    id: 'popsugar',
    no: '04.2',
    title: 'PopSugar Social',
    role: 'Backend & Frontend',
    context: 'Social Network',
    blurb:
      'A Facebook-style application with feeds, user profiles and AJAX-driven interactions, optimised to feel real-time without websocket overhead.',
    tech: ['Laravel', 'MySQL', 'jQuery', 'AJAX'],
    seed: 43,
  },
  {
    id: 'eventhq',
    no: '04.3',
    title: 'EventHQ API',
    role: 'API Architect',
    context: 'Mobile Backend',
    blurb:
      'A RESTful API powering a companion mobile application for event creation, scheduling and attendee lifecycle management.',
    tech: ['Laravel', 'REST API', 'MySQL', 'Token Auth'],
    seed: 71,
  },
];

/* ── 005 / TRAJECTORY ─────────────────────────────────────────
   Chronological, earliest first — the section reads as a drift
   from fundamentals toward retrieval, which is the actual shape
   of the career.
   ───────────────────────────────────────────────────────────── */

export interface Role {
  id: string;
  year: string;
  period: string;
  role: string;
  company: string;
  location: string;
  phase: string;
  description: string;
  tech: string[];
  current?: boolean;
  /** 0 = frontend/fundamentals end of the field, 1 = data/vector end. */
  drift: number;
}

export const TRAJECTORY: Role[] = [
  {
    id: 'education',
    year: '2018',
    period: '2018 — 2021',
    role: 'BCA (IT)',
    company: 'Harivandana College',
    location: 'Rajkot, India',
    phase: 'Fundamentals',
    description:
      'The degree taught me the fundamentals — but honestly, most of what I use every day I learned by breaking things after class and figuring out how to fix them in the real world.',
    tech: [],
    drift: 0,
  },
  {
    id: 'thirstydevs',
    year: '2022',
    period: '2022 — 2024',
    role: 'Web Developer',
    company: 'thirstyDevs infotech',
    location: 'Rajkot, India',
    phase: 'Full-stack development',
    description:
      'Independently built three applications end-to-end: an event platform with a mobile API, a social application (PopSugar), and an AI content generation platform (BlogPilot). Owned database schema through to deployment.',
    tech: ['Laravel', 'MySQL', 'jQuery', 'AJAX'],
    drift: 0.25,
  },
  {
    id: 'encircle',
    year: '2024',
    period: '2024',
    role: 'Web Developer',
    company: 'Encircle Technologies Pvt. Ltd.',
    location: 'Rajkot, India',
    phase: 'Full-stack development',
    description:
      'Maintained and enhanced a production Laravel rental-property platform. Built HRMS features and API integrations on a Node.js and React stack, extending internal tooling relied upon daily by the operations team.',
    tech: ['Laravel', 'Node.js', 'React', 'MySQL'],
    drift: 0.5,
  },
  {
    id: '7technosoft',
    year: '2024',
    period: '2024 — 2025',
    role: 'Web Developer',
    company: '7Technosoft Solutions',
    location: 'Rajkot, India',
    phase: 'Backend & APIs',
    description:
      'Built secure RESTful APIs, optimised MySQL queries, wired up third-party integrations for e-commerce stores, and developed a Student Help Desk connecting students with administrators across the system.',
    tech: ['MySQL', 'REST APIs', 'jQuery/AJAX'],
    drift: 0.75,
  },
  {
    id: 'artisans',
    year: '2025',
    period: '2025 — Present',
    role: 'Software Engineer',
    company: 'Artisans Commerce Cloud',
    location: 'Rajkot, India',
    phase: 'AI & retrieval systems',
    current: true,
    description:
      'Led a UI/UX modernisation in React and TypeScript, and built the semantic search and retrieval pipeline behind an in-product RAG assistant. The system enforces strict grounding, so the assistant only answers from verified context rather than hallucinating.',
    tech: ['React', 'TypeScript', 'NestJS', 'PostgreSQL', 'pgvector', 'LLM APIs'],
    drift: 1,
  },
];

/* ── 006 / METHOD ─────────────────────────────────────────────
   Five gates along a channel. VALIDATE is the only one that
   rejects — consistent with beat 06 of section 003.
   ───────────────────────────────────────────────────────────── */

export const METHOD = [
  {
    id: '01',
    title: 'Understand',
    rejects: false,
    description:
      'Every reliable system starts by defining the strict constraints. Whether mapping an e-commerce integration or identifying why an LLM hallucinates, I isolate the core engineering problem before writing any code.',
  },
  {
    id: '02',
    title: 'Architect',
    rejects: false,
    description:
      'I design from the data layer outward. If the database schema or the vector embedding strategy is flawed, no amount of frontend polish can save the application.',
  },
  {
    id: '03',
    title: 'Build',
    rejects: false,
    description:
      'Implementing the core logic. I prefer writing boring, typed, predictable code in Laravel or NestJS that a team can maintain six months from now without holding their breath.',
  },
  {
    id: '04',
    title: 'Validate',
    rejects: true,
    description:
      'Enforcing reliability. For my RAG systems this means strict cosine-distance threshold gating, to mathematically prove relevance before passing context to an LLM.',
  },
  {
    id: '05',
    title: 'Refine',
    rejects: false,
    description:
      'Optimising the final experience. Delivering instant-feeling UI interactions via React or AJAX, and ensuring the deployment pipeline stays rock-solid for real users.',
  },
] as const;

export const WEB3FORMS_KEY = '9d2ee64f-ccfe-492c-b7ed-9f4955285ea2';
