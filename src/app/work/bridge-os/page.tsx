'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SectionReveal, HeroReveal, HeroItem } from '@/lib/motion';

const IMG = '/case-studies/bridge-os';

/* ─── Icons (stroke style, colour from the parent) ─── */

function IconArrowOut({ className = '' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6m0 0v6m0-6L10 14" />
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
  w = 1280,
  h = 764,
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
  { value: '13', label: 'apps that now open from one front door' },
  { value: '1', label: 'designer and builder: me' },
  { value: '9', label: 'months, from an apps page to the product people land on' },
];

const users = [
  { who: 'Founders', want: 'Raise a round and get introduced to the right investors.' },
  { who: 'Investors', want: 'Find deals, and help the companies they’ve backed.' },
  { who: 'Networkers', want: 'Connect people across the ecosystem and see what came of it.' },
  { who: 'Explorers', want: 'Work out what Bridge is and whether it’s for them.' },
];

const problems = [
  {
    title: 'Too much in one place',
    text: 'Introductions, searching, network sharing, pipelines and groups all lived in one app with a long side menu. It was hard to tell what Bridge was for.',
  },
  {
    title: 'Everything opened as a full page',
    text: 'Looking at one introduction meant leaving the list. The screens and the way they worked hadn’t been redesigned in years.',
  },
  {
    title: 'Slow, and hard to change',
    text: 'The app had become very slow. Underneath it was tangled, so even small changes took a long time. It had never been rebuilt.',
  },
];

const research = [
  {
    title: 'Used the original as the reference',
    text: 'I knew how the original worked and had its data. For flows like requesting an introduction, I wrote out every step, state and edge case before rebuilding them.',
  },
  {
    title: 'Wrote down who arrives and what they want',
    text: 'Four kinds of people land on Bridge. I walked each one through the new front door to see whether they’d find what they came for.',
  },
  {
    title: 'Compared three ways to organise the apps',
    text: 'One was asking people to pick a role first. I chose one page for everyone, organised by job, so nobody has to choose before they’ve seen anything.',
  },
  {
    title: 'Tried things in the product and removed what didn’t fit',
    text: 'There was no separate design file. I built a version, used it with the team, and cut what didn’t earn its place. The meetings section below is one example.',
  },
];

const decisions = [
  {
    title: 'Split the core into mini apps, with one front door',
    need: 'One app was trying to do everything, and people couldn’t see what Bridge offered them.',
    choice:
      'Each job got its own mini app. Bridge OS is where they all open from, grouped by what you want to do: make warm intros, find warm intros, source deals, support your portfolio.',
    tradeoff: 'More places to go. The front door has to make the next step obvious, or people get lost between apps.',
  },
  {
    title: 'Introductions in a table, with details in a side panel',
    need: 'In the original, each introduction was a large card, and opening one took you to another page. People with hundreds of introductions couldn’t scan them.',
    choice:
      'One table: who, through whom, what happened, feedback, value. Clicking a row opens a panel beside the list, so you never lose your place.',
    tradeoff: 'A table is denser than cards, and narrow screens need their own layout.',
  },
  {
    title: 'Make “who I want to meet” drive the product',
    need: 'In the original, your ideal connection profile was a form you filled in once. Nothing much happened with it.',
    choice:
      'In Bridge OS it’s part of getting started, and it decides the suggestions: people you already know who fit who you’re looking for, best fits first.',
    tradeoff: 'People who haven’t filled it in get weaker suggestions, so they see a prompt to set it and basic suggestions until they do.',
  },
  {
    title: 'Use meetings as a signal, not a section',
    need: 'I added a Meetings tab to the side rail. It didn’t belong. Bridge is about connections, and people already have a calendar for meetings.',
    choice:
      'I removed the tab and kept the data. How often you’ve met someone feeds their relationship score, and anyone you meet through a synced calendar becomes a new connection automatically.',
    tradeoff: 'A feature I’d built and shipped was thrown away.',
  },
  {
    title: 'Show data fast, and say so when it fails',
    need: 'The original was slow, and there’s a lot of data: contacts, shared networks, introductions. One column in the new version took six to seven seconds at first.',
    choice:
      'Rows fill in as they arrive instead of all at the end. A page that made about 560 requests now makes a few. A load that fails says “Couldn’t load” with “Try again”, never an empty list.',
    tradeoff: 'For a moment people see a table that is only partly filled in.',
  },
  {
    title: 'Run beside the original, then send people over',
    need: 'People used the original every day, and a rebuild always misses something at first.',
    choice:
      'Both versions show the same data. Bridge OS grew next to the original until it could replace it. Now people are sent to Bridge OS, with “Switch to the original Bridge” still there.',
    tradeoff: 'Two products had to keep working, and anything shown in both had to match.',
  },
];

const changes = [
  { date: '26 March', title: 'Started as an apps page', text: 'The first version was only a page listing Bridge’s apps, grouped by how finished they were.' },
  { date: '20 May', title: 'Apps regrouped by job', text: 'The status-based layout was replaced with four jobs people come to do.' },
  { date: 'May and June', title: 'The network moved in', text: 'Contacts, network sharing and network search came across from the original, then profiles.' },
  { date: '20 and 27 July', title: 'Two slow pages fixed', text: 'A column stopped blocking for six to seven seconds, and the Outcomes page went from about 560 requests to a few.' },
  { date: '6 October', title: 'A label that contradicted itself', text: 'An introduction could read “Connected” and “No feedback” at once. It now says “Not connected yet”, and every piece of feedback says whose it is.' },
  { date: '7 October to 10 December', title: 'Meetings tab added, then removed', text: 'The side rail went from New Connections, Meetings and Suggestions to New Connections, Intros and Suggestions.' },
];

const reflections = [
  {
    title: 'It had to feel new, not repainted',
    text: 'Jobs and Perks were new products, so I was free. Here people already knew the original. The bar was that they should feel they’re using a new product, and that came from data, logic and many small details more than from the visuals.',
  },
  {
    title: 'Ask what the product is for',
    text: 'The meetings section was well built and still wrong. Asking “is Bridge a meetings product?” settled it faster than any amount of polish.',
  },
  {
    title: 'Speed is a design problem',
    text: 'The slow pages weren’t fixed by a spinner. They were fixed by deciding what people should see first, and what can arrive a moment later.',
  },
  {
    title: 'Next time, I’d track use from day one',
    text: 'I measured speed as I built. What I’d add from the first day is tracking of how people use each page, so decisions like removing the meetings tab rest on more than judgment.',
  },
];

/* ─── Page ─── */

export default function BridgeOSCaseStudy() {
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
                  Bridge OS · Product designer and developer · 2026
                </p>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.03em] text-balance max-w-4xl">
                  Replacing Bridge’s core product with one that feels new, not just redesigned
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-6 text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                  Bridge’s original app had never been rebuilt. It was slow, crowded and hard to change. I designed
                  and built Bridge OS to replace it: the core split into mini apps, one front door for all of them,
                  and new logic underneath.
                </p>
                <div className="mt-8">
                  <a
                    href="https://os.brdg.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
                  >
                    Visit os.brdg.app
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
                  file="activity.jpg"
                  alt="The Bridge OS Activity page: a feed of what’s new across a person’s network, with new connections listed on the right"
                  caption="The Activity page. Screens on this page use the product’s sample data, so every person shown is made up."
                />
              </HeroItem>
            </HeroReveal>
          </div>
        </section>

        {/* ━━━ Context ━━━ */}
        <Band tone="white" label="Context" title="It began as a page of apps and ended up replacing the core">
          <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-20 gap-y-12">
            <div className="space-y-5 text-lg text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                Bridge makes software for venture networks. Its core app is where people make and track warm
                introductions, search their network and share it with others.
              </p>
              <p>
                The first idea for Bridge OS was small: an “operating system” for Bridge’s apps, a place to see
                what you can do and open the right one.
              </p>
              <p>
                Then it grew. The network and network sharing moved onto it. Then an activity feed. Then a side
                rail with new connections and suggestions. At that point we decided to rebuild the whole core as
                Bridge OS and make it the place people land.
              </p>
              <p className="text-[var(--color-text-primary)] font-medium border-l-4 border-[var(--color-mustard)] pl-5">
                Reworking the old code would have taken too long. I rewrote it from the ground up with AI coding
                agents, as the only designer and builder on it.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I had to work within</h3>
              <Dots
                items={[
                  'People used the original every day, so nothing could be lost in the move',
                  'Both versions had to show the same data while they ran side by side',
                  'No design files and no handoff. The screens were designed in code',
                  'The mini apps were at different stages: some live, some in beta, some not built yet',
                ]}
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Users and the problem ━━━ */}
        <Band
          label="Users and the problem"
          title="The original did a lot, and it was hard to see any of it"
          intro="I know these problems from working on the original and from what the team heard from customers."
        >
          <div className="grid md:grid-cols-3 gap-6">
            {problems.map((p) => (
              <div key={p.title} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{p.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>

          <h3 className="mt-16 text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">Before and after: home</h3>
          <div className="mt-6 grid lg:grid-cols-2 gap-x-10 gap-y-12">
            <Shot
              file="before-home.jpg"
              w={1440}
              h={840}
              alt="The original Bridge home page: a long side menu, a greeting, and a feed of large cards. Names and photos are blurred"
              caption="Before. The original home: a long side menu and large cards. Names and photos are blurred."
            />
            <Shot
              file="activity.jpg"
              alt="The Bridge OS Activity page: a compact feed with filters, and a side rail of new connections, intros and suggestions"
              caption="After. Three items in the top bar, a compact feed you can filter, and a side rail for new connections, intros and suggestions."
            />
          </div>

          <h3 className="mt-16 text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">Before and after: introductions</h3>
          <div className="mt-6 grid lg:grid-cols-2 gap-x-10 gap-y-12">
            <Shot
              file="before-intros.jpg"
              w={1440}
              h={840}
              alt="The original Bridge introductions page: one large card per introduction, two visible on a screen. Names and photos are blurred"
              caption="Before. One large card per introduction, about two to a screen. Opening one took you to another page."
            />
            <Shot
              file="intros.jpg"
              alt="The Bridge OS introductions table: eight introductions on one screen with columns for who, connector, what happened, type, feedback and value"
              caption="After. Eight introductions on one screen, with who, through whom, what happened, feedback and value."
            />
          </div>

          <h3 className="mt-16 text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">Before and after: search</h3>
          <div className="mt-6 grid lg:grid-cols-2 gap-x-10 gap-y-12">
            <Shot
              file="before-search.jpg"
              w={1440}
              h={840}
              alt="The original Bridge People search page: its own page in the side menu, with a table of people. Names and photos are blurred"
              caption="Before. People search and Company search were two separate pages in the side menu."
            />
            <Shot
              file="search.jpg"
              alt="The Bridge OS search window, open over the page, with people on the left and organisations on the right"
              caption="After. One search that opens from any page, with people and organisations side by side."
            />
          </div>

          <h3 className="mt-16 text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">Before and after: network sharing</h3>
          <div className="mt-6 grid lg:grid-cols-2 gap-x-10 gap-y-12">
            <Shot
              file="before-sharing.jpg"
              w={1440}
              h={840}
              alt="The original Bridge Network sharing page: one long list of requests, with other views behind tabs. Names and photos are blurred"
              caption="Before. One long list of requests. Who you share with and who shares with you sat behind separate tabs."
            />
            <Shot
              file="sharing.jpg"
              w={1440}
              h={860}
              alt="The Bridge OS Network sharing page: two lists side by side, Sharing with you and You’re sharing with, each row with a status or a Share back button"
              caption="After. Both directions side by side, with “Share back” or “Invite back” on each row."
            />
          </div>

          <h3 className="mt-16 text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">Before and after: your network</h3>
          <div className="mt-6 grid lg:grid-cols-2 gap-x-10 gap-y-12">
            <Shot
              file="before-network.jpg"
              w={1440}
              h={840}
              alt="The original Bridge My network page: totals, a bar chart and a pie chart about the account. Names are blurred"
              caption="Before. My network: totals and charts about the account."
            />
            <Shot
              file="outcomes.jpg"
              alt="The Bridge OS Outcomes page: introductions made and received, the value they led to, and a chart of new contacts each week"
              caption="After. Outcomes: what your introductions led to, including the value they created."
            />
          </div>

          <p className="mt-10 text-sm text-[var(--color-text-secondary)] max-w-2xl">
            Every “before” screen is the original Bridge with names, photos, emails and companies blurred. Every
            “after” screen uses sample data.
          </p>

          <h3 className="mt-16 text-lg font-semibold text-[var(--color-text-primary)]">Who lands on Bridge</h3>
          <div className="mt-5 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {users.map((u) => (
              <div key={u.who} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h4 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{u.who}</h4>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{u.want}</p>
              </div>
            ))}
          </div>
        </Band>

        {/* ━━━ Research ━━━ */}
        <Band tone="white" label="How I worked it out" title="I started from how the original worked">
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
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">The principles that came out of it</h3>
                <Dots
                  items={[
                    <><Strong>It’s about connections.</Strong> If a feature isn’t about who you know, it doesn’t belong</>,
                    <><Strong>Lead with verbs.</Strong> Every group of apps starts with something a person wants to do</>,
                    <><Strong>Stay in place.</Strong> Details open beside the list, not on another page</>,
                    <><Strong>Never look broken.</Strong> Slow or failed loads say what’s happening</>,
                  ]}
                />
              </div>
              <div className="rounded-2xl bg-[var(--color-mustard-soft)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Worked out together</h3>
                <p className="text-[var(--color-text-primary)] leading-relaxed">
                  Grouping Bridge’s apps by job is something a colleague and I worked out together. I then turned
                  it into the front door, and tested it against the four kinds of people who arrive.
                </p>
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Decisions ━━━ */}
        <Band label="Key design decisions" title="Six decisions that shaped it">
          <div className="space-y-6">
            {decisions.map((d, i) => (
              <article
                key={d.title}
                className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-16 gap-y-6 rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7 md:p-9"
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

          <div className="mt-16 grid lg:grid-cols-2 gap-x-10 gap-y-14">
            <Shot
              file="apps.jpg"
              alt="The Bridge OS apps page. A banner says You’re on Bridge 2.0 with a link to switch to the original Bridge, and the first group of apps is titled Make warm intros"
              caption="Decisions 1 and 6. Apps grouped by job, and above them the banner with a way back to the original."
            />
            <Shot
              file="intro-panel.jpg"
              alt="An introduction opened in a panel beside the table, showing both people, their feedback, the outcome value and the original request"
              caption="Decision 2. One introduction, opened beside the list: both people, their feedback, its value and the original request."
            />
            <Shot
              file="suggestions.jpg"
              alt="The Suggestions tab in the side rail. A Looking to meet box lists Investment Teams, Platform Manager and Venture Capital, and below it are three people who fit"
              caption="Decision 3. “Looking to meet” is your ideal connection profile. The people below fit it, best fits first."
            />
            <Shot
              file="profile.jpg"
              alt="A person’s profile in Bridge OS, with their networks, a Meetings card saying You’ve met Alex 2 times, and their ideal connection profile"
              caption="Decision 4. Meetings appear where they say something about a relationship: “You’ve met Alex 2 times”."
            />
          </div>
        </Band>

        {/* ━━━ Changes ━━━ */}
        <Band
          tone="white"
          label="What changed along the way"
          title="Nine months of changes, and the ones that mattered"
          intro="These are from the project’s history. Several are things I got wrong or left unfinished the first time."
        >
          <ol className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {changes.map((c) => (
              <li key={c.title} className="rounded-2xl border border-[var(--color-border)] p-7">
                <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-2">{c.date}</p>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{c.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{c.text}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-[var(--color-text-secondary)]">All dates are in 2026.</p>
        </Band>

        {/* ━━━ Final design ━━━ */}
        <Band
          label="Final design"
          title="What shipped"
          intro="Three pages sit in the top bar: Activity, Network and Outcomes. Search, the app launcher and your account are always beside them. Click any screen to see it at full size."
        >
          <div className="space-y-14">
            <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-16 gap-y-8 items-center">
              <Shot
                file="account.jpg"
                w={1440}
                h={860}
                alt="The account pop-up in Bridge OS, open from the top right: Signed in as, the plan, links to profile and settings, and every connected account with the primary one marked"
                caption="The account pop-up, one click from any page. Behind it, the Network page."
              />
              <div>
                <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                  Which account am I in?
                </h3>
                <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-5">
                  Many people connect several email accounts to Bridge. In the original, finding out which one you
                  were signed in with, and which was the primary, took two or three clicks.
                </p>
                <Dots
                  items={[
                    'One click on your picture shows who you’re signed in as and your plan',
                    'Every connected account is listed, grouped into work and personal',
                    'The primary account is marked, and each one shows when it last synced',
                  ]}
                />
              </div>
            </div>
            <div className="grid lg:grid-cols-2 gap-x-10 gap-y-14">
              <Shot
                file="settings.jpg"
                w={1440}
                h={860}
                alt="The Bridge OS account settings page, with tabs for Settings, API and MCP, the plan, and a list of connected accounts with sync status"
                caption="Settings: plan, connected accounts and their sync status on one page, with a warning when one needs reconnecting."
              />
              <Shot
                file="apps-jobs.jpg"
                alt="Further down the apps page: the groups Source and qualify dealflow and Power your portfolio, each with its apps"
                caption="The front door: each job holds the mini apps that do it."
              />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">On a phone</h3>
              <p className="mt-3 text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                I designed and built the phone version too. The three main pages move to a bar at the bottom, within
                thumb reach. Search shrinks to an icon. Side panels become full screens.
              </p>
              <div className="mt-8 grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10 max-w-3xl">
                <Shot
                  file="mobile-activity.jpg"
                  w={780}
                  h={1688}
                  alt="Bridge OS Activity on a phone: the feed in one column, with Activity, Network and Outcomes in a bar at the bottom"
                  caption="Activity. The top bar’s three pages sit at the bottom."
                />
                <Shot
                  file="mobile-network.jpg"
                  w={780}
                  h={1688}
                  alt="The Network page on a phone, with network sharing and reach numbers stacked in one column"
                  caption="Network: the same numbers, one card per row."
                />
                <Shot
                  file="mobile-intros.jpg"
                  w={780}
                  h={1688}
                  alt="The introductions table on a phone, showing the first two columns with the rest reached by scrolling sideways"
                  caption="Introductions. The table keeps its columns and scrolls sideways."
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[var(--color-powder)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Loading, empty and failed</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  Every list has all three. A list that failed to load says so and offers “Try again”, so it’s
                  never mistaken for having nothing in it.
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-powder)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Built from shared parts</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  Bridge OS uses 45 of the 59 components in{' '}
                  <Link href="/work/bridge-design-system" className={linkClass}>
                    Bridge’s design system
                  </Link>
                  , which I built from what this product needed.
                </p>
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ AI apps ━━━ */}
        <Band
          tone="white"
          label="Designed for people and for agents"
          title="A person can use Bridge OS. So can their AI agent"
          intro="More and more, the first visitor to a product is an AI agent acting for someone. So I designed two experiences: the screens for people, and a version an agent can read and use without guessing."
        >
          <div className="grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-16 gap-y-12 items-start">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                A machine view of the same site
              </h3>
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-6">
                The home page has a Human and Machine switch. Machine shows the product as plain text written for an
                agent: what Bridge OS is, where to start, and which files to fetch.
              </p>
              <Dots
                items={[
                  <><Strong>It starts with the agent’s question.</Strong> “Talking to someone’s network from an AI app? Use this. Writing a script? Use that”</>,
                  <><Strong>One source for both.</Strong> The agent’s text and the help page for people are generated from the same list, so they can’t disagree</>,
                  <><Strong>Only facts that are checked.</Strong> Where Bridge OS doesn’t own the detail, it links to the source instead of repeating it</>,
                  <><Strong>Standard places to look.</Strong> The files agents already check for, such as llms.txt, are there</>,
                ]}
              />
            </div>
            <Shot
              file="machine.jpg"
              w={1440}
              h={860}
              alt="The Bridge OS machine view: a dark plain-text page with a Human and Machine switch, a list of files to fetch, and an integration profile for agents"
              caption="Machine view. The same product, written for an agent: what to fetch, and where to start."
            />
          </div>

          <div className="mt-20 grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-16 gap-y-12 items-start">
            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                  Using Bridge without opening Bridge
                </h3>
                <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed">
                  Many Bridge customers now work inside an AI app. I built a connection, called an MCP server, so
                  that app can ask Bridge OS directly.
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-mustard-soft)] p-7">
                <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-3">What people can ask</p>
                <ul className="space-y-2 text-[var(--color-text-primary)] leading-relaxed">
                  <li>“Who do I know at Stripe?”</li>
                  <li>“Who can introduce me to Priya Kapoor?”</li>
                  <li>“Which intros are waiting on me?”</li>
                </ul>
              </div>
              <Dots
                items={[
                  <><Strong>Works with the AI apps people already use:</Strong> Claude, ChatGPT, Grok, Cursor and VS Code</>,
                  <><Strong>16 things it can look up:</Strong> people, companies, who can introduce you, introductions, activity</>,
                  <><Strong>Read-only by design.</Strong> It can only read what you already see. It can’t send, share or change anything</>,
                  <><Strong>You stay in control.</Strong> You approve each app on a Bridge OS page, see every connected app in Settings, and can disconnect one at any time</>,
                  <><Strong>Same rules as the product.</Strong> What a free plan hides on screen stays hidden here too</>,
                ]}
              />
            </div>
            <Shot
              file="mcp.jpg"
              alt="The MCP tab in Bridge OS settings: a list of connected AI apps, and a What you can do guide with example questions grouped by job"
              caption="Settings, MCP tab. Example questions are grouped by job, the same way the apps are."
            />
          </div>
          <p className="mt-10 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            I built both in the last week of October 2026. The design work was mostly deciding what an agent must not
            be able to do: I kept it read-only so that connecting an AI app is a low-risk choice for a customer.
          </p>
        </Band>

        {/* ━━━ Outcome ━━━ */}
        <Band label="Outcome" title="Bridge OS is now where people land">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div className="space-y-10">
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For people using Bridge</h3>
                <Dots
                  items={[
                    'People on the original are now sent to Bridge OS, and go from there to the mini app that fits what they came to do',
                    'Introductions, network, outcomes and search are rebuilt, not restyled',
                    'Suggestions are based on who they said they want to meet',
                    'They can ask their AI app about their network without opening Bridge',
                  ]}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For Bridge</h3>
                <Dots
                  items={[
                    'A core product that can be changed quickly again',
                    'New mini apps have a place to appear without redesigning anything',
                    'The product the design system is built around, so other apps can match it',
                  ]}
                />
              </div>
            </div>
            <div className="space-y-6 self-start">
              <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">What made it faster</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed mb-5">
                  The original had become very slow. Speed here came from decisions about when data loads and how
                  long it’s kept, which I worked out and measured as I built.
                </p>
                <Dots
                  items={[
                    <><Strong>Kept on your device.</Strong> Introductions, activity, outcomes and network sharing are saved after the first load, so the next visit shows them straight away and refreshes quietly behind</>,
                    <><Strong>Only what changed.</Strong> After that, Bridge OS fetches new and changed introductions, not the whole list again</>,
                    <><Strong>Loaded before you ask.</Strong> Your introductions start loading when you sign in, and one introduction’s details load when you point at its row</>,
                    <><Strong>Far fewer requests.</Strong> The Outcomes page went from about 560 requests to a few, and a column that took six to seven seconds now fills in as it arrives</>,
                    <><Strong>No jumping.</Strong> Lists appear in one go, with placeholders the same size as what replaces them</>,
                  ]}
                />
              </div>
              <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What’s next</h3>
                <Dots
                  items={[
                    'Retiring the original, which is still reachable from the banner',
                    'A shorter apps page for people who are already signed in',
                  ]}
                />
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Reflection ━━━ */}
        <Band tone="white" label="Reflection" title="What I learned, and what I’d do differently">
          <div className="grid md:grid-cols-2 gap-6">
            {reflections.map((r) => (
              <div key={r.title} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{r.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            <Strong>How I built it.</Strong> Next.js, React and Tailwind, on top of Bridge’s existing service, so
            both versions share the same data. I built it with Claude Code as my coding agent: I made the product
            and design decisions and reviewed the results, and it wrote the code with me.
          </p>
        </Band>

        {/* ━━━ Next ━━━ */}
        <section className="bg-[var(--color-powder)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight text-balance">
              Next: the design system that came out of it
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/work/bridge-design-system"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
              >
                Read the design system case study
              </Link>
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
