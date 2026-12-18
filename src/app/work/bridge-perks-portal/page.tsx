'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { SectionReveal, HeroReveal, HeroItem } from '@/lib/motion';

const IMG = '/case-studies/bridge-perks-portal';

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
  w = 1456,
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
          <div className="w-full max-w-6xl max-h-full overflow-auto" onClick={(e) => e.stopPropagation()}>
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

/* ─── The access check, replayed from four frames captured on the live site ─── */

const gateFrames = [
  { file: 'gate-1.jpg', step: 'Starts the check' },
  { file: 'gate-2.jpg', step: 'Matches the work email domain' },
  { file: 'gate-3.jpg', step: 'Checks the access level' },
  { file: 'gate-4.jpg', step: 'Result: can browse, can’t redeem yet' },
];

function GateLoop({ still }: { still: boolean }) {
  const [frame, setFrame] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (still || !playing) return;
    const t = setTimeout(
      () => setFrame((f) => (f + 1) % gateFrames.length),
      frame === gateFrames.length - 1 ? 3200 : 1700,
    );
    return () => clearTimeout(t);
  }, [frame, still, playing]);

  if (still) {
    return (
      <div className="grid grid-cols-2 gap-4">
        {gateFrames.map((g, i) => (
          <Shot
            key={g.file}
            file={g.file}
            w={520}
            h={480}
            alt={`Access check, step ${i + 1}: ${g.step}`}
            caption={`${i + 1}. ${g.step}`}
          />
        ))}
      </div>
    );
  }

  return (
    <figure>
      <div className="relative aspect-[520/480] rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-elevated)] shadow-[0_20px_50px_-24px_rgba(15,28,46,0.35)]">
        {gateFrames.map((g, i) => (
          <Image
            key={g.file}
            src={`${IMG}/${g.file}`}
            alt={i === frame ? `Access check, step ${i + 1}: ${g.step}` : ''}
            aria-hidden={i !== frame}
            width={520}
            height={480}
            sizes="(min-width: 1024px) 480px, 92vw"
            className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500"
            style={{ opacity: i === frame ? 1 : 0 }}
          />
        ))}
      </div>
      <div className="mt-3 flex items-center gap-3">
        <button
          type="button"
          onClick={() => setPlaying((v) => !v)}
          className="shrink-0 px-3 py-1.5 text-sm font-medium text-[var(--color-text-primary)] border border-[var(--color-border)] bg-[var(--color-bg-elevated)] rounded-lg hover:border-[var(--color-text-primary)] transition-colors"
        >
          {playing ? 'Pause' : 'Play'}
        </button>
        <div className="flex gap-1.5" aria-hidden="true">
          {gateFrames.map((g, i) => (
            <span
              key={g.file}
              className={`h-1.5 w-6 rounded-full ${i === frame ? 'bg-[var(--color-mustard)]' : 'bg-[var(--color-border)]'}`}
            />
          ))}
        </div>
        <p className="text-sm text-[var(--color-text-secondary)]">
          {frame + 1}. {gateFrames[frame].step}
        </p>
      </div>
      <figcaption className="mt-2 text-sm text-[var(--color-text-secondary)]">
        The check, replayed from frames of the live product with a demo account.
      </figcaption>
    </figure>
  );
}

/* ─── Content ─── */

const heroNumbers = [
  { value: '6–7', label: 'people asked for access after browsing, and became paying Bridge customers' },
  { value: '~300', label: 'funds on Bridge whose portfolio companies it was built for' },
  { value: '400+', label: 'perks from 100+ vendors' },
];

const users = [
  {
    who: 'People at portfolio companies',
    want: 'Find a discount on a tool they already pay for, and claim it.',
    hard: 'They need to know quickly whether they’re allowed in, and why.',
    source: 'From Bridge’s team',
  },
  {
    who: 'Funds',
    want: 'Offer perks to the companies they invest in, as part of backing them.',
    hard: 'The perks are a benefit of being in the portfolio. If anyone can claim them, they stop being one.',
    source: 'From Bridge’s team',
  },
  {
    who: 'Everyone else with a Bridge account',
    want: 'See what the portal offers.',
    hard: 'They could sign in and open it, but the perks weren’t meant for them.',
    source: 'This was the rule I was given to design for',
  },
];

const decisions = [
  {
    title: 'Let the check take eight seconds',
    need: 'Checking an email takes no time at all. But an instant “no” felt like nothing had been checked, or like the product was broken and just wouldn’t let people in.',
    choice:
      'The first time someone opens the portal, they watch it check their email against the funds and their portfolio companies, step by step, for about eight seconds. It happens once. The result is saved, so people who already have access aren’t made to watch it again.',
    tradeoff: 'People who are allowed in wait eight seconds too, the first time.',
  },
  {
    title: 'Let people without access look around, and stop them at Redeem',
    need: 'Bridge wanted people outside the portfolios to become customers. Nobody asks for access to something they can’t see.',
    choice:
      'The first version blocked the whole portal. I moved the block to the moment of redeeming. Anyone signed in can browse every perk, and opening one to claim it shows why they can’t yet, and what to do next.',
    tradeoff: 'Some people get interested in a perk they can’t have, and the details stay hidden until they’re approved.',
  },
  {
    title: 'Pick your fund from a list instead of typing it',
    need: 'To ask for access, a person has to say which fund backs them. Typed names come in misspelled or shortened.',
    choice:
      'The request screen shows the approved funds with their logos. Clicking one fills in the request. Funds the portal already found for that person are shown first.',
    tradeoff: 'The list only has approved funds, so someone whose fund isn’t on it still types it.',
  },
  {
    title: 'Never show an empty page when the perks can’t load',
    need: 'The perks come from GetProven. When it’s unavailable, there’s nothing new to show.',
    choice: 'The portal keeps the last list it loaded and shows that, with a notice saying it may not be current.',
    tradeoff: 'Someone may see a perk that has since changed.',
  },
];

const changes = [
  {
    date: '10 February',
    title: 'Preview pages for review',
    text: 'I couldn’t ask reviewers to get themselves locked out. So I built preview pages that show the locked-out screens and the check with sample data.',
  },
  {
    date: '10 February',
    title: 'The wording changed',
    text: 'After feedback, “partner” became “approved VC network” everywhere, and “Access request under review” became “Pending verification”.',
  },
  {
    date: '11 February',
    title: 'The block moved to Redeem',
    text: 'The whole portal had been closed to anyone not on the list. Now they can browse, and are stopped only when they open a perk.',
  },
  {
    date: '11–14 February',
    title: 'The locked-out message, about eight times',
    text: 'It went from a full page to a dialog over the perk, got new wording, appeared on the list as well as the perk page, and was fixed for small screens.',
  },
  {
    date: '14 February',
    title: 'Four filters became one',
    text: 'Four separate dropdowns were combined into a single Filter button.',
  },
  {
    date: '18 February',
    title: 'One idea tried and undone',
    text: 'I replaced the “Recently added” section with a “New” badge on each card, then put the section back the same day.',
  },
];

const reflections = [
  {
    title: 'My first time building the logic',
    text: 'This was the first project where I built the logic myself, with Claude Code. I learned the basics here: how to deploy, how to make pages load faster, and how to bring data in from another company’s service.',
  },
  {
    title: 'A “no” can be designed',
    text: 'Most of the work went into what happens when someone isn’t allowed in. That screen ended up being where new customers came from.',
  },
  {
    title: 'I’d measure redeeming',
    text: 'I know people asked for access. I don’t know how many perks were claimed. I’d decide what to count before launch next time.',
  },
  {
    title: 'I’d test the eight seconds',
    text: 'The wait was chosen by judgment. I’d try a shorter one with real people and see whether the trust holds.',
  },
];

/* ─── Page ─── */

export default function BridgePerksPortalCaseStudy() {
  const shouldReduceMotion = useReducedMotion();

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
                  Bridge Perks Portal · Product designer and developer, working alone · 2025–2026
                </p>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.03em] text-balance max-w-4xl">
                  A members-only perks portal where people without access can still look around
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-6 text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                  Venture funds give the companies they back discounts on tools like AWS. I designed and built the
                  portal where those companies claim them, and what people see when they aren’t allowed to. Letting
                  them browse first brought Bridge new paying customers.
                </p>
                <div className="mt-8">
                  <a
                    href="https://perks.brdg.app"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
                  >
                    Visit perks.brdg.app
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
                      <dt className="mt-2 text-[var(--color-text-secondary)] leading-snug max-w-[17rem]">{n.label}</dt>
                    </div>
                  ))}
                </dl>
              </HeroItem>
              <HeroItem className="mt-14">
                <Shot
                  file="landing.jpg"
                  alt="The Bridge Perks Portal landing page, with the headline Save thousands on the tools you already use"
                  caption="The landing page at perks.brdg.app."
                />
              </HeroItem>
            </HeroReveal>
          </div>
        </section>

        {/* ━━━ Context ━━━ */}
        <Band tone="white" label="Context" title="Perks are part of what a fund gives the companies it backs">
          <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-20 gap-y-12">
            <div className="space-y-5 text-lg text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                When a venture fund invests in a company, it usually comes with perks: credits for AWS, AI tools and
                other software the company already pays for. The fund shares the list when the company joins its
                portfolio.
              </p>
              <p>
                Bridge makes software for venture funds, and had around 300 of them. It partnered with GetProven, a
                company that arranges these deals with vendors, so those funds could offer perks to their portfolio
                companies through Bridge.
              </p>
              <p className="text-[var(--color-text-primary)] font-medium border-l-4 border-[var(--color-mustard)] pl-5">
                My job was the portal: where people find a perk, claim it, and find out whether they’re allowed to.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I had to work within</h3>
              <Dots
                items={[
                  'I designed and built it alone',
                  'It was the first product where I built the logic myself',
                  'The perks come from GetProven, so the portal depends on a service Bridge doesn’t run',
                  'It had to look and feel like the rest of Bridge',
                ]}
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Users and the problem ━━━ */}
        <Band
          label="Users and the problem"
          title="Anyone with a Bridge account could open it. The perks weren’t for anyone"
          intro="Perks are for the funds that offer them, the people at those funds, and their portfolio companies. Having a Bridge account wasn’t supposed to be enough."
        >
          <div className="grid md:grid-cols-3 gap-6">
            {users.map((u) => (
              <div key={u.who} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7 flex flex-col">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-4">{u.who}</h3>
                <dl className="space-y-4 flex-1">
                  <div>
                    <dt className="text-sm font-semibold text-[var(--color-text-primary)]">They want to</dt>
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

          <div className="mt-12 grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-16 gap-y-8">
            <figure>
              <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-6 md:p-8">
                <p className="text-sm font-semibold text-[var(--color-text-primary)] mb-5">How the portal decides</p>
                <ol className="grid sm:grid-cols-3 gap-4">
                  {[
                    'Bridge adds a fund to the approved list',
                    'A person signs in with their work email',
                    'The portal checks the email’s domain against the funds and their portfolio companies',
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
                The rule is simple. The design question was what each person sees after step 3.
              </figcaption>
            </figure>
            <div className="rounded-2xl bg-[var(--color-mustard-soft)] p-7 self-start">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">What I didn’t do</h3>
              <p className="text-[var(--color-text-primary)] leading-relaxed">
                I didn’t interview founders or fund managers. The brief and the access rule came from Bridge’s team,
                and I reviewed the work with them as I went.
              </p>
            </div>
          </div>
        </Band>

        {/* ━━━ Define ━━━ */}
        <Band
          tone="white"
          label="Defining it"
          title="A “no” that tells you why, and what to do next"
          intro="People who aren’t on the list needed more than a closed door. Bridge wanted some of them to become customers."
        >
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Success would mean</h3>
              <Dots
                items={[
                  'Only people from approved funds and their companies can claim a perk',
                  'Someone who is refused knows why, and how to ask',
                  'People trust that the check is real',
                  'Some people outside the portfolios ask for access',
                ]}
              />
            </div>
            <div className="rounded-2xl border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I left out</h3>
              <Dots
                items={[
                  'Arranging deals with vendors. GetProven does that',
                  'Claiming inside Bridge. Redeem sends people to the vendor’s offer',
                  'Deciding requests automatically. A person at Bridge reviews each one',
                ]}
              />
            </div>
            <div className="rounded-2xl border border-[var(--color-border)] p-7">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Principles</h3>
              <Dots
                items={[
                  <><Strong>Show before you ask.</Strong> Let people see what they’d get</>,
                  <><Strong>Every “no” has a next step.</Strong> Never end on a closed door</>,
                  <><Strong>Never an empty page.</Strong> Old perks with a notice beat nothing</>,
                ]}
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Decisions ━━━ */}
        <Band label="Key design decisions" title="Four decisions that shaped it">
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

          <div className="mt-16 grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-x-16 gap-y-10 items-start">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
                Decision 1: the check, as people see it
              </h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed mb-5">
                It names what it’s doing at each step, so the wait reads as work being done. It ends in one of three
                results.
              </p>
              <Dots
                items={[
                  <><Strong>Allowed in.</Strong> The email matches a fund or one of its companies</>,
                  <><Strong>Can browse.</Strong> A work email that isn’t on the list</>,
                  <><Strong>Needs a work email.</Strong> A personal address like Gmail, which can’t be matched</>,
                ]}
              />
              <p className="mt-5 text-[var(--color-text-secondary)] leading-relaxed">
                For people who have asked their device to reduce motion, the steps are shown without animation.
              </p>
            </div>
            <GateLoop still={!!shouldReduceMotion} />
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
              Decision 2: four ways to be told “not yet”
            </h3>
            <p className="text-[var(--color-text-secondary)] leading-relaxed max-w-2xl mb-8">
              Each reason for being stopped has its own screen and its own next step. These are the real screens,
              shown with a demo account.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <Shot
                file="no-access-work.jpg"
                w={800}
                h={812}
                alt="The message for a work email that isn’t on the list, showing which domains were checked and how to ask for access"
                caption="Not on the list: it shows what was checked, and how to ask."
              />
              <Shot
                file="no-access-personal.jpg"
                w={800}
                h={812}
                alt="The message for a personal email, asking the person to connect a work email"
                caption="Personal email: it asks for a work email instead."
              />
              <Shot
                file="no-access-pending.jpg"
                w={800}
                h={812}
                alt="The message after a request is sent, saying it is pending verification"
                caption="Request sent: the status stays visible."
              />
              <Shot
                file="no-access-rejected.jpg"
                w={800}
                h={812}
                alt="The message after a request is declined, with the option to send another"
                caption="Declined: it says so, and lets them try again."
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Feedback and changes ━━━ */}
        <Band
          tone="white"
          label="Feedback and changes"
          title="The first version shut people out completely. Review changed that"
          intro="I didn’t run usability tests. I reviewed the work with Bridge’s team as I built it, and most of what changed was the locked-out experience."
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
          <p className="mt-6 text-sm text-[var(--color-text-secondary)]">Dates are from the project’s history, February 2026.</p>

          <div className="mt-12 rounded-2xl bg-[var(--color-mustard-soft)] p-7 max-w-3xl">
            <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Why the block moved</h3>
            <p className="text-[var(--color-text-primary)] leading-relaxed">
              Products that let you look first are easier to want. Someone who can see the perks thinks “I could use
              this for my company”, and then talks to their fund or to Bridge about being added. A closed door gives
              them nothing to ask for.
            </p>
          </div>
        </Band>

        {/* ━━━ Final design ━━━ */}
        <Band
          label="Final design"
          title="What shipped"
          intro="The portal people browse, the page for each perk, and the tools Bridge’s team uses to run it. Click any screen to see it at full size."
        >
          <div className="space-y-14">
            <div className="grid lg:grid-cols-2 gap-x-10 gap-y-14">
              <Shot
                file="grid.jpg"
                alt="The perks listing as a grid of cards, each with a vendor, an offer and its value"
                caption="Browsing by deal."
              />
              <Shot
                file="list.jpg"
                alt="The perks listing grouped by vendor"
                caption="The same perks grouped by vendor, for people who know the tool they want."
              />
            </div>
            <div className="grid lg:grid-cols-2 gap-x-10 gap-y-14">
              <Shot
                file="detail.jpg"
                alt="A perk page, with the offer described on the left and how to redeem it on the right"
                caption="A perk page: the offer on the left, how to claim it on the right."
              />
              <Shot
                file="admin.jpg"
                alt="The admin table of offers, with search and filters"
                caption="Bridge’s team manages offers, vendors, the approved list and access requests."
              />
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[var(--color-powder)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">When the perks can’t load</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  The portal shows the last list it had, with a notice that some information may not be current.
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-powder)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">Accessibility</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  I went through the portal against WCAG 2.2 AA on 13 February: keyboard use, visible focus, touch
                  targets, and motion that can be turned off.
                </p>
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Outcome ━━━ */}
        <Band tone="white" label="Outcome" title="People who were told “not yet” asked to come in">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div className="space-y-10">
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For Bridge</h3>
                <Dots
                  items={[
                    'Six or seven people who weren’t in any fund’s portfolio asked for access through the request screen',
                    'They became paying Bridge customers',
                  ]}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For funds and their companies</h3>
                <Dots
                  items={[
                    'Funds on Bridge can offer perks to their portfolio companies in one place',
                    'Only people from approved funds and their companies can claim them',
                  ]}
                />
              </div>
            </div>
            <div className="rounded-2xl bg-[var(--color-bg)] border border-[var(--color-border)] p-7 self-start">
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Still open</h3>
              <Dots
                items={[
                  'I don’t have a count of perks claimed, so I can’t say how much the portal is used',
                  'The eight-second check was a judgment call. It hasn’t been tested against a shorter one',
                  'What founders and funds think of it hasn’t reached me directly',
                ]}
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Reflection ━━━ */}
        <Band label="Reflection" title="What I learned, and what I’d do differently">
          <div className="grid md:grid-cols-2 gap-6">
            {reflections.map((r) => (
              <div key={r.title} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{r.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            <Strong>How I built it.</Strong> Next.js and Supabase, with perks loaded from GetProven. I built it
            alone, with Claude Code as my coding agent: I made the product and design decisions and reviewed the
            results, and it wrote the code with me. About 250 changes, most of them in February 2026.
          </p>
        </Band>

        {/* ━━━ Next ━━━ */}
        <section className="bg-[var(--color-powder)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight text-balance">
              The portal is live. Have a look around.
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <a
                href="https://perks.brdg.app"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
              >
                Visit perks.brdg.app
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
