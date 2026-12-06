// All site copy and data lives here. Components only render it.
// Anything set to `null` (or an empty array) is hidden on the site until you fill it in.
// Search this file for "TODO" to find what is still missing.

import {
  siClaude, siCss, siDocker, siFlyway, siGit, siGithubactions, siJsonwebtokens, siJunit5, siK6, siLinux,
  siOpenjdk, siPostgresql, siPostman, siReact, siRedis, siRender, siSpring, siSpringboot, siSpringsecurity,
  siSupabase, siSwagger, siHtml5, type SimpleIcon,
} from 'simple-icons'

export type ProjectCategory = 'backend' | 'fullstack'

export interface LinkItem {
  label: string
  icon: string
  href: string | null // null = hidden
}

export interface Project {
  title: string
  category: ProjectCategory
  label: string
  dates: string | null
  inProgress?: boolean
  description: string
  bullets: string[]
  credit?: { prefix: string; title: string; href: string | null }
  chips: string[]
  links: LinkItem[]
}

const GITHUB_URL = 'https://github.com/Hoangg-Thien'
const EMAIL = 'leviethoangthien2005@gmail.com'
const LINKEDIN = 'https://www.linkedin.com/in/hoagthien23'

export const profile = {
  fullName: 'Le Viet Hoang Thien',
  shortName: 'Hoang Thien',
  initials: 'HT',
  email: EMAIL,
  github: GITHUB_URL as string | null,
  linkedin: LINKEDIN as string | null,
  cv: 'LeVietHoangThien_CV.pdf',
}

export const nav = [
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  chipIcon: 'terminal',
  chip: 'Software Engineer Intern · Backend',
  greeting: "Hi, I'm",
  name: 'Le Viet Hoang Thien',
  subtitle:
    'IT student at Sai Gon University building backend systems with Java and Spring Boot — with a focus on data consistency, concurrency, and automated testing.',
  cvLabel: 'Resume',
  emailLabel: 'Email me',
  projectsLabel: 'View projects',
}

// The terminal window on the right of the hero. Only facts from this file — no invented numbers.
export const heroTerminal = {
  title: 'thien@portfolio: ~',
  lines: [
    { cmd: 'whoami', out: ['Le Viet Hoang Thien', 'Software Engineer Intern · Backend'] },
    { cmd: 'cat focus.txt', out: ['data consistency · concurrency · automated testing'] },
    { cmd: 'ls projects/', out: ['ecommerce-platform/', 'flash-sale-simulator-system/', 'mrp-system/'], dirs: true },
    { cmd: 'cat stack.txt', out: ['Java 21 · Spring Boot 3 · PostgreSQL · Redis · Docker'] },
    { cmd: 'echo $STATUS', out: ['Open to Software Engineer internship opportunities'], highlight: true },
  ] as { cmd: string; out: string[]; dirs?: boolean; highlight?: boolean }[],
}

export const projectsSection = {
  title: 'Projects',
  subtitle: 'Systems I designed, built, and tested — from full-stack apps to backend experiments.',
  allLabel: 'All',
  filters: [
    { id: 'backend', label: 'Backend' },
    { id: 'fullstack', label: 'Full-stack' },
  ] as { id: ProjectCategory; label: string }[],
}

export const projects: Project[] = [
  {
    title: 'Sneaker E-Commerce Platform',
    category: 'fullstack',
    label: 'Individual Project · Full-stack Developer',
    dates: null, // TODO: e.g. '03/2026 – 06/2026'
    description: 'A full-stack sneaker store with secure checkout and online payment, deployed end to end.',
    bullets: [
      'REST APIs for products, cart, promotions and checkout, secured with JWT, RBAC, and refresh-token rotation with reuse detection.',
      'Transactional checkout with JPA @Version optimistic locking and idempotency keys to prevent overselling and duplicate orders, verified with multi-threaded tests.',
      'VNPay Sandbox payments with HMAC-SHA512 signature checks, idempotent IPN callbacks, and payment timeouts.',
      // TODO: if pgvector semantic search is finished, add a bullet here. If not, leave it out.
    ],
    chips: ['Java 21', 'Spring Boot 3', 'Spring Security', 'PostgreSQL', 'Flyway', 'React', 'Docker'],
    links: [
      { label: 'Source code', icon: 'code', href: 'https://github.com/Hoangg-Thien/ecommerce-platform' },
      { label: 'Live demo', icon: 'open_in_new', href: 'https://ecommerce-web-z14y.onrender.com' },
      { label: 'Backend API', icon: 'open_in_new', href: 'https://ecommerce-api-7c0n.onrender.com' },
    ],
  },
  {
    title: 'Flash Sale Simulator',
    category: 'backend',
    label: 'Individual Project · Backend Developer',
    dates: null, // TODO
    description: 'A flash-sale backend for comparing stock-deduction strategies under heavy concurrent load.',
    bullets: [
      'Implemented 5 stock-deduction strategies (no lock, optimistic, pessimistic, Redis lock, atomic UPDATE) and verified zero overselling across 72 k6 trials.',
      'Fixed a bug where the Redis lock was released before the transaction committed.',
      'Split the monolith into Order and Inventory services, then profiled and removed redundant database reads, nearly doubling throughput (587 → 1,108 orders/s) and cutting p95 latency from 712 to 499 ms.',
      'Ran a Docker outage drill: a reconciler recovered all 96 pending orders and kept both databases consistent.',
    ],
    chips: ['Java 21', 'Spring Boot 3', 'PostgreSQL', 'Redis (Redisson)', 'k6', 'Docker'],
    links: [
      { label: 'Source code', icon: 'code', href: 'https://github.com/Hoangg-Thien/flash-sale-simulator-system' },
      { label: 'Architecture', icon: 'schema', href: null }, // TODO: README/diagram link
    ],
  },
  {
    title: 'Furniture MRP System',
    category: 'backend',
    label: 'Academic Project (Team of 4) · Backend Developer',
    dates: null, // TODO
    description:
      'Material Requirements Planning for an office-interior company — BOMs, material shortages, and approval flows.',
    bullets: [
      'Built core MRP workflows: versioned BOMs, net material shortage calculation, and multi-role approvals (Staff, Warehouse Manager, Admin).',
      'Kept inventory consistent with an append-only stock ledger, PostgreSQL triggers and constraints, and pessimistic row locking on approvals.',
      'Wrote 40 JUnit unit and integration tests.',
    ],
    chips: ['Java 21', 'Spring Boot 3', 'Spring Security', 'PostgreSQL', 'JUnit', 'Testcontainers'],
    links: [
      { label: 'Source code', icon: 'code', href: 'https://github.com/Hoangg-Thien/mrp-system' },
      { label: 'API docs', icon: 'description', href: null }, // Swagger link if hosted, else keep null
    ],
  },
]

/** A skill tile: a brand logo from simple-icons, or a Material Symbols icon name as fallback. */
export interface Skill {
  name: string
  logo: SimpleIcon | string
  color?: string // overrides the brand color (e.g. Java's logo is black in simple-icons)
}

export interface SkillGroup {
  icon: string
  title: string
  rows: { label?: string; items: Skill[] }[]
}

export const skillsSection = {
  title: 'Skills',
  subtitle: 'The technologies I use in my projects.',
  groups: [
    {
      icon: 'dns',
      title: 'Backend & Languages',
      rows: [
        {
          items: [
            { name: 'Java', logo: siOpenjdk, color: '#E76F00' },
            { name: 'Spring Boot', logo: siSpringboot },
            { name: 'Spring Security', logo: siSpringsecurity },
            { name: 'Spring Data JPA', logo: siSpring },
            { name: 'REST API', logo: 'api' },
            { name: 'JWT', logo: siJsonwebtokens },
            { name: 'RBAC', logo: 'admin_panel_settings' },
          ],
        },
        {
          label: 'Frontend',
          items: [
            { name: 'React', logo: siReact },
            { name: 'HTML', logo: siHtml5 },
            { name: 'CSS', logo: siCss, color: '#8A63D2' },
          ],
        },
      ],
    },
    {
      icon: 'database',
      title: 'Data & Caching',
      rows: [
        {
          items: [
            { name: 'PostgreSQL', logo: siPostgresql, color: '#6B93E8' },
            { name: 'Supabase', logo: siSupabase },
            { name: 'Flyway', logo: siFlyway, color: '#E5484D' },
            { name: 'Redis (Redisson)', logo: siRedis },
            { name: 'Schema design', logo: 'schema' },
            { name: 'Transactions & locking', logo: 'lock' },
          ],
        },
      ],
    },
    {
      icon: 'terminal',
      title: 'Testing, DevOps & Tools',
      rows: [
        {
          items: [
            { name: 'JUnit', logo: siJunit5 },
            { name: 'Testcontainers', logo: 'deployed_code' },
            { name: 'k6', logo: siK6, color: '#9D8BFF' },
            { name: 'Docker', logo: siDocker, color: '#4A9FF5' },
            { name: 'GitHub Actions', logo: siGithubactions },
            { name: 'Render', logo: siRender },
            { name: 'Git', logo: siGit },
            { name: 'Swagger', logo: siSwagger },
            { name: 'Postman', logo: siPostman },
            { name: 'Linux', logo: siLinux },
          ],
        },
        {
          label: 'AI-assisted dev',
          items: [
            { name: 'Claude', logo: siClaude },
            { name: 'OpenAI Codex', logo: 'smart_toy' },
          ],
        },
      ],
    },
  ] as SkillGroup[],
}

export const about = {
  title: 'About me',
  subtitle: 'How I approach building backend systems.',
  lead: "I'm an IT student at Sai Gon University (2023–2027) who enjoys building the part of an app people never see but always rely on. I like making things simply work — an order that goes through exactly once, stock that always adds up, and data you can trust.",
  body: 'I start from the data model and transaction boundaries, then write tests that try to break them under concurrency. I use Claude and OpenAI Codex to draft plans and first versions of code and tests, then review the output, run the test suite, and make the design decisions myself.',
  cards: [
    {
      icon: 'schema',
      title: 'Data consistency',
      text: 'Idempotency keys, optimistic and pessimistic locking, append-only ledgers, and database constraints.',
    },
    {
      icon: 'speed',
      title: 'Concurrency testing',
      text: 'Multi-threaded tests and k6 load runs to check that the numbers still add up under pressure.',
    },
    {
      icon: 'verified',
      title: 'Testing & CI',
      text: 'JUnit and Testcontainers for the critical flows, Docker for environments, and GitHub Actions running tests on every push.',
    },
  ],
  hobby: {
    title: 'Beyond coding',
    text: "You'll usually find me playing sports — whatever the game is, I'm in. I also like keeping up with tech trends, especially AI, and I'm always learning something new about it.",
    icons: ['sports_soccer', 'sports_basketball', 'sports_volleyball', 'sports_tennis', 'directions_run'],
  },
}

export const experience = {
  title: 'Experience & Research',
  subtitle: "Work with my university's research group.",
  items: [
    {
      tab: 'Research Contributor',
      dates: 'Oct 2026 – Present',
      title: 'Student Research Contributor',
      org: 'Sai Gon University · Ho Chi Minh City',
      bullets: [
        // TODO: add the annotation tool's tech stack, e.g. "...medical image annotation with <stack>."
        'Developed a local web-based tool to support medical image annotation.',
        "Created segmentation masks in CVAT under the supervising lecturer's guidance to prepare datasets for model training.",
      ],
    },
    {
      // Never write "Q1" or imply acceptance. Later: 'Accepted'/'Published' + DOI link.
      tab: 'Research Paper',
      dates: 'Under review (2026)',
      title:
        'What a Family-Disjoint Ransomware Benchmark Measures: Collection Shift, Validation Gaps and the Published Detector',
      org: 'Co-authored research paper · ICIP Lab, Saigon University',
      bullets: [
        '**Status:** Submitted to Journal of Information Security and Applications (Elsevier), under review.',
        "An audit of a public ransomware benchmark split by malware family, examining what its scores actually measure and reproducing the benchmark authors' own detector.",
        '**My role:** data analysis, survey of related work, research experiments, and writing the initial draft.',
      ],
    },
  ],
}

export const education = {
  title: 'Education',
  school: 'Sai Gon University',
  degree: 'Bachelor of Information Technology · 2023 – 2027',
  details: ['Academic Merit Scholarship (Semester 1, 2025–2026)'], // TODO optional: add GPA only if you want it shown
  location: 'Ho Chi Minh City, Vietnam',
}

export const contact = {
  title: 'Get in touch',
  text: 'Open to Software Engineer / Backend internship opportunities. The fastest way to reach me is email.',
  copyLabel: 'Copy',
  copiedLabel: 'Copied',
}

export const footer = {
  copyright: '© 2026 Le Viet Hoang Thien',
  backToTop: 'Back to top',
}

// Small interface labels (buttons, screen-reader text).
export const ui = {
  scroll: 'Scroll',
  scrollToProjects: 'Scroll to projects',
  inProgress: 'In progress',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  mainNav: 'Main navigation',
  filterProjects: 'Filter projects by category',
  language: 'Language',
}

export const meta = {
  title: 'Le Viet Hoang Thien',
  description: 'Backend-focused software engineering student — Java, Spring Boot, PostgreSQL.',
}

// Everything above, bundled. The Vietnamese version (portfolio.vi.ts) must have the same shape.
export const en = {
  profile, nav, hero, heroTerminal, projectsSection, projects, skillsSection,
  about, experience, education, contact, footer, ui, meta,
}

export type Content = typeof en
