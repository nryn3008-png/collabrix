'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SectionReveal, HeroReveal, HeroItem } from '@/lib/motion';

const IMG = '/case-studies/bridge-jobs';

/* ─── Icons (stroke style, colour from the parent) ─── */

function IconArrowOut({ className = '' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14" />
    </svg>
  );
}

function IconArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 12h16m0 0l-6-6m6 6l-6 6" />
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

// A real screenshot. Click or press Enter to see it at full size.
function Shot({
  file,
  alt,
  caption,
  w = 1442,
  h = 840,
}: {
  file: string;
  alt: string;
  caption: string;
  w?: number;
  h?: number;
}) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <figure>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View full size: ${alt}`}
        className="block w-full cursor-zoom-in rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-elevated)] shadow-[0_20px_50px_-24px_rgba(15,28,46,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
      >
        <Image
          src={`${IMG}/${file}`}
          alt={alt}
          width={w}
          height={h}
          sizes="(min-width: 1120px) 1056px, 92vw"
          className="w-full h-auto"
        />
      </button>
      <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">{caption}</figcaption>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-[100] bg-[rgba(15,28,46,0.85)] flex items-center justify-center p-4 md:p-8"
          onClick={() => setOpen(false)}
        >
          <div className="w-full max-w-6xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-end mb-3">
              <button
                type="button"
                autoFocus
                onClick={() => setOpen(false)}
                className="px-4 py-2 text-sm font-medium rounded-lg bg-[var(--color-bg-elevated)] text-[var(--color-text-primary)] hover:bg-[var(--color-mustard)] transition-colors"
              >
                Close
              </button>
            </div>
            <Image
              src={`${IMG}/${file}`}
              alt={alt}
              width={w}
              height={h}
              sizes="100vw"
              className="w-full h-auto rounded-xl"
            />
          </div>
        </div>
      )}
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
  { value: '3', label: 'funds onboarded. One had no jobs page before' },
  { value: '16,000+', label: 'open jobs from about 900 companies, in one place' },
  { value: '15', label: 'hiring tools it reads jobs from, so nobody posts twice' },
];

const users = [
  {
    who: 'Fund managers',
    want: 'Give their portfolio companies one place to show open jobs, under the fund’s own name.',
    hard: 'That meant paying a separate provider for a branded jobs page, or having no page at all.',
    source: 'From the CEO, who works with the funds',
  },
  {
    who: 'Portfolio companies',
    want: 'Get their open jobs seen by people in the fund’s network.',
    hard: 'They already post jobs in their own hiring tool. Posting again somewhere else doesn’t happen.',
    source: 'From the CEO, and later from a company whose jobs went missing',
  },
  {
    who: 'Job seekers',
    want: 'Find a job at a company a fund backs, and a way in.',
    hard: 'Each company’s careers page had to be checked one by one, with no way to see who could introduce them.',
    source: 'My assumption. I didn’t talk to job seekers',
  },
];

const research = [
  {
    title: 'Took the brief from the CEO',
    text: 'He manages the relationships with funds, so what funds wanted reached me through him.',
  },
  {
    title: 'Compared three existing products',
    text: 'Getro, Consider and Wellfound. I looked at what each offers a fund and what it leaves out.',
  },
  {
    title: 'Studied how job pages are laid out',
    text: 'Job boards follow a pattern people already know: search, filters, a list, a detail page. I kept it.',
  },
  {
    title: 'Checked how companies publish jobs',
    text: 'Most use a hiring tool that publishes openings in a form software can read. Some only have a careers page.',
  },
];

const steps = [
  { title: 'Reference', text: 'How existing job pages are laid out' },
  { title: 'Paper', text: 'Quick wireframes by hand' },
  { title: 'Real screens', text: 'Built in code with Claude Code' },
  { title: 'Check by hand', text: 'Screen sizes, accessibility, every button' },
];

const settingsVersions = [
  { date: '12 March', name: 'Tabs', layout: 'tabs' as const },
  { date: '19 March', name: 'Card rows', layout: 'rows' as const },
  { date: '24 March', name: 'One form, live preview', layout: 'split' as const },
];

const decisions = [
  {
    title: 'The fund’s page should look like the fund built it',
    need: 'A fund shares this page with its companies and its network. It stands in for the page they would otherwise pay a provider for.',
    choice:
      'Each fund gets its own jobs page with its logo, colours, headline, menu and footer links, and can put it on its own web address. The settings sit beside a live preview, so a fund manager sees each change as they make it.',
    tradeoff: 'Bridge is almost invisible on the page funds share most.',
  },
  {
    title: 'A fund can hide a job on its own page without touching anyone else’s',
    need: 'One company can be backed by several funds, and each fund wants a say over what its page shows.',
    choice:
      'Hiding is tied to the fund, not to the job. The same job can be hidden on one fund’s page and still show on another’s and on the main board.',
    tradeoff: 'The same job can look different in three places, which is harder to explain when someone asks where a job went.',
  },
  {
    title: 'Put who can introduce you on every job page',
    need: 'The introduction network is the one thing other job boards don’t have.',
    choice:
      'Every job page has a card that says how many people in your network can introduce you to the company. It has three states: signed out, paths found, and none found.',
    tradeoff: 'Signed-out visitors see a prompt instead of an answer, and viewing the paths opens Bridge’s main app in a new tab.',
  },
  {
    title: 'A job board, not a hiring tool',
    need: 'Companies already track candidates in their own hiring tool.',
    choice:
      'I left candidate tracking out. Apply opens the company’s own application page, and there’s no separate view for hiring managers.',
    tradeoff: 'Funds don’t get a hiring pipeline here.',
  },
];

const loomChanges = [
  'A warm intro card on every job page',
  'A 7-day up or down count of jobs for each company',
  'Setting a company’s job source by hand',
  '“May be inactive” after three failed reads in a row',
  'Hiding a company from the job board',
  'Company cards with stage and headcount, and filters for both',
];

const reflections = [
  {
    title: 'Real data changed how I design',
    text: 'Before this I designed static screens in Figma. Here I had to work out how jobs are read, how they go wrong and how they get fixed, because that decides what a screen can honestly show. It’s the part I’m proudest of.',
  },
  {
    title: 'I heard from users second-hand',
    text: 'Feedback came through the CEO. It was real and I acted on it, but I never watched a fund manager or a job seeker use the product.',
  },
  {
    title: 'Next: tell the fund when jobs drop',
    text: 'Today a fund manager can see a drop, but only if they look. A message when a company’s jobs fall would catch it before the company notices.',
  },
  {
    title: 'I’d keep the sketches',
    text: 'The paper wireframes are gone, so the early thinking isn’t on this page. Next time I’ll photograph them as I go.',
  },
];

/* ─── Small drawings ─── */

// The three layouts the settings page went through, drawn as simple wireframes
function SettingsWire({ layout }: { layout: 'tabs' | 'rows' | 'split' }) {
  const bar = 'h-2 rounded-full bg-[var(--color-powder-strong)]';
  return (
    <div className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] p-3 h-36" aria-hidden="true">
      {layout === 'tabs' && (
        <div className="h-full flex flex-col gap-3">
          <div className="flex gap-2">
            <span className="h-4 w-12 rounded bg-[var(--color-mustard)]" />
            <span className="h-4 w-12 rounded bg-[var(--color-powder-strong)]" />
            <span className="h-4 w-12 rounded bg-[var(--color-powder-strong)]" />
            <span className="h-4 w-12 rounded bg-[var(--color-powder-strong)]" />
          </div>
          <div className="flex-1 rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-2 space-y-2">
            <div className={`${bar} w-2/3`} />
            <div className={`${bar} w-1/2`} />
            <div className={`${bar} w-3/5`} />
          </div>
        </div>
      )}
      {layout === 'rows' && (
        <div className="h-full flex flex-col gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="flex-1 rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-2 flex items-center justify-between">
              <span className={`${bar} w-1/3`} />
              <span className="h-2 w-6 rounded-full bg-[var(--color-mustard)]" />
            </div>
          ))}
        </div>
      )}
      {layout === 'split' && (
        <div className="h-full grid grid-cols-[2fr_3fr] gap-2">
          <div className="rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-2 space-y-2">
            <div className={`${bar} w-4/5`} />
            <div className={`${bar} w-3/5`} />
            <div className={`${bar} w-4/5`} />
            <div className={`${bar} w-1/2`} />
            <div className={`${bar} w-3/5`} />
          </div>
          <div className="rounded bg-[var(--color-bg-elevated)] border border-[var(--color-border)] overflow-hidden">
            <div className="h-8 bg-[var(--color-mustard)]" />
            <div className="p-2 space-y-2">
              <div className={`${bar} w-4/5`} />
              <div className={`${bar} w-3/5`} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// The warm intro card's three states, with the product's own wording and colours
function IntroStates() {
  const card = 'rounded-xl bg-white border border-[#ECEDF0] p-5 h-full';
  const title = 'text-sm font-bold text-[#0D1531]';
  const body = 'mt-2 text-sm text-[#5A6072] leading-relaxed';
  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div>
        <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-2">Signed out</p>
        <div className={card}>
          <p className={title}>Warm intro paths</p>
          <p className={body}>Sign in to Bridge to discover who can introduce you into Acme.</p>
          <span className="mt-4 inline-flex items-center rounded-full bg-[#0038FF] text-white px-4 h-9 text-sm font-semibold">
            Sign in to Bridge
          </span>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-2">Paths found</p>
        <div className={card}>
          <p className={title}>Warm intro paths</p>
          <span className="mt-3 inline-flex items-center rounded-full bg-[#EEF4FF] border border-[#C7D7FD] px-2.5 py-1 text-xs font-bold text-[#0038FF]">
            12 paths found
          </span>
          <p className={body}>People in your network who can introduce you directly to Acme.</p>
          <span className="mt-4 inline-flex items-center rounded-full border border-[#D9DBE1] text-[#3D445A] px-4 h-9 text-sm font-semibold">
            View
          </span>
        </div>
      </div>
      <div>
        <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-2">None found</p>
        <div className={card}>
          <p className={title}>Warm intro paths</p>
          <p className={body}>No warm intro paths found into Acme through your Bridge network right now.</p>
        </div>
      </div>
    </div>
  );
}

/* ─── Page ─── */

export default function BridgeJobsCaseStudy() {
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
                  Bridge Jobs · Product designer and developer, working alone · 2026
                </p>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.03em] text-balance max-w-4xl">
                  A jobs page venture funds can give their companies, with introductions built in
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-6 text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                  Funds usually pay a separate provider so their portfolio companies have somewhere to show open jobs.
                  I designed and built a job board that does it inside Bridge, collects every company’s jobs
                  automatically, and shows a job seeker who can introduce them.
                </p>
                <div className="mt-8">
                  <a
                    href="https://jobs.brdg.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
                  >
                    Visit jobs.brdg.app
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
                  file="hero-job-board.jpg"
                  h={839}
                  alt="The Bridge Jobs board, with a search bar, filters and a list of open jobs"
                  caption="The public job board in December 2026. It’s live, so you can open it."
                />
              </HeroItem>
            </HeroReveal>
          </div>
        </section>

        {/* ━━━ Context ━━━ */}
        <Band tone="white" label="Context" title="Funds wanted one ecosystem, and jobs were the missing part">
          <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-20 gap-y-12">
            <div className="space-y-5 text-lg text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                Bridge makes software for venture funds: introductions, fundraising, perks and more. Funds on Bridge
                wanted everything in one place.
              </p>
              <p>
                One thing a fund does for the companies it invests in is help them hire. That usually means a jobs
                page listing every open role across the portfolio, and a paid provider to run it.
              </p>
              <p>
                Bridge already had the funds, their companies and an introduction network. A job board on top meant a
                fund wouldn’t need another subscription, and a job seeker could see who might introduce them.
              </p>
              <p className="text-[var(--color-text-primary)] font-medium border-l-4 border-[var(--color-mustard)] pl-5">
                There was no earlier version. This was a new product.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I had to work within</h3>
              <Dots
                items={[
                  'I designed and built it alone',
                  'The CEO manages the relationships with funds, so their feedback reached me through him',
                  'Companies wouldn’t post their jobs a second time, so the board had to collect them',
                  'It had to feel like part of Bridge and use the same sign-in',
                ]}
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Users and the problem ━━━ */}
        <Band
          label="Users and the problem"
          title="Three groups, and a fund either paid for a jobs page or went without"
          intro="For each group: what they wanted, what made it hard, and how I know."
        >
          <div className="grid md:grid-cols-3 gap-6">
            {users.map((u) => (
              <div key={u.who} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7 flex flex-col">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">{u.who}</h3>
                <dl className="space-y-4 flex-1">
                  <div>
                    <dt className="text-sm font-semibold text-[var(--color-text-primary)]">They wanted to</dt>
                    <dd className="mt-1 text-[var(--color-text-secondary)] leading-relaxed">{u.want}</dd>
                  </div>
                  <div>
                    <dt className="text-sm font-semibold text-[var(--color-text-primary)]">What made it hard</dt>
                    <dd className="mt-1 text-[var(--color-text-secondary)] leading-relaxed">{u.hard}</dd>
                  </div>
                </dl>
                <p className="mt-6 pt-4 border-t border-[var(--color-border)] text-sm text-[var(--color-text-secondary)]">
                  <Strong>How I know:</Strong> {u.source}
                </p>
              </div>
            ))}
          </div>

          <figure className="mt-12">
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-6 md:p-8">
              <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-5">
                How a job seeker coped without it
              </p>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  'Find out which companies a fund backs',
                  'Open each company’s careers page',
                  'Search each one separately',
                  'Apply cold, not knowing who could introduce you',
                ].map((s, i) => (
                  <li key={s} className="rounded-xl bg-[var(--color-powder)] p-5">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-mustard)] text-[var(--color-text-primary)] font-semibold mb-3">
                      {i + 1}
                    </span>
                    <span className="text-[var(--color-text-primary)] leading-snug">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
              Repeated for every company. A fund can back hundreds.
            </figcaption>
          </figure>
        </Band>

        {/* ━━━ Research ━━━ */}
        <Band tone="white" label="Research" title="What I did to understand it, and what I didn’t">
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
                    'The existing products are job boards on their own. None sits on a network that already knows who knows whom',
                    'The page a fund shares has to carry the fund’s name, not the provider’s',
                    'The jobs already exist in each company’s hiring tool. The work is collecting them and keeping them current',
                  ]}
                />
              </div>
              <div className="rounded-2xl bg-[var(--color-mustard-soft)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">What I didn’t do</h3>
                <p className="text-[var(--color-text-primary)] leading-relaxed">
                  I didn’t interview fund managers or job seekers before designing. I went in assuming job seekers
                  would value an introduction over a cold application. That is still an assumption.
                </p>
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Define + process ━━━ */}
        <Band
          label="Defining it"
          title="One place for a fund’s jobs, kept current without anyone posting twice"
          intro="A fund had no simple way to show every open job across its companies under its own name, and a job seeker had no way to see who could introduce them."
        >
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Success would mean</h3>
              <Dots
                items={[
                  'A fund can have a jobs page without paying another provider',
                  'A company’s jobs appear without the company doing anything',
                  'A job seeker sees who can introduce them on the job page',
                  'A fund can tell when a company’s jobs have stopped showing',
                ]}
              />
            </div>
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I left out</h3>
              <Dots
                items={[
                  'Candidate tracking. Companies already have a tool for that',
                  'Applying inside Bridge. Apply opens the company’s own page',
                  'A separate view for hiring managers',
                ]}
              />
            </div>
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Principles</h3>
              <Dots
                items={[
                  <><Strong>The fund’s name first.</Strong> On a fund’s page, Bridge stays in the background</>,
                  <><Strong>Introductions on every job.</Strong> Show the way in, not only the form</>,
                  <><Strong>Say how current the data is.</Strong> Don’t let an old list look fresh</>,
                ]}
              />
            </div>
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
              How I got from idea to screen
            </h3>
            <p className="text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mb-8">
              I didn’t draw the screens in Figma first. I sketched on paper, then built the real screens in code and
              corrected them until they were right. The sketches weren’t kept.
            </p>
            <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {steps.map((s, i) => (
                <li key={s.title} className="relative rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-6">
                  <span className="flex items-center justify-center w-9 h-9 rounded-full bg-[var(--color-mustard)] text-[var(--color-text-primary)] font-semibold mb-4">
                    {i + 1}
                  </span>
                  <p className="font-semibold text-[var(--color-text-primary)]">{s.title}</p>
                  <p className="mt-1 text-[var(--color-text-secondary)] leading-snug">{s.text}</p>
                  {i < steps.length - 1 && (
                    <span className="hidden lg:block absolute top-1/2 -right-[14px] -translate-y-1/2 text-[var(--color-text-tertiary)]">
                      <IconArrowRight className="w-5 h-5" />
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>

          <figure className="mt-12">
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-6 md:p-8">
              <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-5">
                The fund’s settings page, built three ways in two weeks
              </p>
              <div className="grid sm:grid-cols-3 gap-5">
                {settingsVersions.map((v) => (
                  <div key={v.date}>
                    <SettingsWire layout={v.layout} />
                    <p className="mt-3 font-semibold text-[var(--color-text-primary)]">{v.name}</p>
                    <p className="text-sm text-[var(--color-text-secondary)]">{v.date}</p>
                  </div>
                ))}
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
              Redrawn from the project’s history. The third version keeps every setting and the preview on one screen.
            </figcaption>
          </figure>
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

          <div className="mt-16 space-y-14">
            <Shot
              file="vc-settings.jpg"
              alt="A fund’s settings page, with brand settings on the left and a live preview of its jobs page on the right"
              caption="Decision 1. A fund’s settings on the left, its jobs page updating live on the right."
            />
            <div className="grid md:grid-cols-3 gap-6">
              <Shot
                file="career-page-techstars.jpg"
                w={1360}
                alt="The Techstars network’s jobs page in its own colours"
                caption="The Techstars network’s page."
              />
              <Shot
                file="career-page-orangedao.jpg"
                w={1360}
                alt="The Orange DAO network’s jobs page in its own colours"
                caption="The Orange DAO network’s page."
              />
              <Shot
                file="career-page-bridge.jpg"
                w={1360}
                alt="Bridge’s own jobs page in its own colours"
                caption="Bridge’s own page."
              />
            </div>
            <p className="text-sm text-[var(--color-text-secondary)] max-w-2xl -mt-8">
              The same product in three brands. Bridge’s CEO works with the Techstars and Orange DAO networks and
              follows their companies’ hiring here.
            </p>

            <figure>
              <div className="rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] p-6 md:p-8">
                <IntroStates />
              </div>
              <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
                Decision 3. The card’s three states, with the product’s own wording. “Acme” is a stand-in name.
              </figcaption>
            </figure>
            <Shot
              file="job-detail.jpg"
              w={1344}
              alt="A job page with the company and a warm intro paths card on the left, and the role description on the right"
              caption="On a job page, the introduction card sits beside the description, under the company. This one found 62 paths."
            />
          </div>
        </Band>

        {/* ━━━ Test and iterate ━━━ */}
        <Band
          label="Feedback and changes"
          title="The screens weren’t the hard part. The jobs kept going missing"
          intro="I didn’t run usability tests. What I had was the product in real use, and problems arriving through the CEO."
        >
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                “Our jobs aren’t showing”
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                A portfolio company noticed its jobs weren’t on its fund’s page. It took four steps for that to reach
                me.
              </p>
              <ol className="space-y-3">
                {[
                  'A company sees its jobs are missing',
                  'It tells its fund',
                  'The fund tells Bridge’s CEO',
                  'The CEO tells me, and I trace it',
                ].map((s, i) => (
                  <li key={s} className="flex items-center gap-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-5 py-4">
                    <span className="flex items-center justify-center w-8 h-8 rounded-full bg-[var(--color-mustard)] text-[var(--color-text-primary)] font-semibold shrink-0">
                      {i + 1}
                    </span>
                    <span className="text-[var(--color-text-primary)]">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                Why it kept happening
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-5">
                The board reads each company’s jobs from wherever the company publishes them. That source isn’t
                stable.
              </p>
              <Dots
                items={[
                  'Companies dropped their hiring tool or moved to another',
                  'Companies changed their names',
                  'Companies went quiet, with nothing new for months',
                ]}
              />
              <p className="mt-6 text-[var(--color-text-secondary)] leading-relaxed">
                <Strong>What I changed.</Strong> Once a week an AI agent re-checks where each company publishes its
                jobs, and I correct the scheduled reads from what it finds. A company with no hiring tool is read
                from its own careers page, labelled “Custom”.
              </p>
            </div>
          </div>

          <div className="mt-16 grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-16 gap-y-10 items-start">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                One video of problems became 11 changes
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-6">
                Three weeks in, the CEO recorded a video walking through problems people had reported to him. I
                turned it into a ranked list of 11 changes, all in the product by 14 March. Six of them:
              </p>
              <Dots items={loomChanges} />
            </div>
            <Shot
              file="vc-portfolio.jpg"
              alt="A fund’s portfolio table, listing each company with its job source, number of jobs and when it was last read"
              caption="What a fund manager has now: each company’s job source, its job count and when it was last read. A drop is visible here, with the company it belongs to."
            />
          </div>

          <div className="mt-12 rounded-2xl bg-[var(--color-mustard-soft)] p-7 max-w-3xl">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">What this didn’t fix</h3>
            <p className="text-[var(--color-text-primary)] leading-relaxed">
              A fund manager can now find a missing company themselves, but nothing tells them. They have to open the
              table and look.
            </p>
          </div>
        </Band>

        {/* ━━━ Final design ━━━ */}
        <Band
          tone="white"
          label="Final design"
          title="What shipped"
          intro="A public job board, a branded page for each fund, and the views a fund and Bridge’s team use to manage them. Click any screen to see it at full size."
        >
          <div className="space-y-14">
            <div className="grid lg:grid-cols-2 gap-x-10 gap-y-14">
              <Shot
                file="companies-browser.jpg"
                alt="The companies view, a grid of company cards with stage, headcount and number of open jobs"
                caption="Job seekers can browse by company as well as by job."
              />
              <Shot
                file="vc-dashboard.jpg"
                alt="A fund’s dashboard with job counts, a 12-week chart of jobs added and removed, and a list of companies hiring most"
                caption="A fund’s dashboard: open jobs, jobs added and removed over 12 weeks, and who is hiring."
              />
            </div>
            <div className="grid lg:grid-cols-2 gap-x-10 gap-y-14">
              <Shot
                file="admin-networks.jpg"
                alt="A table of every network on Bridge Jobs, with its number of companies, jobs and last read"
                caption="Bridge’s team sees every network in one table."
              />
              <Shot
                file="admin-sync.jpg"
                alt="The sync page, with buttons to read jobs again and a history of past runs, including failed ones"
                caption="Each read of the jobs is logged. A failed one says so in its row."
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[var(--color-powder)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Same layout, different scope</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  A fund’s dashboard and Bridge’s own use one layout. A fund sees its companies and Bridge’s team
                  sees every network, so nobody learns two tools.
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-powder)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Checked by hand</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  I went through each screen for different screen sizes, accessibility, and which button goes where.
                </p>
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Outcome ━━━ */}
        <Band label="Outcome" title="Three funds run their jobs page on it">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div className="space-y-10">
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For funds</h3>
                <Dots
                  items={[
                    'interesting.vc, AngelInvest and NAP are on it. AngelInvest and NAP joined after launch',
                    'AngelInvest had no jobs page before. This is its first',
                    'Bridge’s CEO uses it to follow hiring across the Techstars and Orange DAO networks',
                  ]}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For companies and job seekers</h3>
                <Dots
                  items={[
                    'A company’s jobs appear on its fund’s page without the company posting them again',
                    'In December 2026 the board showed 16,331 open jobs from 897 companies across 7 networks',
                  ]}
                />
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7 self-start">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Still open</h3>
              <Dots
                items={[
                  'I don’t have numbers for visits, applications or introductions requested, so I can’t say how many people found a job through it',
                  'What funds think of it reached me second-hand',
                  'Nothing alerts a fund when a company’s jobs drop',
                  'Whether job seekers value the introduction card is untested',
                ]}
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Reflection ━━━ */}
        <Band tone="white" label="Reflection" title="What I learned, and what I’d do differently">
          <div className="grid md:grid-cols-2 gap-6">
            {reflections.map((r) => (
              <div key={r.title} className="rounded-2xl border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{r.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            <Strong>How I built it.</Strong> Next.js, with a database of jobs that is refreshed on a schedule. It
            reads 15 hiring tools directly, including Greenhouse, Lever, Ashby and Workable. I built it alone, with
            Claude Code as my coding agent: I made the product and design decisions and reviewed the results, and it
            wrote the code with me. About 400 changes between February and October 2026.
          </p>
        </Band>

        {/* ━━━ Next ━━━ */}
        <section className="bg-[var(--color-powder)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight text-balance">
              Bridge Jobs is live. Have a look around.
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://jobs.brdg.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
              >
                Visit jobs.brdg.app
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
