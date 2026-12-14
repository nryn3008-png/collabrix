import Link from 'next/link';
import type { Project } from '@/lib/projects';

export default function ProjectCard({
  project,
  compact = false,
}: {
  project: Project;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="block h-full border border-[var(--color-border)] rounded-2xl overflow-hidden hover:border-[var(--color-text-tertiary)] transition-all duration-200 group"
    >
      {/* Thumbnail area */}
      <div className={`w-full ${compact ? 'h-36 md:h-44' : 'h-48 md:h-64'} bg-[var(--color-bg-elevated)] border-b border-[var(--color-border)] flex items-center justify-center relative overflow-hidden`}>
        <div className={`absolute inset-0 bg-gradient-to-br ${project.gradient}`} />
        <div className="text-center z-10">
          <p className="text-2xl md:text-3xl font-semibold text-[var(--color-text-primary)] tracking-tight">
            {project.title.split('—')[0].trim()}
          </p>
          <p className="text-sm text-[var(--color-text-tertiary)] mt-1">
            {project.url}
          </p>
        </div>
      </div>

      <div className="p-6 md:p-8">
        {/* Header */}
        <div className={`flex flex-col gap-2 mb-3 ${compact ? '' : 'sm:flex-row sm:items-center sm:justify-between'}`}>
          <p className="text-xs font-medium text-[var(--color-text-tertiary)] uppercase tracking-wide">
            {project.category}
          </p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600">
              <span className="w-1.5 h-1.5 rounded-full bg-green-500" />
              {project.status}
            </span>
            <span className="text-xs text-[var(--color-text-tertiary)]">
              {project.timeline}
            </span>
          </div>
        </div>

        <h3 className="text-xl md:text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-3 group-hover:text-[var(--color-text-secondary)] transition-colors">
          {project.title}
        </h3>

        <p className="text-sm text-[var(--color-text-secondary)] leading-relaxed mb-6">
          {project.description}
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 py-5 border-y border-[var(--color-border)]">
          {project.stats.map((stat) => (
            <div key={stat.label}>
              <p className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                {stat.value}
              </p>
              <p className="text-xs text-[var(--color-text-tertiary)] mt-0.5">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Tags + CTA */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className={compact ? 'hidden' : 'flex flex-wrap gap-2'}>
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-medium text-[var(--color-text-tertiary)] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-md"
              >
                {tag}
              </span>
            ))}
          </div>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-text-tertiary)] group-hover:text-[var(--color-text-primary)] transition-colors shrink-0">
            Read case study
            <svg
              className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
