'use client';

import { SectionReveal, StaggerContainer, StaggerItem } from '@/lib/motion';

const clients = [
  {
    title: 'Founders',
    description:
      'You have an idea and need to move from concept to MVP. I help you design and build the first version—fast, focused, and fundable.',
  },
  {
    title: 'Startups',
    description:
      'Your product exists but needs better UX, a design system, or faster iteration cycles. I plug in and help your team ship better work.',
  },
  {
    title: 'Product teams',
    description:
      'You need design support that understands engineering tradeoffs. I work alongside your devs, not in a silo.',
  },
  {
    title: 'Solo builders',
    description:
      'You\'re technical but need design help—or you\'re a designer who needs build support. I fill the gap.',
  },
];

const projectTypes = [
  'MVPs',
  'SaaS products',
  'Internal tools',
  'Design systems',
  'Landing pages',
  'Product redesigns',
];

export default function WhoIHelp() {
  return (
    <SectionReveal id="clients" className="py-20 md:py-28">
      <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 grid lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-10 lg:gap-20">
        <div>
          <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
            Who I work with
          </h2>
          <p className="text-lg text-[var(--color-text-secondary)] mb-8">
            People building products, whether you&apos;re just starting or improving
            something that already exists.
          </p>
          <div className="flex flex-wrap gap-2.5">
            {projectTypes.map((type) => (
              <span
                key={type}
                className="px-3.5 py-1.5 text-sm text-[var(--color-text-primary)] bg-[var(--color-mustard-soft)] rounded-full"
              >
                {type}
              </span>
            ))}
          </div>
        </div>

        <StaggerContainer className="border-t border-[var(--color-border)]">
          {clients.map((client) => (
            <StaggerItem
              key={client.title}
              className="grid sm:grid-cols-[10rem_1fr] gap-x-6 gap-y-1 py-5 border-b border-[var(--color-border)]"
            >
              <h3 className="text-lg font-semibold text-[var(--color-text-primary)]">{client.title}</h3>
              <p className="text-[var(--color-text-secondary)] leading-relaxed">{client.description}</p>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionReveal>
  );
}
