export interface ContactLinks {
  email: string
  phone: string
  location: string
  website: string
  linkedin: string
  github: string
}

export interface HighlightMetric {
  value: string
  label: string
}

export interface ExperienceItem {
  id: string
  role: string
  company: string
  companyUrl?: string
  location: string
  period: string
  type: string
  summary: string
  achievements: string[]
  technologies: string[]
}

export type ProjectCategory = 'All' | 'Full-Stack' | 'Systems' | 'AI & Tooling'

export interface ProjectItem {
  id: string
  title: string
  category: Exclude<ProjectCategory, 'All'>
  year: string
  role: string
  description: string
  impact: string
  technologies: string[]
  liveUrl?: string
  repoUrl?: string
}

export interface SkillGroup {
  category: string
  description: string
  items: string[]
}

export interface EducationItem {
  degree: string
  institution: string
  location: string
  period: string
  highlights: string[]
}

export interface CertificationItem {
  name: string
  issuer: string
  year: string
  credentialId?: string
}

export interface ProfileData {
  initials: string
  name: string
  title: string
  tagline: string
  availability: string
  summary: string
  contact: ContactLinks
  metrics: HighlightMetric[]
  experience: ExperienceItem[]
  projects: ProjectItem[]
  skills: SkillGroup[]
  education: EducationItem[]
  certifications: CertificationItem[]
}

/**
 * Central resume & portfolio data configuration.
 * Update this single file to personalize every section of the site and PDF resume.
 */
export const profileData: ProfileData = {
  initials: 'AM',
  name: 'Alex Morgan',
  title: 'Senior Full-Stack Software Engineer',
  tagline: 'Architecting resilient web platforms, high-throughput APIs, and intuitive developer experiences.',
  availability: 'Open to Senior & Staff Engineering Roles',
  summary:
    'Software engineer with 7+ years of experience designing, scaling, and shipping production web applications and distributed backend services. Proven track record of cutting p95 API latency by 40%+, leading cross-functional migrations to TypeScript and cloud-native infrastructure, and mentoring engineering teams to deliver measurable business outcomes.',
  contact: {
    email: 'alex.morgan@example.com',
    phone: '+1 (415) 555-0194',
    location: 'San Francisco, CA (Hybrid / Remote)',
    website: 'https://alexmorgan.dev',
    linkedin: 'https://linkedin.com/in/alexmorgan',
    github: 'https://github.com/alexmorgan',
  },
  metrics: [
    { value: '7+ yrs', label: 'Production Engineering' },
    { value: '99.98%', label: 'Platform Availability' },
    { value: '42%', label: 'Avg. Latency Reduction' },
    { value: '12+', label: 'Engineers Mentored' },
  ],
  experience: [
    {
      id: 'exp-1',
      role: 'Senior Software Engineer',
      company: 'Northstar Cloud Systems',
      companyUrl: 'https://example.com',
      location: 'San Francisco, CA',
      period: '2023 — Present',
      type: 'Full-time',
      summary:
        'Technical lead for the Core Analytics & Billing Platform serving 45,000+ enterprise workspaces.',
      achievements: [
        'Re-architected the event ingestion pipeline using Node.js, Kafka, and PostgreSQL partitioning, increasing peak throughput from 18k to 65k events/sec while reducing infrastructure cost by 28%.',
        'Led the adoption of a unified React 19 + TypeScript design system across 4 product squads, cutting UI defect rates by 35% and accelerating feature delivery.',
        'Designed zero-downtime schema migration workflows and automated canary rollouts via GitHub Actions and Terraform.',
        'Mentored 5 mid-level engineers through bi-weekly architecture reviews, RFC authorship, and production on-call shadowing.',
      ],
      technologies: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'Kafka', 'AWS', 'Terraform'],
    },
    {
      id: 'exp-2',
      role: 'Software Engineer II',
      company: 'Meridian Financial Tech',
      companyUrl: 'https://example.com',
      location: 'New York, NY (Remote)',
      period: '2020 — 2023',
      type: 'Full-time',
      summary:
        'Owned customer-facing portfolio dashboards and real-time settlement APIs for institutional clients.',
      achievements: [
        'Reduced dashboard initial load time from 3.4s to 1.1s by introducing route-level code splitting, query caching, and virtualized data grids.',
        'Built an idempotent webhook delivery and retry engine in Go and Redis, achieving 99.99% delivery reliability across 2M+ daily notifications.',
        'Implemented end-to-end observability with OpenTelemetry and Grafana, cutting mean time to resolution (MTTR) for P1 incidents by 50%.',
      ],
      technologies: ['TypeScript', 'React', 'Go', 'Redis', 'GraphQL', 'Docker', 'OpenTelemetry'],
    },
    {
      id: 'exp-3',
      role: 'Full-Stack Developer',
      company: 'Harborline Digital',
      location: 'Seattle, WA',
      period: '2018 — 2020',
      type: 'Full-time',
      summary:
        'Delivered responsive B2B SaaS portals and RESTful backend services for healthcare and logistics clients.',
      achievements: [
        'Built HIPAA-compliant document workflow portals with role-based access control, audit logging, and automated PDF report generation.',
        'Migrated legacy jQuery views to modular React components with comprehensive Jest and Playwright test coverage (88% line coverage).',
      ],
      technologies: ['JavaScript', 'React', 'Python', 'FastAPI', 'PostgreSQL', 'Playwright'],
    },
  ],
  projects: [
    {
      id: 'proj-1',
      title: 'PulseTrace — Distributed Telemetry Explorer',
      category: 'Systems',
      year: '2025',
      role: 'Creator & Lead Maintainer',
      description:
        'Lightweight OpenTelemetry trace and log viewer engineered for sub-second filtering across millions of spans using columnar storage and WebAssembly query execution.',
      impact: '1.4k+ GitHub stars • Adopted by 15+ engineering teams for local & staging diagnostics',
      technologies: ['TypeScript', 'React', 'Rust (WASM)', 'DuckDB', 'OpenTelemetry'],
      repoUrl: 'https://github.com/alexmorgan',
      liveUrl: 'https://example.com',
    },
    {
      id: 'proj-2',
      title: 'LedgerFlow — Real-Time Invoice & Reconciliation Engine',
      category: 'Full-Stack',
      year: '2024',
      role: 'Lead Architect',
      description:
        'Multi-tenant billing reconciliation platform featuring double-entry ledger validation, automated Stripe webhook sync, and instant CSV/PDF audit exports.',
      impact: 'Processes $12M+ simulated monthly ledger volume with zero reconciliation drift',
      technologies: ['TypeScript', 'Next.js', 'PostgreSQL', 'Prisma', 'Stripe API'],
      repoUrl: 'https://github.com/alexmorgan',
    },
    {
      id: 'proj-3',
      title: 'SpecPilot — Automated API Contract Reviewer',
      category: 'AI & Tooling',
      year: '2024',
      role: 'Author',
      description:
        'CLI and GitHub Action that analyzes OpenAPI diffs in pull requests to flag breaking schema changes, missing auth scopes, and inconsistent pagination conventions.',
      impact: 'Prevented 40+ breaking API regressions across internal microservices',
      technologies: ['Node.js', 'TypeScript', 'OpenAPI', 'GitHub Actions', 'AST Parsing'],
      repoUrl: 'https://github.com/alexmorgan',
    },
    {
      id: 'proj-4',
      title: 'AegisUI — Accessible Enterprise Component Library',
      category: 'Full-Stack',
      year: '2023',
      role: 'Core Contributor',
      description:
        'Zero-runtime-overhead React component suite built to WCAG 2.1 AA standards with keyboard navigation, roving tabindex, and design-token theming.',
      impact: '98+ Lighthouse Accessibility score • Powers 14 production web apps',
      technologies: ['React', 'TypeScript', 'CSS Modules', 'Vitest', 'Storybook'],
      liveUrl: 'https://example.com',
    },
  ],
  skills: [
    {
      category: 'Languages & Core',
      description: 'Daily drivers for type-safe frontend and high-concurrency backend systems.',
      items: ['TypeScript', 'JavaScript (ES2024)', 'Go', 'Python', 'SQL', 'HTML5 / CSS3'],
    },
    {
      category: 'Frontend & Architecture',
      description: 'Accessible, fast interfaces with predictable state and crisp typography.',
      items: ['React 19', 'Next.js', 'Vite', 'Design Systems', 'WCAG Accessibility', 'Playwright / Vitest'],
    },
    {
      category: 'Backend & Data',
      description: 'Reliable APIs, event-driven pipelines, and resilient relational data modeling.',
      items: ['Node.js', 'GraphQL / REST', 'PostgreSQL', 'Redis', 'Apache Kafka', 'FastAPI'],
    },
    {
      category: 'Cloud, DevOps & Observability',
      description: 'Automated infrastructure, CI/CD reliability, and production telemetry.',
      items: ['AWS (ECS, RDS, S3)', 'Docker', 'Terraform', 'GitHub Actions', 'OpenTelemetry', 'Grafana'],
    },
  ],
  education: [
    {
      degree: 'B.S. in Computer Science',
      institution: 'University of Washington',
      location: 'Seattle, WA',
      period: '2014 — 2018',
      highlights: [
        'Magna Cum Laude (GPA: 3.87 / 4.0)',
        'Focus: Distributed Systems, Databases & Human-Computer Interaction',
        'Undergraduate Teaching Assistant for Data Structures & Algorithms',
      ],
    },
  ],
  certifications: [
    {
      name: 'AWS Certified Solutions Architect — Associate',
      issuer: 'Amazon Web Services',
      year: '2024',
      credentialId: 'AWS-ASA-89412',
    },
    {
      name: 'Certified Kubernetes Application Developer (CKAD)',
      issuer: 'Cloud Native Computing Foundation',
      year: '2023',
      credentialId: 'LF-CKAD-44109',
    },
  ],
}
