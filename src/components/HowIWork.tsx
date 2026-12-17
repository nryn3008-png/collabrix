'use client';

import Image from 'next/image';
import { useState, type ReactNode } from 'react';
import { motion } from 'framer-motion';
import { SectionReveal } from '@/lib/motion';
import { Wireframe } from '@/components/HeroShowcase';

const SCREEN = '/case-studies/bridge-jobs/hero-job-board.jpg';

function Screen({ alt }: { alt: string }) {
  return (
    <Image src={SCREEN} alt={alt} fill sizes="(min-width: 1024px) 600px, 90vw" className="object-cover" />
  );
}

const NEEDS = [
  { who: 'Talent', need: 'See which VCs back a company' },
  { who: 'Hiring manager', need: 'Post jobs without duplicates' },
  { who: 'VC team', need: 'Choose which companies show' },
];

function DiscoverVisual() {
  return (
    <div className="h-full flex flex-col justify-center gap-1.5 sm:gap-4 px-4 sm:px-10 bg-[var(--color-powder)]">
      {NEEDS.map(({ who, need }, i) => (
        <div
          key={who}
          className={`w-[88%] sm:w-[82%] px-3.5 py-2 sm:px-5 sm:py-3.5 rounded-xl bg-white border border-[var(--color-powder-strong)] ${
            ['', 'self-center', 'self-end'][i]
          }`}
        >
          <p className="text-xs text-[var(--color-text-tertiary)]">{who}</p>
          <p className="text-[13px] sm:text-base font-medium leading-snug text-[var(--color-text-primary)]">{need}</p>
        </div>
      ))}
    </div>
  );
}

const SURFACES = [
  { name: 'Public board', state: 'Visible' },
  { name: 'Techstars', state: 'Hidden' },
  { name: 'Orange DAO', state: 'Featured' },
];

function DefineVisual() {
  return (
    <div className="h-full flex flex-col items-center justify-center px-5 sm:px-10 bg-[var(--color-powder)]">
      <div className="px-5 py-3 rounded-xl bg-[var(--color-mustard)] text-center text-sm sm:text-base font-medium text-[var(--color-text-primary)]">
        One job record
      </div>
      <svg className="w-2/3 h-10 sm:h-16 text-[var(--color-text-tertiary)]" viewBox="0 0 300 60" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path d="M150 0v60M150 28H2v32M150 28h148v32" stroke="currentColor" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="w-full grid grid-cols-3 gap-2 sm:gap-4">
        {SURFACES.map(({ name, state }) => (
          <div key={name} className="px-2 py-3 sm:py-4 rounded-xl bg-white border border-[var(--color-powder-strong)] text-center">
            <p className="text-xs sm:text-sm font-medium text-[var(--color-text-primary)]">{name}</p>
            <p className="mt-0.5 text-xs text-[var(--color-text-tertiary)]">{state}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DevelopVisual() {
  return (
    <>
      <Wireframe />
      <div className="absolute inset-0" style={{ clipPath: 'polygon(0 0, 62% 0, 42% 100%, 0 100%)' }}>
        <Screen alt="Bridge Jobs, half wireframe and half finished interface" />
      </div>
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d="M62 0L42 100" stroke="var(--color-mustard)" strokeWidth="4" vectorEffect="non-scaling-stroke" />
      </svg>
    </>
  );
}

const steps: { title: string; description: string; caption: string; visual: ReactNode }[] = [
  {
    title: 'Discover',
    description:
      'I start with the problem, the people and the limits. On Bridge Jobs, three groups wanted different things from the same job post.',
    caption: 'What each group needed',
    visual: <DiscoverVisual />,
  },
  {
    title: 'Define',
    description:
      'Then I decide what matters and how it fits together. Here, one job record could appear differently in each network.',
    caption: 'How one job reaches each page',
    visual: <DefineVisual />,
  },
  {
    title: 'Design',
    description:
      'I set the layout and hierarchy using tokens and reusable components, so the screens work as a system from the start.',
    caption: 'Layout on a 12-column grid',
    visual: <Wireframe />,
  },
  {
    title: 'Develop',
    description:
      'I build it as real front-end code with AI-assisted tools, checking each piece against the design as it goes in.',
    caption: 'Design becoming code',
    visual: <DevelopVisual />,
  },
  {
    title: 'Deploy',
    description:
      'I put it in front of real users, then keep improving it. The job board is live today.',
    caption: 'jobs.brdg.app',
    visual: <Screen alt="The finished Bridge Jobs job board" />,
  },
];

function Frame({ caption, children }: { caption: ReactNode; children: ReactNode }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[var(--color-powder-strong)] bg-white shadow-[0_24px_60px_-24px_rgba(15,28,46,0.28)]">
      <div className="px-4 py-3 text-sm text-[var(--color-text-secondary)] border-b border-[var(--color-border)]">
        {caption}
      </div>
      <div className="relative aspect-[1440/900] overflow-hidden">{children}</div>
    </div>
  );
}

/**
 * One product carried through all five steps. On desktop the picture stays in
 * place and changes as each step reaches the middle of the screen; on smaller
 * screens every step carries its own picture.
 */
export default function HowIWork() {
  const [active, setActive] = useState(0);

  return (
    <SectionReveal id="process" className="py-20 md:py-28">
      <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
          From open question to live product
        </h2>
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mb-12">
          This is how I work, shown with one real project: Bridge Jobs.
        </p>

        <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-16">
          <ol className="space-y-14 lg:space-y-0">
            {steps.map((step, i) => (
              <motion.li
                key={step.title}
                onViewportEnter={() => setActive(i)}
                viewport={{ margin: '-50% 0px -50% 0px' }}
                className="lg:min-h-[46vh] lg:flex lg:flex-col lg:justify-center"
              >
                <div
                  className={`lg:pl-6 lg:border-l-4 transition-colors duration-300 ${
                    active === i ? 'lg:border-[var(--color-mustard)]' : 'lg:border-[var(--color-border)]'
                  }`}
                >
                  <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-2">
                    <span className="mr-2.5 text-[var(--color-text-tertiary)] font-medium">{i + 1}</span>
                    {step.title}
                  </h3>
                  <p className="text-[var(--color-text-secondary)] leading-relaxed">{step.description}</p>
                </div>
                <div className="mt-6 lg:hidden">
                  <Frame caption={step.caption}>{step.visual}</Frame>
                </div>
              </motion.li>
            ))}
          </ol>

          <div className="hidden lg:block">
            <div className="sticky top-[calc(50vh-13rem)]">
              <Frame caption={steps[active].caption}>
                {steps.map((step, i) => (
                  <div
                    key={step.title}
                    aria-hidden={active !== i}
                    className={`absolute inset-0 transition-opacity duration-500 motion-reduce:transition-none ${
                      active === i ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {step.visual}
                  </div>
                ))}
              </Frame>
            </div>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
