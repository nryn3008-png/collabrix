'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SectionReveal, HeroReveal, HeroItem } from '@/lib/motion';

const IMG = '/case-studies/quantive-watch-okr';

/* ─── Icons (stroke style, colour from the parent) ─── */

function IconZoom({ className = '' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-4.3-4.3M11 8v6m-3-3h6m4 0a7 7 0 11-14 0 7 7 0 0114 0z" />
    </svg>
  );
}

function IconClose({ className = '' }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 6l12 12M18 6L6 18" />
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
  title,
  w = 1440,
  h = 900,
}: {
  file: string;
  alt: string;
  caption: string;
  title?: string;
  w?: number;
  h?: number;
}) {
  const [open, setOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Open the picture large in a dialog; the page behind stops scrolling while it's open.
  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open && !d.open) d.showModal();
    if (!open && d.open) d.close();
    document.documentElement.style.overflow = open ? 'hidden' : '';
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, [open]);

  return (
    <figure>
      {title && <h4 className="mb-4 text-lg font-semibold text-[var(--color-text-primary)]">{title}</h4>}
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label={`View larger: ${alt}`}
        className="relative block w-full cursor-zoom-in rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-elevated)] shadow-[0_20px_50px_-24px_rgba(15,28,46,0.35)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
      >
        <Image
          src={`${IMG}/${file}`}
          alt=""
          width={w}
          height={h}
          sizes="(min-width: 1120px) 1056px, 92vw"
          className="w-full h-auto"
        />
        <span className="lg:hidden absolute right-2 bottom-2 inline-flex items-center gap-1.5 rounded-full bg-[var(--color-text-primary)] px-2.5 py-1 text-xs font-medium text-white">
          <IconZoom className="w-3.5 h-3.5" />
          Tap to zoom
        </span>
      </button>
      <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">{caption}</figcaption>

      <dialog
        ref={dialogRef}
        onClose={() => setOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setOpen(false);
        }}
        aria-label={title ?? 'Picture, larger'}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-[rgba(15,28,46,0.92)] p-0 backdrop:bg-transparent"
      >
        {open && (
          <div className="flex h-full flex-col">
            <div className="flex items-center justify-between gap-4 px-4 py-3 text-white">
              <p className="text-sm">
                <span className="lg:hidden">Drag to move around. Pinch to zoom further.</span>
              </p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-4 text-sm font-semibold text-[var(--color-text-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <IconClose className="w-4 h-4" />
                Close
              </button>
            </div>
            <div
              className="flex-1 overflow-auto px-4 pb-6"
              onClick={(e) => {
                if (e.target === e.currentTarget) setOpen(false);
              }}
            >
              <Image
                src={`${IMG}/${file}`}
                alt={alt}
                width={w}
                height={h}
                unoptimized
                className="mx-auto h-auto max-w-none rounded-lg bg-white"
                style={{ width: Math.min(w, 1200) }}
              />
            </div>
          </div>
        )}
      </dialog>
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

const heroFacts = [
  { value: '1 quarter', label: 'from a one-line customer request to a shipped feature' },
  { value: '2 ways in', label: 'watch a public OKR yourself, or be added to a private one by its owner' },
  { value: '8 languages', label: 'the menu was checked in, beyond English, for a workforce spread across the world' },
];

const before = [
  'You want to keep an eye on an OKR that isn’t yours',
  'Someone adds you to it as an owner or teammate',
  'Its progress now counts as yours too',
  'The OKR tree shows people who aren’t really responsible',
];

const after = [
  'You open the OKR',
  'You switch on Watch, or its owner adds you as a watcher',
  'You get the same updates its owners get',
  'Nothing about who owns it changes',
];

const research = [
  {
    title: 'Wrote about ten questions',
    text: 'With my senior manager, I prepared questions on the everyday problems with OKRs, whether watching was the real need or plain following would do, and what they expected it to do.',
  },
  {
    title: 'Spoke to the team at Adobe',
    text: 'The team that manages the tool at Adobe joined calls with me, my senior manager and the product manager.',
  },
  {
    title: 'Looked at how following works elsewhere',
    text: 'Following a person on Instagram, and watching an issue on GitHub or Jira: how you start, how you stop, and how each one tells you what changed.',
  },
];

const decisions = [
  {
    title: 'Anyone can watch a public OKR. A private one needs its owner',
    need: 'People had to keep up with OKRs across the company, but some OKRs are private for a reason, such as one between a person and their manager.',
    choice:
      'On a public OKR, anyone who finds it can switch on Watch. On a private OKR, the watcher is added by its owner or by a person with full permissions in the organisation. Everyone else, including people with view-only access, can watch for themselves but can’t add anyone.',
    tradeoff: 'For private OKRs the owner still has a small job to do, in return for keeping control of who sees their work.',
    shot: {
      file: 'decision-view-only.jpg',
      w: 700,
      h: 400,
      max: 'max-w-[520px]',
      alt: 'The watch menu as a person who can’t add others sees it: the Watch Objective switch and the Watched by list, with no field for adding other people',
      caption: 'The menu for someone who can’t add others, such as a view-only user: they can watch, but there’s no Add Watcher field.',
    },
  },
  {
    title: 'Call it “watch”, not “follow” or “subscribe”',
    need: 'The word had to say exactly what you get, in a work tool used by a very large company.',
    choice:
      'We considered follow, subscribe and add. Follow and subscribe come from social media and each means something else there. Watch says what it is: you look on from a distance.',
    tradeoff: 'It’s a less familiar word than follow, so the menu carries one plain line saying what watching gives you.',
    shot: {
      file: 'decision-wording.jpg',
      w: 296,
      h: 130,
      max: 'max-w-[296px]',
      alt: 'The top of the watch menu: the title Watch Objective with a switch, and below it the line Get notifications about activity and updates to this Objective',
      caption: 'The word, and the one line under it that says what you get.',
    },
  },
  {
    title: 'An eye icon in the header of the OKR',
    need: 'People had to find the control without it competing with editing and sharing.',
    choice:
      'I made two or three placements as a Figma prototype, and we collected feedback in Dovetail: where people went to look for it, and where they got lost. The header won, and I settled it together with my senior manager.',
    tradeoff: 'An icon alone says less than a labelled button, so it has a tooltip, which changes from Watch to Unwatch once you’re watching.',
    shot: {
      file: 'decision-eye.jpg',
      w: 700,
      h: 72,
      max: 'max-w-[520px]',
      alt: 'The right end of the OKR header, with the eye button outlined, beside the share and more buttons',
      caption: 'The eye button in the header, beside share and more.',
    },
  },
];

const emailSubjects = [
  { item: 'Objective', added: 'You’re now watching an Objective', removed: 'You’re no longer watching an Objective' },
  { item: 'Key Result', added: 'You’re now watching a Key Result', removed: 'You’re no longer watching a Key Result' },
  {
    item: 'Several of one kind',
    added: 'You’re now watching {N} {Objectives / Key Results}',
    removed: 'You’re no longer watching {N} {Objectives / Key Results}',
  },
  { item: 'A mix of both', added: 'You’re now watching OKRs', removed: 'You’re no longer watching OKRs' },
];

const reflections = [
  {
    title: 'A request is where the research starts',
    text: 'This began as one vague line from a customer. The questions and the calls turned it into a clear need: see an OKR without becoming responsible for it.',
  },
  {
    title: 'Engineers are stakeholders too',
    text: 'The filter beat the separate page because it reused what the product already had. Looking after the people who build the feature is part of the design.',
  },
  {
    title: 'One customer’s request changes the product for everyone',
    text: 'Adobe asked, but every Quantive customer got the result. That’s why the menu had to work in other languages, for view-only users and for people using a keyboard or a screen reader.',
  },
];

/* ─── Page ─── */

export default function QuantiveWatchOkrCaseStudy() {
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
                  Quantive · I led the design · Built for Adobe, shipped to every customer
                </p>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.03em] text-balance max-w-4xl">
                  To see an OKR, you had to own it. I designed a way to just watch
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-6 text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                  In Quantive, the only way to keep up with a private or team OKR was to be added to it, and that
                  made you answerable for its progress. Adobe asked for something better. I led the design of
                  watching: one switch that lets anyone keep up with an OKR without becoming part of it.
                </p>
              </HeroItem>
              <HeroItem>
                <dl className="mt-14 grid sm:grid-cols-3 gap-x-10 gap-y-8 border-t border-[var(--color-powder-strong)] pt-8">
                  {heroFacts.map((n) => (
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
                  file="add-watcher.jpg"
                  alt="An Objective open in Quantive. The eye button in its header opens a small menu with a Watch Objective switch turned on, a Watched by list with one person, and an Add Watcher field"
                  caption="The whole feature in one menu: a switch to watch, who else is watching, and a field to add someone. The rest of the screen is blurred."
                />
              </HeroItem>
            </HeroReveal>
          </div>
        </section>

        {/* ━━━ Context ━━━ */}
        <Band tone="white" label="Context" title="It started with one line from Adobe">
          <div className="grid lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] gap-x-20 gap-y-12">
            <div className="space-y-5 text-lg text-[var(--color-text-secondary)] leading-relaxed">
              <p>
                Quantive, formerly Gtmhub, makes software for setting and tracking OKRs: an Objective says what a
                team wants to achieve, and its Key Results measure how far along it is. Every OKR links up to the
                company’s top goals, and that chain is called the OKR tree.
              </p>
              <p>
                Adobe ran its OKRs on Quantive, with staff around the world. Their request arrived as one vague
                line: they wanted some way to follow OKRs. It became a core item for the quarter, and it was
                assigned to me.
              </p>
              <p className="text-[var(--color-text-primary)] font-medium border-l-4 border-[var(--color-mustard)] pl-5">
                The first job was to find out what they actually needed.
              </p>
            </div>
            <div className="space-y-10">
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">Who did what</h3>
                <Dots
                  items={[
                    <><Strong>Me:</Strong> the core idea, the flows, the screens, the emails and the wording. I also spoke to the customer</>,
                    <><Strong>A junior designer</Strong> took on parts of the work that I handed over</>,
                    <><Strong>The product manager</Strong> wrote the stories and use cases and worked with engineering</>,
                    <><Strong>An accessibility designer</Strong> wrote the accessibility notes</>,
                    <><Strong>My senior manager</Strong> joined the customer calls and the bigger decisions</>,
                  ]}
                />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">What I had to work within</h3>
                <Dots
                  items={[
                    'It had to ship within one quarter',
                    'Any change would reach every Quantive customer, not only Adobe',
                    'A large, complex product, where new pages are expensive to build',
                  ]}
                />
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Problem ━━━ */}
        <Band
          label="Users and the problem"
          title="Seeing an OKR and being responsible for it were the same thing"
          intro="Quantive has public OKRs, which the whole company can find, and private ones: a team’s, one person’s, or one agreed between a person and their manager."
        >
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                title: 'To see it, you had to join it',
                text: 'If you weren’t part of a team or a private OKR, you couldn’t see it or follow it. The only way in was to be added.',
              },
              {
                title: 'Joining made you answerable',
                text: 'Once you were part of an OKR, its progress depended on you too, even if all you wanted was to keep up with it.',
              },
              {
                title: 'The workaround broke the OKR tree',
                text: 'People were added as owners or teammates just so they could look. The tree then showed the wrong people, and some were afraid to join anything in case they broke it.',
              },
            ].map((c) => (
              <div key={c.title} className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{c.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{c.text}</p>
              </div>
            ))}
          </div>

          <figure className="mt-12">
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { name: 'Before: how people coped', steps: before, tone: 'bg-[var(--color-bg-elevated)] border border-[var(--color-border)]' },
                { name: 'After: watching', steps: after, tone: 'bg-[var(--color-mustard-soft)]' },
              ].map((col) => (
                <div key={col.name} className={`rounded-2xl p-7 ${col.tone}`}>
                  <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">{col.name}</h3>
                  <ol>
                    {col.steps.map((s, i) => (
                      <li key={s}>
                        <div className="flex items-center gap-4 rounded-xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] px-4 py-3">
                          <span className="flex items-center justify-center w-7 h-7 rounded-full bg-[var(--color-accent)] text-white text-sm font-semibold shrink-0">
                            {i + 1}
                          </span>
                          <span className="text-[var(--color-text-primary)]">{s}</span>
                        </div>
                        {i < col.steps.length - 1 && (
                          <div className="flex justify-center py-1.5 text-[var(--color-text-tertiary)]">
                            <IconArrowDown className="w-4 h-4" />
                          </div>
                        )}
                      </li>
                    ))}
                  </ol>
                </div>
              ))}
            </div>
            <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
              There was no earlier version of this feature, so the “before” is the workaround people used.
            </figcaption>
          </figure>
        </Band>

        {/* ━━━ Research ━━━ */}
        <Band tone="white" label="Research" title="Turning one vague line into a clear need">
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
                    'They didn’t want to take part in more OKRs. They wanted to see them and hear about changes',
                    'The workaround had a real cost: an OKR tree that no longer showed who was responsible',
                    'In the products I looked at, following came with two things: a way to start and stop it yourself, and updates when something changes',
                  ]}
                />
              </div>
              <div className="rounded-2xl bg-[var(--color-mustard-soft)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-2">The problem, in one sentence</h3>
                <p className="text-[var(--color-text-primary)] leading-relaxed">
                  People need to keep up with an OKR they don’t own, without being added to it and without changing
                  who is responsible for it.
                </p>
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Explore ━━━ */}
        <Band
          label="Exploring options"
          title="Where do the OKRs you watch live?"
          intro="Watching one OKR is a switch. Watching twenty needs a place to see them together. I designed two answers."
        >
          <div className="grid lg:grid-cols-2 gap-x-10 gap-y-14">
            <div>
              <Shot
                file="dedicated-page.jpg"
                alt="A separate Watched OKRs page in Quantive, with checkboxes beside each objective, five items selected and an Unwatch button"
                caption="Option 1: a separate Watched OKRs page, with its own place in the menu and a way to unwatch many at once."
              />
              <p className="mt-5 text-[var(--color-text-secondary)] leading-relaxed">
                <Strong>Not chosen.</Strong> A new page was a lot for engineering to build in a product this
                complex, and it would not have fitted in the quarter.
              </p>
            </div>
            <div>
              <Shot
                file="saved-view.jpg"
                alt="The OKR list in Quantive filtered to watched OKRs and saved as a view named My Watched OKRs, with a message confirming the view was created"
                caption="Option 2: one more filter on the OKR list, saved as a view called My Watched OKRs."
              />
              <p className="mt-5 text-[var(--color-text-secondary)] leading-relaxed">
                <Strong>Chosen.</Strong> Saved views already existed, so people got their list in a place they
                knew, and engineering could reuse the filtering they had. The trade-off: the separate page could
                unwatch many OKRs at once, and we gave that up to ship within the quarter.
              </p>
            </div>
          </div>

          <div className="mt-16 pt-12 border-t border-[var(--color-border)]">
            <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
              How the chosen option works
            </h3>
            <p className="mt-3 max-w-[640px] text-[var(--color-text-secondary)] leading-relaxed">
              Two steps, both in places people already knew: pick the new filter, then save the list as a view.
            </p>
          </div>
          <div className="mt-8 grid lg:grid-cols-2 gap-x-10 gap-y-14">
            <Shot
              file="filter.jpg"
              alt="The filter menu on the OKR list in Quantive, with a new entry called OKRs Watched By among the existing filters"
              caption="Step 1: one new entry, “OKRs Watched By”, in the filter list people already used."
            />
            <Shot
              file="save-as.jpg"
              w={2000}
              h={1245}
              alt="Quantive’s Save As dialog with the name My Watched OKRs typed in, above Save and Cancel buttons"
              caption="Step 2: save the filtered list with the product’s existing Save As dialog. Here it’s named “My Watched OKRs”."
            />
          </div>
        </Band>

        {/* ━━━ Decisions ━━━ */}
        <Band tone="white" label="Key design decisions" title="Three decisions that shaped the menu">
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
                    ['What we chose', d.choice],
                    ['The trade-off', d.tradeoff],
                  ].map(([k, v]) => (
                    <div key={k}>
                      <dt className="text-sm font-semibold text-[var(--color-text-primary)]">{k}</dt>
                      <dd className="mt-1 text-[var(--color-text-secondary)] leading-relaxed">{v}</dd>
                    </div>
                  ))}
                  <div className={`pt-2 ${d.shot.max}`}>
                    <Shot file={d.shot.file} w={d.shot.w} h={d.shot.h} alt={d.shot.alt} caption={d.shot.caption} />
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </Band>

        {/* ━━━ Test and iterate ━━━ */}
        <Band
          label="Test and iterate"
          title="Checked in eight languages, and for people using a keyboard or a screen reader"
          intro="The design went through many rounds. These two checks are the ones I can show."
        >
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                Does it hold up in other languages?
              </h3>
              <p className="mt-3 max-w-[640px] text-[var(--color-text-secondary)] leading-relaxed">
                Adobe’s staff work in many languages, so I set the menu in Bulgarian, German, Spanish, French,
                Portuguese, Italian, Simplified Chinese and Arabic to see if the switch and its text still fitted.
              </p>
              <div className="mt-8">
                <Shot
                  file="languages.jpg"
                  w={2000}
                  h={626}
                  alt="The watch menu for an Objective and for a Key Result, each set in Bulgarian, German, Spanish, French, Portuguese, Italian, Simplified Chinese and Arabic"
                  caption="The menu for an Objective and a Key Result in eight languages. Longer titles, like the Bulgarian and German ones, wrap onto two lines beside the switch, and the Arabic one reads right to left."
                />
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                Does it work without a mouse?
              </h3>
              <p className="mt-3 max-w-[640px] text-[var(--color-text-secondary)] leading-relaxed">
                An accessibility designer reviewed the flow and wrote notes for engineering: the order of keyboard
                focus, what a screen reader should announce, and how to remove a watcher from the keyboard. The
                menu follows the standard pattern for a menu button and keeps the keyboard order the product
                already had.
              </p>
              <div className="mt-8 grid lg:grid-cols-2 gap-x-10 gap-y-14">
                <Shot
                  file="a11y-focus.jpg"
                  w={2000}
                  h={1110}
                  alt="An Objective open in Quantive with numbered pins on the close button, the status menu and the eye button, and a note saying the tab order continues as previously implemented"
                  caption="Keyboard order: the numbered pins show where focus goes, with the eye button as the third stop."
                />
                <Shot
                  file="a11y-notes.jpg"
                  w={2000}
                  h={1110}
                  alt="The watch menu open with notes pinned beside each part, saying what a screen reader should announce for the eye button, the switch, the watcher list and the field for adding a watcher"
                  caption="Screen reader notes: the eye button announces “Watch OKR”, the list is described as “Watched by”, and Backspace removes a watcher."
                />
                <Shot
                  file="a11y-save-as.jpg"
                  w={2000}
                  h={620}
                  alt="The Save As dialog with two notes pinned on it, one naming the text field component and one naming the dialog component"
                  caption="Saving a view: the notes name the dialog and text field components it’s built from."
                />
                <Shot
                  file="a11y-filter.jpg"
                  w={2000}
                  h={620}
                  alt="The filter panel on the OKR list with a note saying the whole Filter component needs to be developed as part of the design system and migrated, and then covered for accessibility as a separate roadmap item"
                  caption="The filter: the review noted that the whole filter needed rebuilding in the design system first, so its accessibility became a separate roadmap item."
                />
              </div>
            </div>
          </div>
        </Band>

        {/* ━━━ Final design ━━━ */}
        <Band
          tone="white"
          label="Final design"
          title="One menu, and everything around it"
          intro="The menu is small. Most of the work was in what surrounds it: every state it can be in, and who gets told what."
        >
          <div className="space-y-16">
            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                The menu, in every state
              </h3>
              <p className="mt-3 max-w-[640px] text-[var(--color-text-secondary)] leading-relaxed">
                The edge cases were drawn too: no watchers yet, more than three watchers, an owner opening the
                menu, and a person who can’t add others.
              </p>
              <div className="mt-8 grid lg:grid-cols-2 gap-x-10 gap-y-14">
                <Shot
                  file="key-result.jpg"
                  title="On a Key Result"
                  h={898}
                  alt="A Key Result open in Quantive with the same watch menu, here titled Watch Key Result"
                  caption="It works the same on a Key Result as on an Objective."
                />
                <Shot
                  file="more-watchers.jpg"
                  title="With many watchers"
                  alt="The watch menu with three watchers listed and a View 7 more link below them"
                  caption="With many watchers, the list shows three, then “View 7 more”. A product-wide rule kept menus like this short, so the key results and progress behind stay in view."
                />
              </div>
              <div className="mt-14 space-y-14">
                <Shot
                  file="states-default.jpg"
                  title="Every state, for someone who can add watchers"
                  w={1151}
                  h={698}
                  alt="The watch menu drawn in each state, from no watchers yet to one, two, three, five and more than five watchers, each shown closed and with the search for a person to add open"
                  caption="The full menu, with the Add Watcher field, drawn as components for engineering: no watchers yet, then one, two and three, then longer lists with “View 2 more” and “View less”. Each is shown closed and with the search for a person open."
                />
                <Shot
                  file="states-owner.jpg"
                  title="For an owner"
                  w={1151}
                  h={351}
                  alt="The same menu states for someone who owns the Objective: the switch is greyed out and the line reads You or your team owns this Objective"
                  caption="The same states for an owner: the switch is off, with the line “You or your team owns this Objective”. The owner can still add watchers."
                />
                <Shot
                  file="states-not-owner.jpg"
                  title="For someone who can’t add watchers"
                  w={1056}
                  h={712}
                  alt="The same menu states for someone who doesn’t own the Objective: the Watch Objective switch and the Watched by list, from no watchers yet to a long list, with no field for adding a watcher"
                  caption="The same states for someone who isn’t an owner and doesn’t have full permissions: they can switch on Watch and see who else is watching, but there’s no field to add anyone."
                />
                <div className="max-w-[360px]">
                  <Shot
                    file="watcher-row.jpg"
                    title="One watcher row"
                    w={488}
                    h={364}
                    alt="One watcher row in three states: the name alone, the name with a remove button, and the name with the remove button greyed out"
                    caption="One row of the list as a component: the name alone, with a remove button, and with that button disabled for people who can’t remove this watcher."
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                What a watcher is told
              </h3>
              <div className="mt-3 max-w-[640px] space-y-4 text-[var(--color-text-secondary)] leading-relaxed">
                <p>
                  A watcher gets the same updates as the people who own the OKR: progress, changes, people added,
                  and if it’s deleted. They’re also told when someone adds or removes them as a watcher, by email
                  and in the product.
                </p>
                <p>
                  If you own an OKR, the switch is off for you, with a line saying that you or your team own it.
                  You already get everything.
                </p>
              </div>
              <div className="mt-8 grid lg:grid-cols-2 gap-x-10 gap-y-14 items-start">
                <Shot
                  file="emails.jpg"
                  title="By email"
                  w={1480}
                  h={854}
                  alt="Four emails from Quantive Results telling a person they were added or removed as a watcher of an Objective or a Key Result, each with a button to view it"
                  caption="Added or removed, for an Objective or a Key Result."
                />
                <Shot
                  file="in-app.jpg"
                  title="In the product"
                  w={936}
                  h={528}
                  alt="Quantive’s notifications panel, listing messages such as a person added you as a watcher of an Objective, each with a button to view it"
                  caption="The same news in the notifications panel, with a button straight to the OKR."
                />
              </div>
            </div>

            <figure>
              <h4 className="mb-4 text-lg font-semibold text-[var(--color-text-primary)]">The email subjects</h4>
              <div className="rounded-2xl border border-[var(--color-border)] overflow-hidden">
                <div className="hidden md:grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,2fr)] gap-6 px-7 py-4 bg-[var(--color-powder)] text-sm font-semibold text-[var(--color-text-primary)]">
                  <p>You were added to or removed from</p>
                  <p>Subject when added</p>
                  <p>Subject when removed</p>
                </div>
                {emailSubjects.map((e) => (
                  <div
                    key={e.item}
                    className="grid md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)_minmax(0,2fr)] gap-x-6 gap-y-2 px-7 py-5 border-t border-[var(--color-border)] first:border-0 md:first:border-t"
                  >
                    <p className="font-medium text-[var(--color-text-primary)]">{e.item}</p>
                    <p className="text-[var(--color-text-secondary)]">
                      <span className="md:hidden font-semibold text-[var(--color-text-primary)]">Added: </span>
                      {e.added}
                    </p>
                    <p className="text-[var(--color-text-secondary)]">
                      <span className="md:hidden font-semibold text-[var(--color-text-primary)]">Removed: </span>
                      {e.removed}
                    </p>
                  </div>
                ))}
              </div>
              <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">
                Written for all eight cases, including being added to several OKRs at once.
              </figcaption>
            </figure>
          </div>
        </Band>

        {/* ━━━ Outcome ━━━ */}
        <Band label="Outcome" title="People began watching OKRs freely">
          <div className="grid lg:grid-cols-2 gap-x-16 gap-y-12">
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For the people using it</h3>
              <Dots
                items={[
                  'They can keep up with any OKR they’re allowed to see without being added to it',
                  'The fear of breaking the OKR tree by joining an OKR went away, so people started watching often',
                  'Owners decide who watches their private OKRs',
                ]}
              />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-5">For Quantive and Adobe</h3>
              <Dots
                items={[
                  'It shipped as designed, within the quarter',
                  'Adobe’s team and our own team were happy with it',
                  'Nobody has to be added to an OKR just to see it, so the OKR tree stays as it is',
                  'The filter took engineering the longest, because it changed the OKR list for every customer, not only Adobe',
                ]}
              />
            </div>
          </div>
        </Band>

        {/* ━━━ Reflection ━━━ */}
        <Band tone="white" label="Reflection" title="What I learned">
          <div className="grid md:grid-cols-3 gap-6">
            {reflections.map((r) => (
              <div key={r.title} className="rounded-2xl border border-[var(--color-border)] p-7">
                <h3 className="text-lg font-semibold text-[var(--color-text-primary)] mb-3">{r.title}</h3>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">{r.text}</p>
              </div>
            ))}
          </div>
          <p className="mt-12 text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
            <Strong>How it was made.</Strong> Designed in Figma, tested as a Figma prototype with feedback collected
            in Dovetail, and handed to engineering with every state, the email wording and the accessibility notes.
          </p>
        </Band>

        {/* ━━━ Next ━━━ */}
        <section className="bg-[var(--color-powder)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight text-balance">
              See what I designed and built after Quantive
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/work/bridge-os"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
              >
                Read the Bridge OS case study
              </Link>
              <Link
                href="/work"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-all duration-200"
              >
                Back to all work
              </Link>
            </div>
            <p className="mt-6 text-[var(--color-text-secondary)]">
              Have a feature like this to work out?{' '}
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
