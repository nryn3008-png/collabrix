'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SectionReveal, HeroReveal, HeroItem } from '@/lib/motion';

const IMG = '/case-studies/bridge-design-system';

/* ─── Icons (stroke style, colour from the parent) ─── */

function IconArrowOut({ className = '' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function IconArrowDown({ className = '' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m0 0l-6-6m6 6l6-6" />
    </svg>
  );
}

/* ─── Building blocks ─── */

const linkClass =
  'font-medium text-[var(--color-text-primary)] underline decoration-2 decoration-[var(--color-mustard)] underline-offset-4 hover:decoration-[var(--color-accent)] transition-colors';

function Band({
  tone = 'bg',
  label,
  title,
  intro,
  children,
}: {
  tone?: 'bg' | 'white' | 'powder';
  label: string;
  title: string;
  intro?: string;
  children: React.ReactNode;
}) {
  const bg =
    tone === 'white'
      ? 'bg-[var(--color-bg-elevated)]'
      : tone === 'powder'
        ? 'bg-[var(--color-powder)]'
        : 'bg-[var(--color-bg)]';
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

function Shot({
  file,
  alt,
  caption,
  crop = false,
  base = IMG,
  w,
  h,
}: {
  file: string;
  alt: string;
  caption: string;
  crop?: boolean;
  base?: string;
  w?: number;
  h?: number;
}) {
  return (
    <figure>
      <div className="rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-elevated)] shadow-[0_20px_50px_-24px_rgba(15,28,46,0.35)]">
        <Image
          src={`${base}/${file}`}
          alt={alt}
          width={w ?? (crop ? 1500 : 1800)}
          height={h ?? (crop ? 1000 : 1125)}
          sizes="(min-width: 1120px) 1056px, 92vw"
          className="w-full h-auto"
        />
      </div>
      <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">{caption}</figcaption>
    </figure>
  );
}

function Dots({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[var(--color-text-secondary)] leading-relaxed">
          <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-[var(--color-mustard)] shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

function Strong({ children }: { children: React.ReactNode }) {
  return <span className="font-medium text-[var(--color-text-primary)]">{children}</span>;
}

/* ─── Content ─── */

const heroNumbers = [
  { value: '3', label: 'apps run on it fully: Bridge OS, Directories and Portfolio' },
  { value: '59', label: 'components in one package, 45 of them in use in Bridge OS' },
  { value: '13', label: 'tools an AI agent can ask, from planning a screen to checking its code' },
];

const problemNumbers = [
  { value: '~1,280', label: 'hand-made buttons across 11 web apps' },
  { value: '330+', label: 'local copies of components' },
  { value: '28', label: 'things drawn more than one way in Bridge OS alone' },
];

// Real page-title sizes found in Bridge OS before the system
const titleSizes = [
  { px: 22, where: 'Outcomes, Activity, Settings' },
  { px: 24, where: 'Network' },
  { px: 28, where: 'Admin, Log in' },
  { px: 16, where: 'Your intros' },
];

const research = [
  {
    title: 'Talked to the engineers',
    text: 'They were the ones stuck, so I asked how they were building screens and where they lost time.',
  },
  {
    title: 'Read all 12 codebases',
    text: 'I recorded what each was built on, which parts it had copied, and how its colors were set up.',
  },
  {
    title: 'Reviewed all 26 Bridge OS screens',
    text: 'I listed everything drawn more than one way, with where each version appeared.',
  },
  {
    title: 'Checked the earlier design system in Figma',
    text: 'It was made before we built with AI, and showed what had already been decided.',
  },
  {
    title: 'Looked at public design systems',
    text: 'Before starting, I read how other teams publish and organise theirs, to see what a good one covers. Bridge’s structure, rules and components are its own.',
  },
];

const decisions = [
  {
    title: 'Design the answer for an agent to ask, not a person to read',
    need: 'Engineers build through AI agents, so a handbook nobody opens changes nothing.',
    choice:
      'A server that agents connect to. One starting point tells an agent what Bridge is, which rules apply and which path to take for its task. It also tells the agent to check which package version the app is on, and to upgrade first if it’s old.',
    tradeoff:
      'I was designing for two readers at once. A page that reads well to a person can still leave an agent stuck, and that caused a lot of back and forth.',
  },
  {
    title: 'Variants before new components',
    need: 'Twelve apps each wanted slightly different tables, menus and filters.',
    choice:
      'A near-copy becomes an option on a component that exists. A new component is added only when two places need it and nothing existing fits.',
    tradeoff: 'Each component does more, so its options and its page take longer to get right.',
  },
  {
    title: 'Settle what exists instead of redesigning it',
    need: 'The core product was live, and people already knew how it looked.',
    choice:
      'Bridge OS became the standard. I wrote its 28 inconsistencies as choices, each with its options and where each was used, then settled them one by one.',
    tradeoff: 'The system inherits Bridge OS’s look, including parts I might have drawn differently from scratch.',
  },
  {
    title: 'Let the system say “we don’t have that”',
    need: 'When no component fits, an agent will invent one.',
    choice: 'The system says what’s missing, what to use for now, and who to tell.',
    tradeoff: 'Teams sometimes wait for a component instead of building their own.',
  },
];

const tests = [
  {
    tried: 'Check a short code sample with several broken rules',
    before: '“No problems found”',
    after: '7 problems found, each with how to fix it',
  },
  {
    tried: '“Pick a date for a meeting”',
    before: 'Four unrelated components',
    after: 'The date picker, marked as a strong match',
  },
  {
    tried: '“Choose one of three plans with radio buttons”',
    before: 'Four components, with no warning that none fit',
    after: 'Says there’s no radio group, and what to use instead',
  },
];

const reflections = [
  {
    title: 'I should have built this first',
    text: 'We started the rebuild in January and relied on instruction files for the AI. If the package and handbook had existed then, the apps would have been consistent from the start. Now each one has to be moved over.',
  },
  {
    title: 'A person still has to check',
    text: 'An agent can move most of an app onto the system, but it misses things. Someone has to stay in the loop.',
  },
  {
    title: 'Next time, I’d start with the agent',
    text: 'Most of the building is done by agents, with a person directing. I began by assuming people would find their way and agents would follow. It was the other way round, and understanding how agents read and use a system took the most time. I’d still design for people, but I’d work out the agent’s side first.',
  },
  {
    title: 'A design system can live beyond Figma',
    text: 'This project taught me how a design system is built when the team no longer works from design files. The components, the rules and the guidance live in code, and MCP tools let an agent use them directly. It’s where I think design systems are heading.',
  },
];

/* ─── Page ─── */

export default function BridgeDesignSystemCaseStudy() {
  return (
    <>
      <Header />
      <main>
        {/* ━━━ Hero ━━━ */}
        <section className="bg-[var(--color-powder)] pt-28 md:pt-36 pb-16 md:pb-20">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <HeroReveal>
              <HeroItem>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors group mb-10"
                >
                  <svg className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                  </svg>
                  Back to work
                </Link>
              </HeroItem>
              <HeroItem>
                <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-4">
                  Bridge design system · Product designer, working alone · 2026
                </p>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.03em] text-balance max-w-4xl">
                  A design system built beyond Figma, for people and AI agents
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-6 text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                  We were building Bridge’s apps with AI, with no screens and no handoffs, and every app came out
                  looking different. I built a design system that lives in code, not in a design file. The apps install
                  it and AI agents can ask it, so engineers no
                  longer have to decide which button to use.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row gap-3">
                  <a
                    href="https://handbook.brdg.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
                  >
                    Open the handbook
                    <IconArrowOut className="w-4 h-4" />
                  </a>
                  <a
                    href="https://www.npmjs.com/package/@brdgapp/ui"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-all duration-200"
                  >
                    See the package on npm
                    <IconArrowOut className="w-4 h-4" />
                  </a>
                </div>
              </HeroItem>
              <HeroItem>
                <dl className="mt-14 grid sm:grid-cols-3 gap-x-10 gap-y-8 border-t border-[var(--color-powder-strong)] pt-8">
                  {heroNumbers.map((n) => (
                    <div key={n.label}>
                      <dd className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                        {n.value}
                      </dd>
                      <dt className="mt-2 text-[var(--color-text-secondary)] leading-snug max-w-[16rem]">{n.label}</dt>
                    </div>
                  ))}
                </dl>
              </HeroItem>
              <HeroItem className="mt-14">
                <Shot
                  file="home.jpg"
                  alt="The Bridge handbook home page, titled Bridge design system, with color swatches, type and a sample card"
                  caption="The handbook at handbook.brdg.app. It’s public, so you can open it."
                />
              </HeroItem>
            </HeroReveal>
          </div>
        </section>

        {/* ━━━ Context ━━━ */}
        <Band tone="white" label="Context" title="Building with AI was fast, but it removed the handoff">
          <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-20 gap-y-12">
            <div className="space-y-5 text-lg text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                Bridge makes software for venture networks. In January 2026 we began rebuilding the core app and
                splitting it into mini apps, each for one use case and one group of users: introductions,
                fundraising, jobs, perks and more.
              </p>
              <p>
                We built them with AI agents: coding assistants, such as Claude Code, that write the interface from an
                engineer’s description. That made building fast, but it removed the usual steps. There were no design
                screens and no handoffs, so engineers had no direction on which button, table or component to use.
              </p>
              <p>
                Design guidance did exist, as instruction files for the AI. It wasn’t enough. Every app, and often
                every screen, came out looking different.
              </p>
              <p className="text-[var(--color-text-primary)] font-medium border-l-4 border-[var(--color-mustard)] pl-5">
                To change a button, someone had to find every button in every app and change each one by hand.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I had to work within</h3>
              <Dots
                items={[
                  'A deadline from the CEO: the core was built in 15 to 20 days',
                  'I was solely responsible for it',
                  'Every app lives in its own codebase, so a shared folder wouldn’t work',
                  'The apps ran on different versions of the same tools, and several needed an upgrade first',
                  'The core product was live, so it had to move without visibly changing for users',
                ]}
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Problem ━━━ */}
        <Band
          label="Users and the problem"
          title="Nobody knew which button to use, so everyone made their own"
          intro="The system had three audiences: engineers building the apps, the AI agents writing most of the interface, and the people using Bridge, who expect its apps to feel like one product."
        >
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'Engineers were left to guess',
                text: 'They told me they spent a lot of time looking at other websites to work out how to build basic parts, and still chose the wrong ones, such as radio buttons where a switch belonged.',
              },
              {
                title: 'AI doesn’t reuse parts unless it’s told to',
                text: 'Asked for a screen, an agent hand-makes each part from scratch. Nothing matched, and several apps carried old instructions that pointed agents the wrong way.',
              },
              {
                title: 'Even one app disagreed with itself',
                text: 'In the 26 screens of Bridge OS, cards were split almost evenly between two corner sizes, 50 to 49, and icon squares came in five sizes.',
              },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{c.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>

          <dl className="mt-10 grid sm:grid-cols-3 gap-6">
            {problemNumbers.map((n) => (
              <div key={n.label} className="rounded-2xl bg-[var(--color-powder)] p-7">
                <dd className="text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight">{n.value}</dd>
                <dt className="mt-2 text-[var(--color-text-secondary)] leading-snug">{n.label}</dt>
              </div>
            ))}
          </dl>

          <div className="mt-16 grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-16 gap-y-10 items-start">
            <figure>
              <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7 space-y-6">
                {titleSizes.map((t) => (
                  <div key={t.px} className="flex items-baseline justify-between gap-4 border-b border-[var(--color-border-subtle)] pb-5 last:border-0 last:pb-0">
                    <span className="font-bold text-[var(--color-text-primary)] leading-none" style={{ fontSize: t.px }}>
                      Page title
                    </span>
                    <span className="text-sm text-[var(--color-text-secondary)] text-right">
                      {t.px}px · {t.where}
                    </span>
                  </div>
                ))}
              </div>
              <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
                Page titles in Bridge OS came in four sizes, shown here at their real sizes. Nobody had chosen that.
              </figcaption>
            </figure>
            <Shot
              file="migrating.jpg"
              crop
              alt="A table in the handbook counting hand-made buttons, tooltips and local component copies in each Bridge app"
              caption="The count for each app, as published in the handbook. Each copy can drift: its own size, color and hover, and often no keyboard focus."
            />
          </div>
        </Band>

        {/* ━━━ Research ━━━ */}
        <Band tone="white" label="Research" title="The evidence was in the products and the people building them">
          <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-20 gap-y-12">
            <ol className="space-y-7">
              {research.map((r, i) => (
                <li key={r.title} className="flex gap-5">
                  <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-mustard)] text-[var(--color-text-primary)] font-semibold shrink-0">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{r.title}</h3>
                    <p className="mt-1 text-[var(--color-text-secondary)] leading-relaxed">{r.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="space-y-8">
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I learned</h3>
                <Dots
                  items={[
                    'Engineers didn’t want more guidance to read. They wanted not to have to think about the interface at all.',
                    'Most differences were accidents, not decisions.',
                    'Written guidance goes stale. Some recorded contrast figures were wrong when I measured them: white on Bridge’s red was 4.41:1, just under the 4.5:1 accessibility minimum.',
                  ]}
                />
              </div>
              <div className="rounded-2xl bg-[var(--color-mustard-soft)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">What changed my mind</h3>
                <p className="text-[var(--color-text-primary)] leading-relaxed">
                  I assumed one or two kinds of table would be enough. Looking across all 12 apps showed many more
                  needs. That gave me a rule I used everywhere: before adding a component, ask whether it’s really an
                  option on one that exists.
                </p>
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Define + Explore ━━━ */}
        <Band
          label="Defining it"
          title="One place to get the right part and the rule for using it"
          intro="People and agents building Bridge’s apps had no single, current place to find the right component, so each app made its own."
        >
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Success would mean</h3>
              <Dots
                items={[
                  'An engineer can ask their agent for a screen without choosing any components',
                  'Apps use shared components instead of their own copies',
                  'An agent can tell when its code breaks the rules',
                  'The core product moves over without users noticing',
                ]}
              />
            </div>
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I left out</h3>
              <Dots
                items={[
                  'A visual redesign. The goal was to agree on one Bridge, not invent a new one',
                  'The native mobile app, which follows the colors, wording and icons but can’t use web components',
                  'Browser extensions and embedded chat, which run inside other people’s pages',
                ]}
              />
            </div>
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Principles</h3>
              <Dots
                items={[
                  <><Strong>One of each.</Strong> One button, one menu, one table</>,
                  <><Strong>Fix the system first.</Strong> If it can’t do something, improve it for everyone</>,
                  <><Strong>The look comes from options.</Strong> Apps adapt to the system, not the other way round</>,
                ]}
              />
            </div>
          </div>

          <div className="mt-16 grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-16 gap-y-10 items-center">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                Why a package, and not more documents
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-5">
                Instruction files for the AI were what we already had, and agents still hand-made every part. An
                installable package gives every app the same parts, and each app updates when it’s ready.
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                The handbook, the agent server and the package all come from one source, so they can’t disagree.
              </p>
            </div>
            <figure>
              <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-6 md:p-8">
                <div className="rounded-xl bg-[var(--color-accent)] text-white text-center px-5 py-4">
                  <p className="font-semibold">One source</p>
                  <p className="text-sm text-white/80 mt-0.5">Components, rules and guidance, written once</p>
                </div>
                <div className="flex justify-center py-3 text-[var(--color-text-tertiary)]">
                  <IconArrowDown className="w-5 h-5" />
                </div>
                <div className="grid sm:grid-cols-3 gap-3">
                  {[
                    { name: 'Handbook', who: 'People read it' },
                    { name: 'Agent server', who: 'AI agents ask it' },
                    { name: 'Package', who: 'Apps install it' },
                  ].map((o) => (
                    <div key={o.name} className="rounded-xl bg-[var(--color-powder)] px-4 py-4 text-center">
                      <p className="font-semibold text-[var(--color-text-primary)]">{o.name}</p>
                      <p className="text-sm text-[var(--color-text-secondary)] mt-0.5">{o.who}</p>
                    </div>
                  ))}
                </div>
              </div>
              <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
                How the system is put together.
              </figcaption>
            </figure>
          </div>
        </Band>

        {/* ━━━ Decisions ━━━ */}
        <Band tone="white" label="Key design decisions" title="Four decisions that shaped it">
          <div className="space-y-6">
            {decisions.map((d, i) => (
              <article
                key={d.title}
                className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-16 gap-y-6 rounded-2xl border border-[var(--color-border)] p-7 md:p-9"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-2">Decision {i + 1}</p>
                  <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight text-balance">
                    {d.title}
                  </h3>
                </div>
                <dl className="space-y-5">
                  {[
                    ['The need', d.need],
                    ['What I chose', d.choice],
                    ['The trade-off', d.tradeoff],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-sm font-semibold text-[var(--color-text-primary)]">{k}</dt>
                      <dd className="mt-1 text-[var(--color-text-secondary)] leading-relaxed">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <div className="mt-16 grid lg:grid-cols-2 gap-x-12 gap-y-12 items-start">
            <figure>
              <div className="rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] p-6 md:p-7 space-y-4">
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">An engineer asks their agent</p>
                  <p className="rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-4 py-3 text-[var(--color-text-primary)]">
                    People need to pick a date for a meeting. What should I use?
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">The agent asks the handbook</p>
                  <p className="rounded-xl bg-[var(--color-accent)] px-4 py-3 font-mono text-sm text-white break-words">
                    recommend_for_job(&quot;pick a date for a meeting&quot;)
                  </p>
                </div>
                <div>
                  <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-1.5">The handbook answers</p>
                  <div className="rounded-xl bg-[var(--color-powder)] px-4 py-4 space-y-2 text-[var(--color-text-primary)]">
                    <p className="font-semibold">DatePicker · strong match</p>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed">
                      “DatePicker is a date field: people type a date or pick one from the calendar button at its end.”
                    </p>
                    <p className="text-[var(--color-text-secondary)] leading-relaxed">
                      Use SegmentedControl instead for a set period like the last 7, 28 or 90 days.
                    </p>
                  </div>
                </div>
              </div>
              <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
                Decision 1 in use. The request and the answer are from the live server, shortened.
              </figcaption>
            </figure>
            <Shot
              file="tools.jpg"
              crop
              alt="The handbook page listing the tools the server offers to AI agents, such as orient, plan_screen and check_code"
              caption="What an agent can ask for: a plan for a screen, the right component, the right icon, and a check of its code."
            />
          </div>
        </Band>

        {/* ━━━ Test and iterate ━━━ */}
        <Band
          label="Test and iterate"
          title="It looked finished. Then I tested it the way an agent would use it"
          intro="Two weeks after the first release, the server was tested with about 45 real requests, the way an agent inside an app would make them."
        >
          <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] overflow-hidden">
            <div className="hidden md:grid grid-cols-3 gap-6 px-7 py-4 bg-[var(--color-powder)] text-sm font-semibold text-[var(--color-text-primary)]">
              <p>What was tried</p>
              <p>19 November</p>
              <p>18 December</p>
            </div>
            {tests.map((t) => (
              <div key={t.tried} className="grid md:grid-cols-3 gap-x-6 gap-y-3 px-7 py-6 border-t border-[var(--color-border)] first:border-0 md:first:border-t">
                <p className="font-medium text-[var(--color-text-primary)]">{t.tried}</p>
                <p className="text-[var(--color-text-secondary)]">
                  <span className="md:hidden font-semibold text-[var(--color-text-primary)]">19 November: </span>
                  {t.before}
                </p>
                <p className="text-[var(--color-text-primary)]">
                  <span className="md:hidden font-semibold">18 December: </span>
                  <span className="bg-[var(--color-mustard-soft)] rounded px-1.5 py-0.5 box-decoration-clone">{t.after}</span>
                </p>
              </div>
            ))}
          </div>

          <div className="mt-12 grid lg:grid-cols-2 gap-x-16 gap-y-10">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                The worst failure was a check that said “all good”
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-5">
                One ordinary line of code switched the checker off for the rest of the file, and it still reported a
                clean result. A check that wrongly passes is worse than no check, so it was fixed first.
              </p>
              <Dots
                items={[
                  'The checker now lists what it checked and what it can’t judge, so a clean result isn’t mistaken for a full review',
                  'Suggestions say how sure they are, and say so when nothing fits',
                  'Components the apps were missing were added, including a date picker and file upload',
                ]}
              />
            </div>
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7 self-start">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">What an engineer found</h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-4">
                The first engineer to use it couldn’t work out how. The system assumed knowledge he didn’t have,
                because it hadn’t existed when he started on the apps.
              </p>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">
                The fix wasn’t teaching people to read the handbook better. It was making sure their agent knows how
                to use it, and adding prompts they can paste to start a task.
              </p>
            </div>
          </div>
        </Band>

        {/* ━━━ Final design ━━━ */}
        <Band
          tone="white"
          label="Final design"
          title="The system is the design work"
          intro="Organising a design system so that a team and its agents can both use it is the design work. It holds 59 components, 20 patterns and 8 page templates, each with its own page, and every example in the handbook is the real component."
        >
          <div className="space-y-14">
            <div className="grid lg:grid-cols-2 gap-x-10 gap-y-14">
              <Shot
                file="components.jpg"
                alt="The handbook’s All components page: a search box, filters for level, category and status, and a card for each component with one line on what it’s for"
                caption="All 59 components, each with one line on what it’s for, its level and how settled it is."
              />
              <Shot
                file="type.jpg"
                alt="The Typography page in the handbook: the Mulish typeface, its four weights and what each weight is used for"
                caption="Type: one typeface on one ladder of sizes, and each weight has one job."
              />
            </div>
            <Shot
              file="button.jpg"
              alt="The Button page in the handbook, showing its status, where it’s used and six variants"
              caption="Every component page says what it’s for, how settled it is, and which app uses it."
            />
            <div className="grid lg:grid-cols-2 gap-x-10 gap-y-14">
              <Shot
                file="dodont.jpg"
              crop
                alt="The Button page’s do and don’t list"
                caption="Each page says when not to use a component, and what to use instead."
              />
              <Shot
                file="colorjob.jpg"
              crop
                alt="The Color page, listing each color by its job with light and dark values"
                caption="Colors are named by their job, with light and dark values side by side."
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[var(--color-powder)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Accessibility</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  The standard is WCAG 2.2 AA. Components work by keyboard and show a clear focus ring, which Bridge
                  OS had switched off before.
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-powder)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Loading, empty and error</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  One component handles all three, so a card never disappears because its data failed to load.
                </p>
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Outcome ━━━ */}
        <Band label="Outcome" title="Engineers describe what they need, and the right part arrives">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div className="space-y-10">
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For engineers</h3>
                <Dots
                  items={[
                    'They no longer think about which component goes where, which button to use or how a screen is laid out. The base layout and the shape of a screen are already decided',
                    'Their agents don’t have to work it out either. The handbook answers them directly, with the right part and its code',
                    'Finding the right way to show a piece of data used to take them hours. Now it’s quick',
                    'A change to a button is made once, in the package, and apps get it when they update',
                  ]}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For the product</h3>
                <Dots
                  items={[
                    'Three apps run on it fully: Bridge OS, Directories and Portfolio',
                    <>
                      45 of the 59 components are in use in{' '}
                      <Link href="/work/bridge-os" className={linkClass}>
                        Bridge OS
                      </Link>
                      , the core product
                    </>,
                    'Those apps now look and behave like one product, because they share the same parts',
                  ]}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">What’s next</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  The remaining apps move over once the team’s current work on sign-in is done.
                </p>
              </div>
            </div>
            <Shot
              file="lifecycle.jpg"
              crop
              alt="The handbook’s adoption table, listing each component and how many Bridge OS files use it"
              caption="The handbook keeps its own count of which components are really in use. The button appears in 51 Bridge OS files."
            />
          </div>
          <div className="mt-16">
            <Shot
              base="/case-studies/bridge-os"
              file="intros.jpg"
              w={1280}
              h={764}
              alt="The introductions page in Bridge OS: a table of introductions with tabs, filters and status tags, all built from the design system’s components"
              caption="The system in a product: the introductions page in Bridge OS, built from its table, tabs, tags and buttons. Shown with sample data."
            />
            <p className="mt-6 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
              The agent server described here is for people building Bridge. Bridge OS has a separate one that lets
              customers’ AI agents look up their network, covered in the{' '}
              <Link href="/work/bridge-os" className={linkClass}>
                Bridge OS case study
              </Link>
              .
            </p>
          </div>
        </Band>

        {/* ━━━ Reflection ━━━ */}
        <Band tone="white" label="Reflection" title="What I learned">
          <div className="grid md:grid-cols-2 gap-6">
            {reflections.map((r) => (
              <div key={r.title} className="rounded-2xl border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{r.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            <Strong>How I built it.</Strong> React, Tailwind and Base UI, with the handbook in Next.js. I built it
            alone, with Claude Code as my coding agent: I made the design decisions and reviewed the results, and it
            wrote and checked the code with me.
          </p>
        </Band>

        {/* ━━━ Next ━━━ */}
        <section className="bg-[var(--color-powder)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight text-balance">
              The handbook is public. Have a look around.
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://handbook.brdg.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
              >
                Open the handbook
                <IconArrowOut className="w-4 h-4" />
              </a>
              <Link
                href="/work"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-all duration-200"
              >
                Back to all work
              </Link>
            </div>
            <p className="mt-6 text-[var(--color-text-secondary)]">
              Want something like this for your team?{' '}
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
