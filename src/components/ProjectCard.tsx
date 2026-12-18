import Image from 'next/image';
import Link from 'next/link';
import type { Project } from '@/lib/projects';

// `compact` is the tall card for the home page grid.
// The default is the wide card for /work: screen on the left, text on the right.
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
      className={`flex flex-col h-full border border-[var(--color-border)] rounded-2xl overflow-hidden bg-[var(--color-bg-elevated)] hover:border-[var(--color-accent)] transition-colors duration-200 group ${
        compact ? '' : 'md:flex-row'
      }`}
    >
      {/* Real screen, running off the bottom edge */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} aspect-[5/3] pt-[9%] px-[6%] ${
          compact ? '' : 'md:aspect-auto md:w-[40%] md:shrink-0 md:pt-7 md:px-7'
        }`}
      >
        <div className="relative aspect-[1440/900] rounded-t-xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(15,28,46,0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes="(min-width: 1024px) 450px, 85vw"
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className={`flex flex-col flex-1 p-6 ${compact ? 'md:p-8' : 'md:p-7'}`}>
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-3">
          <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
            {project.name}
          </h3>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <p className={`text-[var(--color-text-secondary)] leading-relaxed ${compact ? 'mb-6' : 'mb-5 max-w-xl'}`}>
          {project.summary}
        </p>

        {!compact && (
          <dl className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-3 mb-5 pt-4 border-t border-[var(--color-border)]">
            {project.stats.map((stat) => (
              <div key={stat.label}>
                <dd className="text-xl font-semibold text-[var(--color-text-primary)] tracking-tight">{stat.value}</dd>
                <dt className="text-xs text-[var(--color-text-secondary)] mt-0.5">{stat.label}</dt>
              </div>
            ))}
          </dl>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 gap-y-2 text-sm">
          <span className="font-medium text-[var(--color-accent)] underline decoration-2 decoration-[var(--color-mustard)] underline-offset-4 group-hover:decoration-[var(--color-accent)] transition-colors">
            Read the case study
          </span>
          <span className="text-[var(--color-text-tertiary)]">{project.timeline}</span>
        </div>
      </div>
    </Link>
  );
}
