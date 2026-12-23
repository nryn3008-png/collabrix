'use client';

import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HeroReveal, HeroItem } from '@/lib/motion';
import ProjectCard from '@/components/ProjectCard';
import { companies, projects, upcoming } from '@/lib/projects';

export default function Work() {
  return (
    <>
      <Header />
      <main className="pt-24 md:pt-28 pb-20 md:pb-32">
        <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
          <HeroReveal>
            <HeroItem>
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors group mb-5"
              >
                <svg
                  className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                </svg>
                Back to home
              </Link>
              <h1 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight leading-tight">
                Selected work
              </h1>
              <p className="mt-3 text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-[var(--max-width-text)]">
                Case studies from products I designed and built, grouped by where I made them.
              </p>
            </HeroItem>

            {companies.map((company) => {
              const items = projects.filter((p) => p.company === company.name);
              const soon = upcoming.filter((p) => p.company === company.name);
              if (items.length === 0 && soon.length === 0) return null;
              return (
                <section key={company.name} aria-labelledby={`company-${company.name}`} className="mt-10 md:mt-12">
                  <HeroItem>
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-b border-[var(--color-border)] pb-3 mb-6">
                      <div className="flex flex-wrap items-baseline gap-x-3">
                        <h2
                          id={`company-${company.name}`}
                          className="text-xl font-semibold text-[var(--color-text-primary)] tracking-tight"
                        >
                          {company.name}
                        </h2>
                        <p className="text-[var(--color-text-secondary)]">{company.about}</p>
                      </div>
                      <p className="text-sm text-[var(--color-text-secondary)]">
                        {company.role} · {company.period}
                      </p>
                    </div>
                  </HeroItem>
                  {items.map((project) => (
                    <HeroItem key={project.slug} className="mb-6 last:mb-0">
                      <ProjectCard project={project} />
                    </HeroItem>
                  ))}
                  {soon.map((project) => (
                    <HeroItem key={project.name} className="mb-6 last:mb-0">
                      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl border border-dashed border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] p-6 md:p-7">
                        <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                          {project.name}
                        </h3>
                        <p className="text-sm font-medium text-[var(--color-text-secondary)]">Case study coming soon</p>
                      </div>
                    </HeroItem>
                  ))}
                </section>
              );
            })}
          </HeroReveal>
        </div>
      </main>
      <Footer />
    </>
  );
}
