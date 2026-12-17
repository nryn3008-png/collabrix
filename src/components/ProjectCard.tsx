import Image from 'next/image';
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
      className="flex flex-col h-full border border-[var(--color-border)] rounded-2xl overflow-hidden bg-[var(--color-bg-elevated)] hover:border-[var(--color-accent)] transition-colors duration-200 group"
    >
      {/* Real screen, running off the bottom edge */}
      <div
        className={`relative overflow-hidden bg-gradient-to-br ${project.gradient} ${
          compact ? 'aspect-[5/3] pt-[9%] px-[6%]' : 'aspect-[5/3] sm:aspect-[2/1] pt-[7%] sm:pt-[5%] px-[6%]'
        }`}
      >
        <div className="relative aspect-[1440/900] rounded-t-xl overflow-hidden shadow-[0_20px_50px_-12px_rgba(15,28,46,0.35)] transition-transform duration-500 ease-out group-hover:-translate-y-2 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0">
          <Image
            src={project.image.src}
            alt={project.image.alt}
            fill
            sizes={compact ? '(min-width: 1024px) 450px, 85vw' : '(min-width: 1120px) 900px, 85vw'}
            className="object-cover object-top"
          />
        </div>
      </div>

      <div className="flex flex-col flex-1 p-6 md:p-8">
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 mb-3">
          <h3 className="text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
            {project.name}
          </h3>
          <span className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700">
            <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
            {project.status}
          </span>
        </div>

        <p className={`text-[var(--color-text-secondary)] leading-relaxed mb-6 ${compact ? '' : 'max-w-3xl'}`}>
          {compact ? project.summary : project.description}
        </p>

        {!compact && (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6 py-5 border-y border-[var(--color-border)]">
              {project.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-semibold text-[var(--color-accent)] tracking-tight">
                    {stat.value}
                  </p>
                  <p className="text-xs text-[var(--color-text-tertiary)] mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 mb-6">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 text-xs font-medium text-[var(--color-text-tertiary)] bg-[var(--color-bg)] border border-[var(--color-border)] rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
          </>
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
