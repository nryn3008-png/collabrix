'use client';

import Link from 'next/link';
import { SectionReveal, StaggerContainer, StaggerItem } from '@/lib/motion';
import ProjectCard from '@/components/ProjectCard';
import { projects } from '@/lib/projects';

export default function SelectedWork() {
  return (
    <SectionReveal id="work" className="py-20 md:py-32">
      <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12 md:mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
              Selected work
            </h2>
            <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl">
              Bridge’s core product, its design system and a job board. I designed and built all three, and all three are live.
            </p>
          </div>
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors shrink-0 group"
          >
            View all work
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </Link>
        </div>

        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {projects.slice(0, 3).map((project) => (
            <StaggerItem key={project.slug} className="h-full">
              <ProjectCard project={project} compact />
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </SectionReveal>
  );
}
