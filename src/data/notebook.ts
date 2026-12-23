/**
 * Single source of truth for James Geri's Composition Notebook portfolio.
 *
 * To replace placeholder content with James's real details, edit the fields below.
 * To replace a project's placeholder diagram with a real screenshot or photo,
 * drop the image in `public/` and set `imageUrl: '/my-project.png'` + `imageAlt`.
 */

export type ExhibitKind = 'valuation' | 'fieldnote' | 'monograph';

export interface LedgerPair {
  label: string;
  value: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectItem {
  id: string;
  hash: string;
  indexLabel: string;
  leftPageNumber: string;
  rightPageNumber: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  scope: string;
  status: string;
  summary: string[];
  highlights: string[];
  exhibitCaption: string;
  exhibitKind: ExhibitKind;
  /** Optional real image path in /public (e.g. '/project-1.png'). Falls back to editorial SVG diagram when omitted. */
  imageUrl?: string;
  imageAlt?: string;
  metrics: LedgerPair[];
  marginNote: string;
  links: ProjectLink[];
}

export interface ExperienceEntry {
  period: string;
  role: string;
  organization: string;
  note: string;
}

export interface ToolkitGroup {
  category: string;
  items: string[];
}

export interface ContactLink {
  label: string;
  display: string;
  href: string;
}

export interface NotebookContent {
  siteTitle: string;
  domain: string;
  cover: {
    headerLabel: string;
    name: string;
    subtitle: string;
    edition: string;
    openPrompt: string;
  };
  insideCover: {
    heading: string;
    serial: string;
    quickReference: LedgerPair[];
    colophonNote: string;
  };
  about: {
    pageNumber: string;
    sectionLabel: string;
    heading: string;
    tagline: string;
    paragraphs: string[];
    ledger: LedgerPair[];
    marginNote: string;
  };
  projects: ProjectItem[];
  experience: {
    leftPageNumber: string;
    rightPageNumber: string;
    sectionLabel: string;
    heading: string;
    intro: string;
    entries: ExperienceEntry[];
    rightSectionLabel: string;
    toolkitHeading: string;
    toolkit: ToolkitGroup[];
    principlesHeading: string;
    principles: string[];
    marginNote: string;
  };
  contact: {
    pageNumber: string;
    sectionLabel: string;
    heading: string;
    intro: string;
    email: string;
    location: string;
    links: ContactLink[];
    closingNote: string;
    signature: string;
  };
  insideBackCover: {
    heading: string;
    serial: string;
    specs: LedgerPair[];
    note: string;
  };
  backCover: {
    editionMark: string;
    domain: string;
    colophon: string;
  };
}

export const NOTEBOOK_CONTENT: NotebookContent = {
  siteTitle: 'James Geri — Notebook & Selected Work',
  domain: 'james.geri.io',
  cover: {
    headerLabel: 'COMPOSITION',
    name: 'James Geri',
    subtitle: 'Notes, Projects & Selected Work',
    edition: 'Vol. I  ·  james.geri.io',
    openPrompt: 'Open notebook',
  },
  insideCover: {
    heading: 'Index & Contents',
    serial: 'NO. 01 · COLLEGE RULED · VOL. I',
    quickReference: [
      { label: 'Background', value: 'Finance & Analysis' },
      { label: 'Focus', value: 'Projects, Systems & Strategy' },
      { label: 'Location', value: 'Los Angeles, CA' },
      { label: 'Edition', value: '2027' },
    ],
    colophonNote:
      'A working composition notebook of background notes, selected projects, and open threads.',
  },
  about: {
    pageNumber: '01',
    sectionLabel: '01 / PROFILE',
    heading: 'James Geri',
    tagline: 'Finance roots, builder instincts, and a bias for clear models.',
    paragraphs: [I'm a finance and operations professional based in Los Angeles with over nine years of experience across financial planning, business analysis, and operations. My background spans public accounting and the consumer brand space, where I've worked closely with leadership to manage financial performance, improve operations, and support business growth.',
                 'I enjoy working at the intersection of finance and strategy, using data and financial insights to solve problems, identify opportunities, and help businesses make better decisions. I'm particularly interested in investing, tech, and building businesses.',
      'This notebook holds a concise set of representative projects, career notes, and ways to reach me. Every section is a living draft meant to stay clear, useful, and easy to flip through.',
    ],
    ledger: [
      { label: 'Background', value: 'Finance, valuation & quantitative analysis' },
      { label: 'Interests', value: 'Capital allocation, decision tools, craft' },
      { label: 'Current', value: 'Exploring new projects & collaborations' },
    ],
    marginNote: 'Always glad to compare notes.',
  },
  projects: [
    {
      id: 'project-1',
      hash: 'work-1',
      indexLabel: '02 / SELECTED WORK · I',
      leftPageNumber: '02',
      rightPageNumber: '03',
      title: 'Meridian Scenario Ledger',
      subtitle: 'Structured sensitivity & cash-flow modeling workspace [Placeholder]',
      year: '2026',
      role: 'Creator & Analyst',
      scope: 'Financial Modeling · Tooling',
      status: 'Working Prototype',
      summary: [
        'Placeholder project writeup — designed to replace fragile multi-tab spreadsheets with a transparent, versioned ledger for stress-testing operating assumptions across base, downside, and upside cases.',
        'Focused on auditability: every derived metric traces directly back to its underlying driver so a reviewer can inspect a thesis in minutes instead of untangling nested cell formulas.',
      ],
      highlights: [
        'Side-by-side scenario diffs with automatic variance attribution.',
        'Deterministic calculation sheet paired with crisp executive notes.',
        'Built for rapid sensitivity checks during diligence and planning.',
      ],
      exhibitCaption: 'FIG. 1.1 — DRIVER TREE & SCENARIO CURVE (PLACEHOLDER)',
      exhibitKind: 'valuation',
      metrics: [
        { label: 'Domain', value: 'Valuation & Diligence' },
        { label: 'Horizon', value: '12-Quarter Model' },
        { label: 'Format', value: 'Interactive Ledger' },
      ],
      marginNote: 'Audit trail first, polish second.',
      links: [
        { label: 'Next Project', href: '#work-2' },
        { label: 'Ask About This', href: '#contact' },
      ],
    },
    {
      id: 'project-2',
      hash: 'work-2',
      indexLabel: '03 / SELECTED WORK · II',
      leftPageNumber: '04',
      rightPageNumber: '05',
      title: 'Fieldnote Decision Journal',
      subtitle: 'Lightweight system for logging theses, bets & post-mortems [Placeholder]',
      year: '2025',
      role: 'Design & Product',
      scope: 'Product · Workflow',
      status: 'Case Study',
      summary: [
        'Placeholder project writeup — sound judgment compounds when reasoning is recorded before outcomes arrive. This concept pairs a crisp decision memo card with scheduled look-back prompts.',
        'Structured around a two-minute capture loop so writing down base rates, key risks, and disconfirming signals stays effortless rather than bureaucratic.',
      ],
      highlights: [
        'Pre-mortem cards locking initial thesis assumptions with timestamps.',
        'Quarterly calibration ledger comparing confidence bands to results.',
        'Quiet, keyboard-first reading experience inspired by paper notebooks.',
      ],
      exhibitCaption: 'FIG. 2.1 — MEMO WORKFLOW & REVIEW LOOP (PLACEHOLDER)',
      exhibitKind: 'fieldnote',
      metrics: [
        { label: 'Cadence', value: 'Quarterly Reviews' },
        { label: 'Flow', value: 'Thesis → Signal → Outcome' },
        { label: 'Status', value: 'Draft Blueprint' },
      ],
      marginNote: 'Write the thesis before the tape moves.',
      links: [
        { label: 'Next Project', href: '#work-3' },
        { label: 'Discuss Idea', href: '#contact' },
      ],
    },
    {
      id: 'project-3',
      hash: 'work-3',
      indexLabel: '04 / SELECTED WORK · III',
      leftPageNumber: '06',
      rightPageNumber: '07',
      title: 'Sector Structure Monograph',
      subtitle: 'Independent research & visual teardown series [Placeholder]',
      year: '2025',
      role: 'Research & Writing',
      scope: 'Analysis · Editorial',
      status: 'Published Notes',
      summary: [
        'Placeholder project writeup — a collection of concise industry notes examining unit economics, pricing power, and capital efficiency across overlooked niche businesses.',
        'Each brief distills filings and primary conversations into a single visual spread: capital cycle, margin structure, and the handful of variables that genuinely govern durability.',
      ],
      highlights: [
        'Normalized financial comparisons across peer operating cohorts.',
        'Annotated capital-allocation timelines across full market cycles.',
        'Written in plain English without unnecessary jargon.',
      ],
      exhibitCaption: 'FIG. 3.1 — COHORT MARGIN & ROIC PROFILE (PLACEHOLDER)',
      exhibitKind: 'monograph',
      metrics: [
        { label: 'Format', value: 'Long-Form Briefs' },
        { label: 'Lens', value: 'Unit Economics & Moat' },
        { label: 'Archive', value: '3 Sample Notes' },
      ],
      marginNote: 'Clear tables beat busy decks.',
      links: [
        { label: 'Career Ledger', href: '#experience' },
        { label: 'Request Archive', href: '#contact' },
      ],
    },
  ],
  experience: {
    leftPageNumber: '08',
    rightPageNumber: '09',
    sectionLabel: '05 / CAREER LEDGER',
    heading: 'Experience & Education',
    intro:
      'Placeholder register of roles and academic background — structured like a quiet working ledger.',
    entries: [
      {
        period: '2024 — Present',
        role: 'Independent Projects & Advisory',
        organization: 'Selected Work [Placeholder]',
        note: 'Building analytical tools, research briefs, and early-stage product experiments.',
      },
      {
        period: '2021 — 2024',
        role: 'Finance & Strategy',
        organization: 'Firm / Company Name [Placeholder]',
        note: 'Financial modeling, capital allocation analysis, and cross-functional diligence.',
      },
      {
        period: '2019 — 2021',
        role: 'Financial Analyst',
        organization: 'Previous Firm [Placeholder]',
        note: 'Forecasting, sector research, and institutional reporting across operating teams.',
      },
      {
        period: '2015 — 2019',
        role: 'B.S. in Finance & Economics',
        organization: 'University Name [Placeholder]',
        note: 'Focus on corporate finance, accounting fundamentals, and quantitative methods.',
      },
    ],
    rightSectionLabel: '05B / TOOLKIT & NOTES',
    toolkitHeading: 'Capabilities & Craft',
    toolkit: [
      {
        category: 'Finance',
        items: ['Three-Statement Modeling', 'Valuation', 'Unit Economics', 'Diligence'],
      },
      {
        category: 'Building',
        items: ['Product Scoping', 'Systems Thinking', 'Prototyping', 'Editorial Writing'],
      },
      {
        category: 'Tools',
        items: ['Excel / Sheets', 'SQL', 'Python', 'Web Fundamentals'],
      },
    ],
    principlesHeading: 'Working Principles',
    principles: [
      'Show the assumptions before arguing for the conclusion.',
      'Prefer durable, legible systems over clever complexity.',
      'Treat writing as a way of stress-testing what you actually know.',
    ],
    marginNote: 'Numbers tell a story; context checks the math.',
  },
  contact: {
    pageNumber: '10',
    sectionLabel: '06 / CORRESPONDENCE',
    heading: 'Get in touch',
    intro:
      'Always happy to hear from thoughtful people working on interesting financial, analytical, or product problems. Send a note anytime.',
    email: 'james@geri.io',
    location: 'Open to conversations & collaborations',
    links: [
      { label: 'Email', display: 'james@geri.io', href: 'mailto:james@geri.io' },
      { label: 'LinkedIn', display: 'linkedin.com/in/jamesgeri', href: 'https://linkedin.com' },
      { label: 'GitHub', display: 'github.com/jamesgeri', href: 'https://github.com' },
      { label: 'Web', display: 'james.geri.io', href: 'https://james.geri.io' },
    ],
    closingNote:
      'Placeholder links — swap in final email and profiles whenever ready.',
    signature: '— J. G.',
  },
  insideBackCover: {
    heading: 'Colophon & Notes',
    serial: 'EDITION 01 · JAMES.GERI.IO',
    specs: [
      { label: 'Binding', value: 'Sewn Marble Composition' },
      { label: 'Ruling', value: 'College · 25px Baseline' },
      { label: 'Typefaces', value: 'Newsreader, Jakarta, Plex Mono' },
      { label: 'Navigation', value: 'Click edges, drag corners, or ← →' },
    ],
    note: 'Designed as a tactile digital notebook — understated, legible, and meant to grow over time as new projects and notes are added.',
  },
  backCover: {
    editionMark: 'COMPOSITION BOOK  ·  VOL. I',
    domain: 'james.geri.io',
    colophon: 'Sewn binding · College ruled · Placeholder draft',
  },
};

export interface NavTab {
  id: string;
  label: string;
  spreadIndex: number;
  mobilePageIndex: number;
  color: string;
  hash: string;
}

export const SECTION_TABS: NavTab[] = [
  {
    id: 'cover',
    label: 'Cover',
    spreadIndex: 0,
    mobilePageIndex: 0,
    color: '#343A42',
    hash: 'cover',
  },
  {
    id: 'about',
    label: 'About',
    spreadIndex: 1,
    mobilePageIndex: 2,
    color: '#243B55',
    hash: 'about',
  },
  {
    id: 'work',
    label: 'Work',
    spreadIndex: 2,
    mobilePageIndex: 3,
    color: '#2C5946',
    hash: 'work-1',
  },
  {
    id: 'experience',
    label: 'Ledger',
    spreadIndex: 5,
    mobilePageIndex: 9,
    color: '#9C6D30',
    hash: 'experience',
  },
  {
    id: 'contact',
    label: 'Contact',
    spreadIndex: 6,
    mobilePageIndex: 11,
    color: '#7B3139',
    hash: 'contact',
  },
];

export const SPREAD_META = [
  { index: 0, hash: 'cover', title: 'Cover', label: 'Front Cover', announcement: 'Front cover of James Geri’s notebook' },
  { index: 1, hash: 'about', title: 'Contents & About', label: 'Pages 00–01', announcement: 'Spread 1: Index and About James Geri' },
  { index: 2, hash: 'work-1', title: 'Work I — Meridian Ledger', label: 'Pages 02–03', announcement: 'Spread 2: Project 1, Meridian Scenario Ledger' },
  { index: 3, hash: 'work-2', title: 'Work II — Fieldnote Journal', label: 'Pages 04–05', announcement: 'Spread 3: Project 2, Fieldnote Decision Journal' },
  { index: 4, hash: 'work-3', title: 'Work III — Sector Monograph', label: 'Pages 06–07', announcement: 'Spread 4: Project 3, Sector Structure Monograph' },
  { index: 5, hash: 'experience', title: 'Experience & Toolkit', label: 'Pages 08–09', announcement: 'Spread 5: Career Ledger and Capabilities' },
  { index: 6, hash: 'contact', title: 'Correspondence', label: 'Page 10 & Colophon', announcement: 'Spread 6: Correspondence and Colophon' },
  { index: 7, hash: 'back', title: 'Back Cover', label: 'Back Cover', announcement: 'Back cover of James Geri’s notebook' },
] as const;
