// /work groups projects by company, in this order. Add a company here, then
// set `company` on its projects to the same name.
export const companies = [
  {
    name: 'Bridge',
    role: 'AI-native Product Designer',
    period: 'Dec 2023 to Dec 2026',
    about: 'Software for venture networks: introductions, fundraising, jobs and perks.',
  },
  {
    name: 'Quantive',
    role: 'Product Designer',
    period: 'Jun 2022 to Nov 2023',
    about: 'Software for setting and tracking OKRs, formerly Gtmhub.',
  },
];

// Projects whose case study isn't written yet. /work shows them as a
// placeholder card with no link. When the case study exists, move the entry
// into `projects` below and delete it here.
export const upcoming: { company: string; name: string }[] = [];

// `summary` is the short text shown on cards; `description` is used for search and sharing
export const projects = [
  {
    slug: 'bridge-os',
    company: 'Bridge',
    name: 'Bridge OS',
    summary:
      'The replacement for Bridge’s core product: the old app split into mini apps, with one front door, new logic and faster pages.',
    image: {
      src: '/case-studies/bridge-os/activity.jpg',
      alt: 'The Bridge OS Activity page, showing what is new across a person’s network',
    },
    title: 'Bridge OS — Replacing Bridge’s Core Product',
    category: 'Product Design · Front-End Development · AI-Assisted Development',
    timeline: 'Mar 2026 — Dec 2026',
    description:
      'Bridge’s original app had never been rebuilt. I designed and built its replacement: the core split into mini apps, one front door, and new logic underneath.',
    stats: [
      { value: '13', label: 'Apps, One Front Door' },
      { value: '1', label: 'Designer and Builder' },
      { value: '~30', label: 'Screens' },
      { value: '9', label: 'Months' },
    ],
    tags: ['Product Design', 'Information Architecture', 'Design Systems', 'Next.js', 'AI-Assisted Development'],
    status: 'Live',
    url: 'os.brdg.app',
    gradient: 'from-[var(--color-powder)] to-[var(--color-powder-strong)]',
  },
  {
    slug: 'bridge-design-system',
    company: 'Bridge',
    name: 'Bridge Design System',
    summary:
      'A design system Bridge\u2019s apps install and AI agents can ask: a component package, a public handbook and a server that checks an agent\u2019s code.',
    image: {
      src: '/case-studies/bridge-design-system/home.jpg',
      alt: 'The Bridge handbook home page, titled Bridge design system',
    },
    title: 'Bridge Design System — Built Beyond Figma, for People and AI Agents',
    category: 'Design Systems · Product Design · Front-End Development',
    timeline: 'Oct 2026 — Dec 2026',
    description:
      'We were building Bridge\u2019s apps with AI, with no screens or handoffs, and every app looked different. I built a design system the apps install and AI agents can ask, so engineers no longer have to decide which button to use.',
    stats: [
      { value: '59', label: 'Components' },
      { value: '45', label: 'In Use in Bridge OS' },
      { value: '13', label: 'Tools for AI Agents' },
      { value: '3', label: 'Apps Running on It' },
    ],
    tags: [
      'Design Systems',
      'Design Tokens',
      'Accessibility (WCAG 2.2 AA)',
      'React',
      'MCP Server',
      'AI-Assisted Development',
    ],
    status: 'Live',
    url: 'handbook.brdg.app',
    gradient: 'from-[var(--color-powder-strong)] to-[var(--color-powder)]',
  },
  {
    slug: 'bridge-jobs',
    company: 'Bridge',
    name: 'Bridge Jobs',
    summary:
      'A job board for venture capital networks. It brings openings from every portfolio company into one place and shows who can introduce you.',
    image: {
      src: '/case-studies/bridge-jobs/hero-job-board.jpg',
      alt: 'Bridge Jobs home page with search, filters and job listings',
    },
    title: 'Bridge Jobs — A Jobs Page for Venture Funds',
    category: 'Product Design · Front-End Development · AI-Assisted Development',
    timeline: 'Feb 2026 — Dec 2026',
    description:
      'Funds usually pay a separate provider so their portfolio companies can show open jobs. I designed and built a job board that does it inside Bridge, collects every company’s jobs automatically, and shows who can introduce you.',
    stats: [
      { value: '3', label: 'Funds Onboarded' },
      { value: '16,000+', label: 'Open Jobs' },
      { value: '900', label: 'Companies Hiring' },
      { value: '15', label: 'Hiring Tools Read' },
    ],
    tags: [
      'Product Design',
      'Multi-Role Product',
      'White-Label Pages',
      'Next.js',
      'AI-Assisted Development',
    ],
    status: 'Live',
    url: 'jobs.brdg.app',
    gradient: 'from-[var(--color-powder)] to-[var(--color-powder-strong)]',
  },
  {
    slug: 'bridge-perks-portal',
    company: 'Bridge',
    name: 'Bridge Perks Portal',
    summary:
      'A members-only marketplace where startup founders find discounts on the tools they already use, with access decided by their work email.',
    image: {
      src: '/case-studies/bridge-perks-portal/landing.jpg',
      alt: 'Bridge Perks Portal landing page reading Save thousands on the tools you already use',
    },
    title: 'Bridge Perks Portal — Members-Only Perks for Venture Funds',
    category: 'Product Design · Front-End Development · AI-Assisted Development',
    timeline: 'Dec 2025 — Feb 2026',
    description:
      'Venture funds give the companies they back discounts on tools like AWS. I designed and built the portal where those companies claim them, and what people see when they aren’t allowed to.',
    stats: [
      { value: '6–7', label: 'New Paying Customers' },
      { value: '~300', label: 'Funds on Bridge' },
      { value: '400+', label: 'Perks' },
      { value: '100+', label: 'Vendors' },
    ],
    tags: [
      'Product Design',
      'Access and Permissions',
      'Motion Design',
      'Next.js',
      'AI-Assisted Development',
    ],
    status: 'Live',
    url: 'perks.brdg.app',
    gradient: 'from-[var(--color-mustard-soft)] to-[var(--color-mustard)]',
  },
  {
    slug: 'quantive-watch-okr',
    company: 'Quantive',
    name: 'Watching an OKR',
    summary:
      'To see a private or team OKR you had to be added to it, which made you answerable for it. One switch now lets anyone keep up with an OKR without owning it.',
    image: {
      src: '/case-studies/quantive-watch-okr/add-watcher.jpg',
      alt: 'An Objective in Quantive with the watch menu open: a Watch Objective switch, who is watching, and a field to add a watcher',
    },
    title: 'Quantive — Watching an OKR Without Owning It',
    category: 'Product Design · Enterprise SaaS',
    timeline: 'Shipped in one quarter',
    description:
      'In Quantive, the only way to keep up with a private or team OKR was to be added to it. I led the design of watching: one switch, built for Adobe and shipped to every customer.',
    stats: [
      { value: '1', label: 'Quarter to Ship' },
      { value: '10', label: 'Questions for the Customer' },
      { value: '8', label: 'Languages Checked' },
      { value: '8', label: 'Email Cases Covered' },
    ],
    tags: ['Product Design', 'Enterprise SaaS', 'Notifications', 'Accessibility', 'Localisation'],
    status: 'Shipped',
    url: '',
    gradient: 'from-[var(--color-powder)] to-[var(--color-powder-strong)]',
  },
];

export type Project = (typeof projects)[number];
