export type SkillCategory = 'All Skills' | 'SEO' | 'Analytics' | 'SEO Tools';

export interface SkillItem {
  id: string;
  symbol: string;
  indexNumber: string;
  name: string;
  category: Exclude<SkillCategory, 'All Skills'>;
  shortExplanation: string;
  expandedDetails: string[];
  accentColor: 'blue' | 'cyan' | 'emerald';
}

export interface ExpertiseItem {
  id: string;
  number: string;
  title: string;
  description: string;
  focusAreas: string[];
  tools: string[];
  accent: 'blue' | 'cyan' | 'emerald';
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  current?: boolean;
  highlights: string[];
}

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  explanation: string;
  workflowRole: string;
  accent: 'blue' | 'cyan' | 'emerald' | 'indigo';
}

export interface ProjectPlaceholder {
  id: string;
  slotLabel: string;
  title: string;
  websiteUrl: string;
  challenge: string;
  strategy: string;
  toolsUsed: string[];
  results: string;
  screenshotLabel: string;
}

export const NAV_ITEMS = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'expertise', label: 'Expertise', href: '#expertise' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'experience', label: 'Experience', href: '#experience' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const;

export const PROFILE = {
  fullName: 'Ali Muneeb Awan',
  initials: 'AMA',
  professionalTitle: 'Search Engine Optimization Executive',
  company: 'THE SOFT HUB Inc.',
  locationFull: 'Lahore, Punjab, Pakistan',
  locationShort: 'Lahore, Pakistan',
  experienceSince: 'September 2021 – Present',
  linkedinUrl: 'https://www.linkedin.com/in/ali-muneeb-awan/',
  heroLabel: 'SEO PROFESSIONAL · PAKISTAN',
  heroHeading: "Hi, I'm Ali Muneeb Awan",
  heroTagline:
    'Building stronger search visibility through strategic SEO and meaningful backlinks.',
  heroSupporting:
    'I help businesses improve their organic search visibility through link building, keyword research, and data-driven SEO strategies.',
  statusBadge: 'THE SOFT HUB Inc. · Lahore, Pakistan',
  aboutHeading: 'Where SEO Meets Strategy',
  aboutIntro:
    "Hi, I'm Ali Muneeb Awan, a Search Engine Optimization Executive specializing in link building, keyword research, and organic search growth. I have experience helping clients improve search engine rankings and organic traffic through effective SEO strategies. My work focuses on valuable backlinks, industry relationships, and continuous learning.",
  summary:
    'SEO professional specializing in link building, keyword research, Google Analytics, and organic search growth. Experienced in helping clients improve search engine rankings and organic traffic. Skilled in Ahrefs, Moz, and SEMrush, with a focus on valuable backlinks and building industry relationships.',
  topSkills: ['Link Building', 'Google Analytics', 'Keyword Research'],
  seoTools: ['Ahrefs', 'Moz', 'SEMrush'],
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  'All Skills',
  'SEO',
  'Analytics',
  'SEO Tools',
];

export const SKILLS_DATA: SkillItem[] = [
  {
    id: 'link-building',
    symbol: 'LB',
    indexNumber: '01',
    name: 'Link Building',
    category: 'SEO',
    shortExplanation:
      'Acquiring valuable backlinks and building industry relationships to support search authority.',
    expandedDetails: [
      'Focuses on earning relevant, high-value backlinks aligned with client search goals.',
      'Combines outreach and industry relationship-building for sustainable off-page SEO.',
    ],
    accentColor: 'cyan',
  },
  {
    id: 'keyword-research',
    symbol: 'KR',
    indexNumber: '02',
    name: 'Keyword Research',
    category: 'SEO',
    shortExplanation:
      'Identifying relevant search terms and organic opportunities aligned with user intent.',
    expandedDetails: [
      'Maps search demand to client priorities to guide organic content and visibility efforts.',
      'Supports structured growth across competitive search topics.',
    ],
    accentColor: 'blue',
  },
  {
    id: 'google-analytics',
    symbol: 'GA',
    indexNumber: '03',
    name: 'Google Analytics',
    category: 'Analytics',
    shortExplanation:
      'Measuring organic traffic trends and site engagement to inform SEO strategy.',
    expandedDetails: [
      'Tracks organic search performance and visitor behavior over time.',
      'Helps translate analytics data into clear, actionable SEO decisions.',
    ],
    accentColor: 'emerald',
  },
  {
    id: 'ahrefs',
    symbol: 'AH',
    indexNumber: '04',
    name: 'Ahrefs',
    category: 'SEO Tools',
    shortExplanation:
      'Analyzing backlink profiles, referring domains, and keyword opportunities.',
    expandedDetails: [
      'Supports backlink prospecting and link profile evaluation.',
      'Used in day-to-day keyword exploration and organic search research.',
    ],
    accentColor: 'blue',
  },
  {
    id: 'moz',
    symbol: 'MZ',
    indexNumber: '05',
    name: 'Moz',
    category: 'SEO Tools',
    shortExplanation:
      'Evaluating domain strength, link metrics, and organic search signals.',
    expandedDetails: [
      'Assists with backlink quality checks and keyword research workflows.',
      'Provides supporting search visibility metrics across SEO initiatives.',
    ],
    accentColor: 'cyan',
  },
  {
    id: 'semrush',
    symbol: 'SR',
    indexNumber: '06',
    name: 'SEMrush',
    category: 'SEO Tools',
    shortExplanation:
      'Researching organic search competitors, keyword gaps, and link opportunities.',
    expandedDetails: [
      'Supports keyword discovery and competitive search analysis.',
      'Helps monitor organic visibility patterns alongside other SEO tools.',
    ],
    accentColor: 'emerald',
  },
];

export const EXPERTISE_DATA: ExpertiseItem[] = [
  {
    id: 'expertise-link-building',
    number: '01',
    title: 'Link Building',
    description:
      'Strategic backlink acquisition and building meaningful industry relationships to strengthen website authority and search visibility.',
    focusAreas: [
      'Valuable backlink acquisition',
      'Industry relationship building',
      'Organic authority support',
    ],
    tools: ['Ahrefs', 'Moz', 'SEMrush'],
    accent: 'cyan',
  },
  {
    id: 'expertise-keyword-research',
    number: '02',
    title: 'Keyword Research',
    description:
      'Identifying relevant search terms and opportunities to support organic search growth.',
    focusAreas: [
      'Search opportunity discovery',
      'Topic & term alignment',
      'Organic ranking support',
    ],
    tools: ['SEMrush', 'Ahrefs', 'Moz'],
    accent: 'blue',
  },
  {
    id: 'expertise-seo-analytics',
    number: '03',
    title: 'SEO Analytics',
    description:
      'Using Google Analytics and SEO tools to understand performance and support data-driven decisions.',
    focusAreas: [
      'Organic traffic analysis',
      'Performance observation',
      'Data-informed SEO iteration',
    ],
    tools: ['Google Analytics', 'Ahrefs', 'SEMrush'],
    accent: 'emerald',
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: 'the-soft-hub',
    company: 'THE SOFT HUB Inc.',
    role: 'Search Engine Optimization Executive',
    duration: 'September 2021 – Present',
    location: 'Lahore, Punjab, Pakistan',
    description:
      'SEO-focused professional work involving link building, keyword research, and organic search optimization.',
    current: true,
    highlights: ['Link Building', 'Keyword Research', 'Google Analytics', 'Organic Search Growth'],
  },
  {
    id: 'allied-schools',
    company: 'Allied Schools',
    role: 'Student Teacher',
    duration: 'September 2021 – September 2022',
    location: 'Islamabad, Pakistan',
    description: 'Student Teacher experience based in Islamabad, Pakistan.',
    current: false,
    highlights: ['Communication', 'Instruction Support', 'Continuous Learning'],
  },
];

export const TOOLS_DATA: ToolItem[] = [
  {
    id: 'tool-ahrefs',
    name: 'Ahrefs',
    category: 'Backlinks & Keyword Research',
    explanation:
      'Used to research backlink profiles, discover link-building prospects, and evaluate keyword opportunities for organic growth.',
    workflowRole: 'Link & Keyword Intelligence',
    accent: 'blue',
  },
  {
    id: 'tool-moz',
    name: 'Moz',
    category: 'Authority & Link Metrics',
    explanation:
      'Applied to review domain authority indicators, assess link quality, and support structured SEO research.',
    workflowRole: 'Domain & Link Evaluation',
    accent: 'cyan',
  },
  {
    id: 'tool-semrush',
    name: 'SEMrush',
    category: 'Search & Competitive Research',
    explanation:
      'Utilized for keyword discovery, organic search landscape review, and identifying opportunities to support rankings.',
    workflowRole: 'Search Opportunity Mapping',
    accent: 'emerald',
  },
  {
    id: 'tool-google-analytics',
    name: 'Google Analytics',
    category: 'Organic Traffic & Measurement',
    explanation:
      'Used to observe organic traffic patterns and site engagement so SEO decisions stay grounded in real performance data.',
    workflowRole: 'Performance & Traffic Insights',
    accent: 'indigo',
  },
];

export const PROJECT_PLACEHOLDERS: ProjectPlaceholder[] = [
  {
    id: 'case-study-slot-1',
    slotLabel: 'Case Study Slot 01 · Placeholder',
    title: 'SEO Case Study — Pending Publication',
    websiteUrl: 'Pending verified client permission',
    challenge: 'SEO challenge details will be documented here once approved for public sharing.',
    strategy: 'Link building, keyword research, and organic search strategy overview to be added.',
    toolsUsed: ['Ahrefs', 'SEMrush', 'Google Analytics'],
    results: 'Verified outcomes will be published only after project clearance.',
    screenshotLabel: 'Project Screenshot Slot',
  },
  {
    id: 'case-study-slot-2',
    slotLabel: 'Case Study Slot 02 · Placeholder',
    title: 'Organic Growth Case Study — Pending Publication',
    websiteUrl: 'Pending verified client permission',
    challenge: 'Search visibility baseline and target market context will appear in this slot.',
    strategy: 'Backlink acquisition, industry outreach, and keyword targeting workflow.',
    toolsUsed: ['Moz', 'Ahrefs', 'Google Analytics'],
    results: 'Verified metrics will be added soon.',
    screenshotLabel: 'Project Screenshot Slot',
  },
];
