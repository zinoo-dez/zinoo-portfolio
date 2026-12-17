import rawProjects from './projects.json';

export interface ProjectMetric {
  label: string;
  value: string;
  desc: string;
}

export interface ArchitectureStep {
  step: string;
  name: string;
  detail: string;
}

export interface KeyDecision {
  choice: string;
  rationale: string;
}

export interface AdvantageItem {
  title: string;
  desc: string;
  icon?: string;
}

export interface KeyModule {
  name: string;
  desc: string;
}

export interface TechStack {
  ai?: string[];
  frontend?: string[];
  backend?: string[];
  coreEngine?: string[];
  database?: string[];
  devops?: string[];
  deployment?: string[];
  architecture?: string[];
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  categoryLabel: string;
  badge: string;
  image: string;
  demoUrl: string;
  repoUrl?: string;
  year: string;
  role: string;
  overview: string;
  problem?: string;
  outcome?: string;
  demoAccess?: string;
  architectureFlow?: ArchitectureStep[];
  keyDecisions?: KeyDecision[];
  metrics: ProjectMetric[];
  techStack: TechStack;
  technicalAdvantages: AdvantageItem[];
  uiUxAdvantages: AdvantageItem[];
  keyModules: KeyModule[];
}

export const PROJECTS_DATA: Record<string, Project> = rawProjects;
export const PROJECT_IDS: readonly string[] = Object.keys(PROJECTS_DATA);

export interface ArchiveEntry {
  id: string;
  title: string;
  scope: string;
  year: string;
  categories: string;
}

export const ARCHIVE_ITEMS: readonly ArchiveEntry[] = [
  {
    id: 'enterprise-erp',
    title: 'Enterprise ERP & Operations Platform',
    scope: 'Ledger · 500K+ vouchers/mo',
    year: '2025',
    categories: 'enterprise',
  },
  {
    id: 'billiards-erp',
    title: 'Billiards Club ERP & POS Suite',
    scope: 'Real-time WebSocket POS',
    year: '2025',
    categories: 'enterprise',
  },
  {
    id: 'shoppulse',
    title: 'ShopPulse Microservices Engine',
    scope: '14 NestJS services · gRPC',
    year: '2025',
    categories: 'enterprise ai',
  },
  {
    id: 'ai-abc',
    title: 'Abc AI Engineering Hub',
    scope: '8 modules · 31 AI topics · Next.js 16',
    year: '2024',
    categories: 'ai tools',
  },
  {
    id: 'gostep',
    title: 'GoStep System Design',
    scope: 'Distributed systems simulators',
    year: '2024',
    categories: 'tools',
  },
  {
    id: 'easygrpc',
    title: 'Easy gRPC Studio',
    scope: 'Visual Protobuf playground',
    year: '2024',
    categories: 'tools',
  },
  {
    id: 'easygraphql',
    title: 'Easy GraphQL Visualizer',
    scope: 'Schema graph & query builder',
    year: '2024',
    categories: 'tools',
  },
  {
    id: 'freecountries',
    title: 'Free Countries API',
    scope: 'Global dataset & REST portal',
    year: '2024',
    categories: 'tools',
  },
  {
    id: 'learnprd',
    title: 'Learn PRD',
    scope: 'Product specification standards',
    year: '2024',
    categories: 'tools',
  },
] as const;
