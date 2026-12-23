'use client';

import Image from 'next/image';
import { SectionReveal } from '@/lib/motion';

const facts = [
  { label: 'Most recently', value: 'AI-native Product Designer at Bridge' },
  { label: 'Before', value: 'Product Designer at Quantive' },
  { label: 'Studied', value: 'Industrial Design, Avantika University' },
  { label: 'Based in', value: 'India, working remotely' },
];

export default function About() {
  return (
    <SectionReveal id="about" className="py-20 md:py-28 bg-[var(--color-bg-elevated)]">
      <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] gap-12 lg:gap-20 items-center">
          {/* Offset mustard block behind the photo */}
          <div className="relative w-full max-w-72 md:max-w-none mr-4 mb-4">
            <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-2xl bg-[var(--color-mustard)]" aria-hidden="true" />
            <Image
              src="/avatar.jpg"
              alt="Aman Soni"
              width={800}
              height={800}
              sizes="(min-width: 768px) 420px, 288px"
              className="relative w-full aspect-square object-cover rounded-2xl"
            />
          </div>

          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight leading-tight mb-6">
              I got tired of watching good designs get lost in handoff, so I learned to build.
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-8">
              Over 5+ years with startups and product teams, I&apos;ve seen the best work happen when
              design and development sit close together. Now I do both: fewer surprises, faster
              changes, and decisions tied to what people actually need.
            </p>

            <dl className="border-t border-[var(--color-border)] mb-8">
              {facts.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[6rem_1fr] gap-4 py-3 border-b border-[var(--color-border)]">
                  <dt className="text-[var(--color-text-tertiary)]">{label}</dt>
                  <dd className="font-medium text-[var(--color-text-primary)]">{value}</dd>
                </div>
              ))}
            </dl>

            <a
              href="/knowmore"
              className="inline-flex items-center justify-center px-6 py-3 font-medium text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-colors duration-200"
            >
              See my experience
            </a>
          </div>
        </div>
      </div>
    </SectionReveal>
  );
}
