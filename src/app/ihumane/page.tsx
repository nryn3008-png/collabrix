'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SectionReveal, HeroReveal, HeroItem } from '@/lib/motion';

/* ─── Icons (stroke style, colour from the parent) ─── */

function IconArrowOut({ className = '' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

const linkClass =
  'font-medium text-[var(--color-text-primary)] underline decoration-[var(--color-mustard)] decoration-2 underline-offset-4 hover:decoration-[var(--color-text-primary)] transition-colors';

function Band({
  tone = 'bg',
  label,
  title,
  intro,
  children,
}: {
  tone?: 'bg' | 'white';
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  const bg = tone === 'white' ? 'bg-[var(--color-bg-elevated)]' : 'bg-[var(--color-bg)]';
  return (
    <SectionReveal className={`${bg} py-20 md:py-28`}>
      <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
        <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">{label}</p>
        <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight max-w-3xl text-balance">
          {title}
        </h2>
        {intro && (
          <p className="mt-5 text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">{intro}</p>
        )}
        <div className="mt-12">{children}</div>
      </div>
    </SectionReveal>
  );
}

/* ─── Content ─── */

const heroNumbers = [
  { value: '10', label: 'modules in 5 categories, from UI design to code review' },
  { value: '306', label: 'rules written for agents, 106 of them free' },
  { value: '12', label: 'tools on the server an agent connects to' },
];

const ruleParts = [
  { name: 'Rule', text: 'What to do, as specifically as possible.' },
  { name: 'Why', text: 'What happens to a real person if the agent doesn’t.' },
  { name: 'Agent trap', text: 'The specific way agents get this wrong.' },
  { name: 'Check', text: 'How to verify it, ideally something the agent can run.' },
];

const categories = [
  { name: 'Core', modules: ['Working with your human'] },
  { name: 'Design', modules: ['UI design', 'UX design', 'Graphics and images'] },
  { name: 'Engineering', modules: ['Code craft', 'Front-end build', 'Code review', 'QA and testing'] },
  { name: 'Product', modules: ['Product thinking'] },
  { name: 'Writing', modules: ['Copy and UX writing'] },
];

const experiment = [
  { what: 'Colors typed by hand', without: '41', withIt: '0' },
  { what: 'Different spacing values', without: '48', withIt: '3' },
  { what: 'Different font sizes', without: '15', withIt: '5' },
  { what: 'Notes left for the next agent', without: 'None', withIt: 'A design file' },
];

/* ─── Page ─── */

export default function IhumanePage() {
  return (
    <>
      <Header />
      <main>
        {/* ━━━ Hero ━━━ */}
        <section className="bg-[var(--color-powder)] pt-28 md:pt-36 pb-16 md:pb-20">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <HeroReveal>
              <HeroItem>
                <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-4">
                  ihumane.ai · A personal project · Early preview · 2026
                </p>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.03em] text-balance max-w-4xl">
                  Human know-how, written for AI agents
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-6 text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                  ihumane is something I’m building on my own. It takes what experienced designers, engineers,
                  product managers and writers know by instinct, and rewrites it as rules and checks an AI agent can
                  run, so the work agents do is made for people.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://ihumane.ai"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
                  >
                    Visit ihumane.ai
                    <IconArrowOut className="w-4 h-4" />
                  </a>
                  <a
                    href="https://ihumane.ai/experiments/01-settings-page/RESULTS.md"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-all duration-200"
                  >
                    Read the first experiment
                    <IconArrowOut className="w-4 h-4" />
                  </a>
                </div>
              </HeroItem>
              <HeroItem>
                <dl className="mt-12 pt-8 border-t border-[var(--color-border)] grid sm:grid-cols-3 gap-x-10 gap-y-6">
                  {heroNumbers.map((n) => (
                    <div key={n.label} className="flex flex-col-reverse">
                      <dt className="mt-1 text-sm text-[var(--color-text-secondary)] max-w-[15rem]">{n.label}</dt>
                      <dd className="text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight">{n.value}</dd>
                    </div>
                  ))}
                </dl>
              </HeroItem>
              <HeroItem>
                <figure className="mt-12">
                  <div className="rounded-xl overflow-hidden border border-[var(--color-border)] shadow-[0_20px_50px_-24px_rgba(15,28,46,0.35)]">
                    <Image
                      src="/ihumane/cover.png"
                      alt="The ihumane cover: the words Human know-how, written for agents, with design, code, product and writing listed below and the address ihumane.ai/mcp"
                      width={1200}
                      height={630}
                      priority
                      sizes="(min-width: 1120px) 1056px, 92vw"
                      className="w-full h-auto"
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
                    ihumane has its own look, separate from this site.
                  </figcaption>
                </figure>
              </HeroItem>
            </HeroReveal>
          </div>
        </section>

        {/* ━━━ Why ━━━ */}
        <Band tone="white" label="Why I’m building it" title="Agents make work that looks finished and isn’t">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-8 text-lg text-[var(--color-text-secondary)] leading-relaxed">
            <div className="space-y-5">
              <p>
                Almost everything written about doing good work for other people, such as UX laws, design systems,
                coding standards and writing guides, was written by humans, for humans. It assumes eyes, memory,
                taste and years of experience.
              </p>
              <p>
                Agents learn from it anyway and fill the gaps by guessing. The result looks right on screen and is
                messy underneath: colors and sizes typed by hand, the same button built three ways, and what the
                person meant, missed.
              </p>
            </div>
            <div className="space-y-5">
              <p>
                People who build with agents end up correcting the same things again and again. I think a person
                shouldn’t have to work out how to get good work from an agent.
              </p>
              <p className="pl-5 border-l-2 border-[var(--color-mustard)] text-[var(--color-text-primary)]">
                It’s for anyone who builds products with AI coding agents, such as Claude Code or Cursor.
              </p>
            </div>
          </div>
        </Band>

        {/* ━━━ How ━━━ */}
        <Band
          label="How it works"
          title="One address, and the agent looks up the rule it needs"
          intro="A person adds one address to their agent. From then on the agent asks ihumane at the start of a task, while it builds, and before it says it’s done."
        >
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ruleParts.map((part, i) => (
              <div key={part.name} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <p className="text-sm font-medium text-[var(--color-text-secondary)]">Part {i + 1}</p>
                <h3 className="mt-2 text-xl font-semibold text-[var(--color-text-primary)] tracking-tight">{part.name}</h3>
                <p className="mt-3 text-[var(--color-text-secondary)] leading-relaxed">{part.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm text-[var(--color-text-secondary)]">Every rule has the same four parts.</p>

          <h3 className="mt-16 text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">The ten modules</h3>
          <dl className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-8">
            {categories.map((category) => (
              <div key={category.name}>
                <dt className="text-sm font-medium text-[var(--color-text-secondary)] pb-3 border-b border-[var(--color-border)]">
                  {category.name}
                </dt>
                {category.modules.map((module) => (
                  <dd key={module} className="mt-3 text-[var(--color-text-primary)]">
                    {module}
                  </dd>
                ))}
              </div>
            ))}
          </dl>
          <p className="mt-10 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            Every module has a free start, and Working with your human is free in full. A paid plan is announced but
            not open yet.
          </p>
        </Band>

        {/* ━━━ Experiment ━━━ */}
        <Band
          tone="white"
          label="First experiment"
          title="The same task, with and without ihumane"
          intro="Two agents on the same model built the same settings page. One read the UI design module first. On screen both looked good. Underneath they were very different."
        >
          <div className="rounded-2xl border border-[var(--color-border)] overflow-hidden max-w-3xl">
            <div className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-4 px-6 py-4 bg-[var(--color-bg)] text-sm font-medium text-[var(--color-text-secondary)]">
              <p>Measured in the code</p>
              <p>Without</p>
              <p>With ihumane</p>
            </div>
            {experiment.map((row) => (
              <div
                key={row.what}
                className="grid grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)] gap-x-4 px-6 py-4 border-t border-[var(--color-border)] items-baseline"
              >
                <p className="text-[var(--color-text-secondary)]">{row.what}</p>
                <p className="text-xl font-semibold text-[var(--color-text-secondary)]">{row.without}</p>
                <p className="text-xl font-semibold text-[var(--color-text-primary)]">{row.withIt}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            One run each, so it shows a direction, not proof. The module also took about twice as long. I then
            reviewed the result as a designer, and what I spotted became new rules and checks.
          </p>
        </Band>

        {/* ━━━ My part ━━━ */}
        <Band label="My part" title="A designer in the loop">
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'The idea and the decisions',
                text: 'I came up with ihumane and decided what it covers, how it’s organised, which modules come first and what’s free.',
              },
              {
                title: 'Review that becomes rules',
                text: 'I review what agents make. When I spot a problem, it becomes a rule, and where possible a check an agent can run.',
              },
              {
                title: 'Built with an AI agent',
                text: 'The code and the module text were written with an AI agent under my direction and review, which is the point of the product.',
              },
            ].map((card) => (
              <div key={card.title} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{card.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{card.text}</p>
              </div>
            ))}
          </div>
        </Band>

        {/* ━━━ Next ━━━ */}
        <section className="bg-[var(--color-powder)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight text-balance">
              It’s live. Have a look.
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://ihumane.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
              >
                Visit ihumane.ai
                <IconArrowOut className="w-4 h-4" />
              </a>
              <Link
                href="/work"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-all duration-200"
              >
                See my other work
              </Link>
            </div>
            <p className="mt-6 text-[var(--color-text-secondary)]">
              Want to talk about it?{' '}
              <Link href="/#contact" className={linkClass}>
                Get in touch
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
