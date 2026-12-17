export const projects = [
  {
    slug: 'bridge-jobs',
    title: 'Bridge Jobs — VC-Powered Talent Platform',
    category: 'Product Design · Full-Stack Development · Agentic AI',
    timeline: 'Feb 2026 — Present',
    description:
      'Designed and shipped a production-grade job aggregation platform for venture capital networks. 13 ATS integrations, 120+ portfolio companies, 4 user roles — conceived, designed, and built by one designer using agentic AI.',
    stats: [
      { value: '13', label: 'ATS Integrations' },
      { value: '120+', label: 'Companies Synced' },
      { value: '57', label: 'Components Built' },
      { value: '4', label: 'User Roles' },
    ],
    tags: [
      'Product Design',
      'Next.js 16',
      'Design Systems',
      'Supabase',
      'Agentic AI',
      'Multi-Tenant SaaS',
    ],
    status: 'Live',
    url: 'jobs.brdg.app',
    gradient: 'from-[var(--color-powder)] to-[var(--color-powder-strong)]',
  },
  {
    slug: 'bridge-perks-portal',
    title: 'Bridge Perks Portal — Exclusive Vendor Perks for VC-Backed Startups',
    category: 'Product Design · Design System · Full-Stack Development · SaaS',
    timeline: 'Dec 2025 — Feb 2026',
    description:
      'Designed and developed a domain-gated perks marketplace serving 400+ offers across 100+ vendors, with tiered access control, admin analytics, and API resilience — as a solo product designer using AI-assisted development.',
    stats: [
      { value: '400+', label: 'Perks Available' },
      { value: '100+', label: 'Vendors' },
      { value: '300+', label: 'Whitelisted Domains' },
      { value: '7', label: 'Admin Sections' },
    ],
    tags: [
      'Product Design',
      'Design System',
      'Next.js 14',
      'Supabase',
      'B2B SaaS',
      'Access Control UX',
    ],
    status: 'Live',
    url: 'perks.brdg.app',
    gradient: 'from-[var(--color-powder-strong)] to-[var(--color-powder)]',
  },
];

export type Project = (typeof projects)[number];
