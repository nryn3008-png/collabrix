'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CTA from '@/components/CTA';
import { SectionReveal, StaggerContainer, StaggerItem, HeroReveal, HeroItem } from '@/lib/motion';
import { projects } from '@/lib/projects';

// ============================================
// DATA
// ============================================

// What each stop added. Heights show skills building up, not time spent.
const journey = [
  { place: 'Avantika', added: 'Industrial design', height: 'h-[34%]', color: 'bg-white' },
  { place: 'Indigo', added: 'UX basics', height: 'h-[52%]', color: 'bg-white' },
  { place: 'Quantive', added: 'B2B SaaS and AI', height: 'h-[74%]', color: 'bg-[var(--color-powder-strong)]' },
  { place: 'Bridge', added: 'Design and code', height: 'h-full', color: 'bg-[var(--color-mustard)]' },
];

interface Experience {
  role: string;
  company: string;
  duration: string;
  location: string;
  isCurrent?: boolean;
  showProjects?: boolean;
  // Company name as written in src/lib/projects.ts, when it differs from `company`
  projectsCompany?: string;
  summary: string;
  metrics?: { value: string; label: string }[];
  points: string[];
  groups?: { title: string; points: string[] }[];
  more?: { href: string; label: string };
}

const experiences: Experience[] = [
  {
    role: 'AI-native Product Designer',
    company: 'Bridge',
    duration: 'Dec 2023 to Dec 2026',
    location: 'India, remote',
    showProjects: true,
    summary:
      'I designed the product and I built it. At Bridge I shipped three products end to end, the design system they run on, and the tools that let AI agents use Bridge and build with it.',
    metrics: [
      { value: '3', label: 'products built end to end' },
      { value: '2', label: 'MCP servers built for AI agents' },
      { value: '100+', label: 'features shipped' },
    ],
    points: [],
    groups: [
      {
        title: 'Products I shipped',
        points: [
          'Bridge OS, the replacement for Bridge\u2019s core product. The original had never been rebuilt and had become slow and crowded. I split it into mini apps with one front door and rewrote it, as the only designer and builder',
          'Inside Bridge OS: introductions as a table with a side panel, one search for people and companies, the network, outcomes and profile pages, suggestions based on who each person wants to meet, and a phone version',
          'A new signup flow that works for every Bridge app',
          'Bridge Jobs, a job board that venture funds give their portfolio companies. It collects openings from 15 hiring tools, and three funds were onboarded onto it',
          'Bridge Perks Portal, a members-only perks marketplace. I designed what people without access see, and six or seven of them asked for access and became paying customers',
          '100+ features in the original product, including a redesign of the core introduction flow, working closely with the CEO and engineers',
        ],
      },
      {
        title: 'Built for AI agents',
        points: [
          'An MCP server for Bridge OS, so a customer\u2019s AI agent can look up their network without opening Bridge: 16 read-only lookups that work with Claude, ChatGPT and Cursor',
          'A machine-readable view of Bridge OS, so an agent that arrives at the site can learn what Bridge does and how to use it',
          'An MCP server for the design system, with 13 tools: an agent can look up the rules, plan a screen, find the right component and check its own code',
          'Job collection for Bridge Jobs that an AI agent runs every week across the hiring tools',
          'I build with Claude Code as my coding agent: I make the design decisions and review the results',
        ],
      },
      {
        title: 'Design system',
        points: [
          'Built Bridge\u2019s design system in code, beyond Figma: 59 components in one package that any Bridge app installs',
          'Wrote the public handbook that documents every component, pattern and rule',
          'Moved three apps onto it: Bridge OS, Directories and Portfolio',
        ],
      },
      {
        title: 'Speed and reliability',
        points: [
          'Made Bridge OS fast: data is kept on the device and refreshed in the background, and only changes are fetched. One page went from about 560 requests to a few',
          'Every part of a screen says when it\u2019s loading, empty or failed, and offers a way to try again',
        ],
      },
    ],
  },
  {
    role: 'Visiting Faculty, UX Design',
    company: 'Sri Aurobindo Institute of Technology',
    duration: 'Sep 2026 to now',
    location: 'Indore, India',
    isCurrent: true,
    summary: 'I teach UX design to second-year students alongside my work as a product designer, and have conducted three courses.',
    points: ['Courses: Fundamentals of UX design, Contextual enquiry, and Sahrudayata and Sadharanikaran'],
    groups: [
      {
        title: 'Course: Fundamentals of UX design',
        points: [
          'The students\u2019 first UX course: what an experience is, how the senses and emotion shape it, and how products, places and interfaces create one',
          'Then digital interfaces: interaction design, cognitive ergonomics and usability, ending with storyboarding, AR, VR and agentic experience',
          'Students arrived thinking experience design meant making a good UI, and left understanding how an experience is designed',
        ],
      },
    ],
    more: { href: '/teaching', label: 'Learn more about the courses' },
  },
  {
    role: 'Jury Member, Design Reviews',
    company: 'Avantika University',
    duration: 'Ongoing',
    location: 'Ujjain, India',
    isCurrent: true,
    summary: 'I’m invited back to my university to review students’ work.',
    points: [
      'Review final-year students on their UX design projects',
      'Review foundation-year students on their design thinking, craft and problem-solving',
    ],
  },
  {
    role: 'Product Designer',
    company: 'Quantive (formerly Gtmhub)',
    duration: 'Jun 2022 to Nov 2023',
    location: 'Indore, India',
    summary:
      'I led design for business observability products and brought AI into the OKR platform with a global team.',
    metrics: [
      { value: '4', label: 'products designed' },
      { value: '30+', label: 'AI use cases identified' },
      { value: '2', label: 'designers mentored' },
    ],
    points: [
      'Led design for Modern Data Stack and Cliff.ai, a business observability platform with KPI dashboards and anomaly detection',
      'Identified 30+ AI use cases and led the design for adding AI to Results, working with leadership to fit it into existing workflows',
      'Led the design of watching an OKR in Results, requested by Adobe: people can keep up with an OKR without being added to it. From customer calls to launch within a quarter',
      'Worked across four B2B SaaS products for OKRs, KPIs and strategic decisions: Cliff.ai (Signals), Results, Singularity and Modern Data Stack',
      'Helped shape early concepts for Singularity with the leadership team, using customer feedback to improve the product',
      'Managed and mentored two junior designers, reviewing their work and setting design standards',
    ],
    showProjects: true,
    projectsCompany: 'Quantive',
  },
  {
    role: 'Industrial Design Intern',
    company: 'Maker’s Asylum',
    duration: 'Mar to May 2022',
    location: 'North Goa, India',
    summary: 'I designed the interface for a learning platform and worked on packaging and outreach.',
    points: [
      'Designed the UI for the new DIY Hour website and learning management system',
      'Planned outreach and came up with packaging ideas for the toolbox and monthly DIY Hour box',
      'Helped collect research data for an upcoming foundation initiative',
    ],
  },
  {
    role: 'User Experience Intern',
    company: 'Indigo Consulting',
    duration: 'May to Aug 2020',
    location: 'Mumbai, remote',
    summary: 'I learned UX foundations at an agency, working with fintech and e-commerce brands.',
    points: [
      'Audited, evaluated and wireframed digital experiences for Indian and international fintech brands',
      'Reviewed and improved the online buying experience for e-commerce and pharmaceutical companies',
    ],
  },
];

const skillGroups = [
  {
    category: 'Design',
    tile: 'bg-[var(--color-powder)] text-[var(--color-text-primary)]',
    pill: 'bg-white',
    skills: ['Product design', 'Design systems', 'UX strategy', 'User research', 'Wireframing', 'Prototyping', 'Visual design', 'Information architecture', 'Interaction design', 'Accessibility (WCAG)'],
  },
  {
    category: 'Working with people',
    tile: 'bg-[var(--color-mustard-soft)] text-[var(--color-text-primary)]',
    pill: 'bg-white',
    skills: ['Cross-functional teams', 'Global teams', 'Design-to-dev handoff', 'Stakeholder communication', 'Mentoring designers', 'Design reviews', 'Product strategy'],
  },
  {
    category: 'Tools',
    tile: 'bg-[var(--color-text-primary)] text-white',
    pill: 'bg-white/10',
    skills: ['Figma', 'Design tokens', 'Claude Code', 'AI-assisted development', 'React and Next.js', 'MCP servers', 'Linear', 'Notion', 'Miro', 'Vercel'],
  },
];

const education = [
  {
    title: 'Bachelor’s in Design, Industrial Design',
    meta: 'Avantika University, 2017 to 2021',
    description: 'Where I learned to design, from physical products to digital interfaces.',
  },
];

const interests = [
  {
    title: 'Learning right now',
    description: 'Learning how to make AI tools understand and respect design intent, and going deeper into front-end code.',
  },
  {
    title: 'Travel and photography',
    description: 'Exploring new places, taking photos and finding the local food.',
  },
  { title: 'Cooking', description: 'Italian and Indian. Two kitchens, endless experiments.' },
  { title: 'Home gardening', description: 'Growing things from scratch, on screen and in soil.' },
];

// ============================================
// PIECES
// ============================================

const H2 = 'text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight';

function JourneyVisual() {
  return (
    <figure>
      <ol className="flex items-end gap-2 sm:gap-3 h-64 sm:h-80">
        {journey.map(({ place, added, height, color }) => (
          <li
            key={place}
            className={`flex-1 min-w-0 ${height} ${color} flex flex-col justify-end rounded-t-xl p-2.5 sm:p-4 text-[var(--color-text-primary)]`}
          >
            <span className="text-sm sm:text-lg font-semibold leading-tight">{added}</span>
            <span className="mt-1 text-xs sm:text-sm">{place}</span>
          </li>
        ))}
      </ol>
      <figcaption className="pt-3 border-t-2 border-[var(--color-text-primary)] text-sm text-[var(--color-text-secondary)]">
        What each step added to how I work
      </figcaption>
    </figure>
  );
}

// `company` matches `company` in src/lib/projects.ts
function ProjectLinks({ company }: { company: string }) {
  return (
    <div className="grid sm:grid-cols-3 gap-4 mt-8">
      {projects
        .filter((project) => project.company === company)
        .map((project) => (
        <Link
          key={project.slug}
          href={`/work/${project.slug}`}
          className="group block rounded-xl overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-accent)] transition-colors"
        >
          <div className={`relative aspect-[2/1] overflow-hidden bg-gradient-to-br ${project.gradient} pt-[6%] px-[7%]`}>
            <div className="relative aspect-[1440/900] rounded-t-lg overflow-hidden shadow-[0_12px_32px_-8px_rgba(15,28,46,0.35)]">
              <Image
                src={project.image.src}
                alt={project.image.alt}
                fill
                sizes="(min-width: 640px) 320px, 85vw"
                className="object-cover object-top"
              />
            </div>
          </div>
          <span className="block px-4 py-3 font-medium text-[var(--color-text-primary)] underline decoration-2 decoration-[var(--color-mustard)] underline-offset-4 group-hover:decoration-[var(--color-accent)] transition-colors">
            {project.name}
          </span>
        </Link>
      ))}
    </div>
  );
}

function ExperienceRow({ exp }: { exp: Experience }) {
  return (
    <article className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-20 gap-y-6 py-12 border-t border-[var(--color-border)]">
      <header>
        <div className="lg:sticky lg:top-28">
          <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">{exp.company}</h3>
          <p className="mt-1 text-lg text-[var(--color-text-primary)]">{exp.role}</p>
          <p className="mt-3 text-[var(--color-text-secondary)]">{exp.duration}</p>
          <p className="text-[var(--color-text-secondary)]">{exp.location}</p>
          {exp.isCurrent && (
            <span className="inline-block mt-4 px-3 py-1 text-sm font-medium text-[var(--color-text-primary)] bg-[var(--color-mustard)] rounded-full">
              Current role
            </span>
          )}
        </div>
      </header>

      <div>
        <p className="text-lg text-[var(--color-text-primary)] leading-relaxed">{exp.summary}</p>

        {exp.metrics && (
          <dl className="flex flex-wrap gap-x-10 gap-y-4 mt-6">
            {exp.metrics.map(({ value, label }) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="text-sm text-[var(--color-text-secondary)]">{label}</dt>
                <dd className="text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>
        )}

        {exp.points.length > 0 && (
          <ul className="mt-6 space-y-3 list-disc list-outside pl-5 marker:text-[var(--color-mustard)] text-[var(--color-text-secondary)] leading-relaxed">
            {exp.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}

        {exp.groups?.map((group) => (
          <div key={group.title} className="mt-8">
            <h4 className="text-base font-semibold text-[var(--color-text-primary)]">{group.title}</h4>
            <ul className="mt-3 space-y-3 list-disc list-outside pl-5 marker:text-[var(--color-mustard)] text-[var(--color-text-secondary)] leading-relaxed">
              {group.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        ))}

        {exp.more && (
          <p className="mt-6">
            <Link
              href={exp.more.href}
              className="font-medium text-[var(--color-text-primary)] underline decoration-[var(--color-mustard)] decoration-2 underline-offset-4 hover:decoration-[var(--color-text-primary)] transition-colors"
            >
              {exp.more.label} →
            </Link>
          </p>
        )}

        {exp.showProjects && (
          <>
            <ProjectLinks company={exp.projectsCompany ?? exp.company} />
            {exp.company === 'Bridge' && (
            <p className="mt-6 text-[var(--color-text-secondary)]">
              The handbook itself is public:{' '}
              <a
                href="https://handbook.brdg.app"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-[var(--color-text-primary)] underline decoration-2 decoration-[var(--color-mustard)] underline-offset-4 hover:decoration-[var(--color-accent)] transition-colors"
              >
                handbook.brdg.app
              </a>
            </p>
            )}
          </>
        )}
      </div>
    </article>
  );
}

// ============================================
// PAGE
// ============================================

export default function KnowMore() {
  return (
    <>
      <Header />
      <main>
        <section className="bg-[var(--color-powder)] pt-32 md:pt-40 pb-16 md:pb-20">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <HeroReveal className="grid lg:grid-cols-2 gap-14 lg:gap-16 items-end">
              <div>
                <HeroItem>
                  <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.03em] text-balance mb-6">
                    From physical products to shipping digital ones
                  </h1>
                </HeroItem>
                <HeroItem>
                  <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-9 max-w-xl">
                    I&apos;m a product designer with 5+ years of experience. I started in industrial
                    design, moved through UX and B2B SaaS, and now design products and build them
                    in code.
                  </p>
                </HeroItem>
                <HeroItem>
                  <div className="flex flex-col sm:flex-row sm:flex-wrap gap-3">
                    <a
                      href="/aman-soni-resume.pdf"
                      download
                      className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium whitespace-nowrap text-[var(--color-text-primary)] bg-[var(--color-mustard)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
                    >
                      Download resume (PDF)
                    </a>
                    <a
                      href="/aman-soni-cover-letter.pdf"
                      download
                      className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium whitespace-nowrap text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-colors duration-200"
                    >
                      Download cover letter (PDF)
                    </a>
                    <Link
                      href="/work"
                      className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium whitespace-nowrap text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-colors duration-200"
                    >
                      View my work
                    </Link>
                  </div>
                </HeroItem>
              </div>
              <HeroItem>
                <JourneyVisual />
              </HeroItem>
            </HeroReveal>
          </div>
        </section>

        <SectionReveal className="py-20 md:py-28 bg-[var(--color-bg-elevated)]">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <h2 className={`${H2} mb-12`}>Experience</h2>
            {experiences.map((exp) => (
              <ExperienceRow key={exp.company} exp={exp} />
            ))}
          </div>
        </SectionReveal>

        <SectionReveal className="py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <h2 className={`${H2} mb-12`}>Skills and tools</h2>
            <StaggerContainer className="grid lg:grid-cols-3 gap-6">
              {skillGroups.map(({ category, tile, pill, skills }) => (
                <StaggerItem key={category} className={`rounded-2xl p-6 md:p-7 ${tile}`}>
                  <h3 className="text-xl font-semibold tracking-tight mb-5">{category}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {skills.map((skill) => (
                      <li key={skill} className={`px-3 py-1.5 text-sm font-medium rounded-full ${pill}`}>
                        {skill}
                      </li>
                    ))}
                  </ul>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </SectionReveal>

        <SectionReveal className="py-20 md:py-28 bg-[var(--color-bg-elevated)]">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 grid lg:grid-cols-2 gap-16 lg:gap-20">
            <div>
              <h2 className={`${H2} mb-8`}>Education</h2>
              {education.map(({ title, meta, description }) => (
                <div key={title} className="py-5 border-t border-[var(--color-border)]">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{title}</h3>
                  <p className="mt-0.5 text-[var(--color-text-tertiary)]">{meta}</p>
                  <p className="mt-2 text-[var(--color-text-secondary)] leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
            <div>
              <h2 className={`${H2} mb-8`}>Outside the job</h2>
              {interests.map(({ title, description }) => (
                <div key={title} className="py-5 border-t border-[var(--color-border)]">
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{title}</h3>
                  <p className="mt-1 text-[var(--color-text-secondary)] leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </SectionReveal>

        <CTA />
      </main>
      <Footer />
    </>
  );
}
