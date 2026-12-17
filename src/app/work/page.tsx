'use client';

import { useReducedMotion } from '@/lib/useReducedMotion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { HeroReveal, HeroItem } from '@/lib/motion';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/lib/projects';

export default function Work() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <>
      <Header />
      <main className="pt-24 md:pt-28 pb-20 md:pb-32">
        <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
          {/* Back Link */}
          <a
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-tertiary)] hover:text-[var(--color-text-primary)] transition-colors group mb-6"
          >
            <svg
              className="w-4 h-4 transition-transform group-hover:-translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
            </svg>
            Back to home
          </a>

          {/* Page Title + Cards */}
          {shouldReduceMotion ? (
            <>
              <div className="mb-8 md:mb-10">
                <p className="text-sm font-medium text-[var(--color-text-tertiary)] mb-4 tracking-wide uppercase">
                  Portfolio
                </p>
                <h1 className="text-3xl md:text-5xl font-semibold text-[var(--color-text-primary)] tracking-tight leading-tight">
                  Selected Work
                </h1>
                <p className="mt-4 text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-[var(--max-width-text)]">
                  Case studies from projects where I designed and built products end-to-end—from research to production code.
                </p>
              </div>
              <div className="grid gap-10 md:gap-12">
                {projects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </>
          ) : (
            <HeroReveal>
              <HeroItem>
                <div className="mb-8 md:mb-10">
                  <p className="text-sm font-medium text-[var(--color-text-tertiary)] mb-4 tracking-wide uppercase">
                    Portfolio
                  </p>
                  <h1 className="text-3xl md:text-5xl font-semibold text-[var(--color-text-primary)] tracking-tight leading-tight">
                    Selected Work
                  </h1>
                  <p className="mt-4 text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-[var(--max-width-text)]">
                    Case studies from projects where I designed and built products end-to-end—from research to production code.
                  </p>
                </div>
              </HeroItem>
              {projects.map((project) => (
                <HeroItem key={project.slug} className="mb-10 md:mb-12 last:mb-0">
                  <ProjectCard project={project} />
                </HeroItem>
              ))}
            </HeroReveal>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
}
