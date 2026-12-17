'use client';

import { useEffect, useRef, useState } from 'react';
import { useInView } from 'framer-motion';
import { HeroReveal, HeroItem } from '@/lib/motion';
import HeroShowcase, { type ShowcaseMode } from '@/components/HeroShowcase';

// How long the wireframe shows before it turns into the finished screen
const AUTOPLAY_DELAY = 2400;

const HANDLES = ['-top-1 -left-1', '-top-1 -right-1', '-bottom-1 -left-1', '-bottom-1 -right-1'];

export default function Hero() {
  const [mode, setMode] = useState<ShowcaseMode>('design');
  const autoplay = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const touched = useRef(false);
  const showcase = useRef<HTMLDivElement>(null);
  // On phones the screen sits below the fold, so wait until it can be seen
  const showcaseSeen = useInView(showcase, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!showcaseSeen || touched.current) return;
    // Nothing changes by itself for reduced-motion visitors; the controls still work
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    autoplay.current = setTimeout(() => setMode('build'), AUTOPLAY_DELAY);
    return () => clearTimeout(autoplay.current);
  }, [showcaseSeen]);

  const choose = (next: ShowcaseMode) => {
    touched.current = true;
    clearTimeout(autoplay.current);
    setMode(next);
  };

  return (
    <section className="bg-[var(--color-powder)] lg:min-h-screen flex items-center pt-24 pb-16 lg:pt-28">
      <div className="w-full max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
        <HeroReveal className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] gap-14 lg:gap-12 items-center">
          <div>
            <HeroItem>
              <p className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 text-xs md:text-sm font-medium text-[var(--color-text-secondary)] bg-[var(--color-bg-elevated)] border border-[var(--color-border)] rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-green-500" aria-hidden="true" />
                Open to full-time roles and freelance projects
              </p>
            </HeroItem>

            {/* Hovering or tapping the two words is a shortcut for the Design / Build buttons */}
            <HeroItem>
              <h1 className="text-5xl sm:text-6xl lg:text-[3.5rem] xl:text-[4.25rem] font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.035em] mb-7">
                I{' '}
                <span
                  className="relative inline-block px-[0.08em] cursor-pointer text-[var(--color-accent)]"
                  onMouseEnter={() => choose('design')}
                  onClick={() => choose('design')}
                >
                  design
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 top-[0.06em] -bottom-[0.04em] border-2 border-[var(--color-accent)] transition-opacity duration-300 ${
                      mode === 'design' ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {HANDLES.map((position) => (
                      <span
                        key={position}
                        className={`absolute ${position} w-2 h-2 bg-white border-2 border-[var(--color-accent)]`}
                      />
                    ))}
                  </span>
                </span>{' '}
                products and{' '}
                <span
                  className={`inline-block px-[0.1em] -mx-[0.1em] rounded-lg cursor-pointer font-mono font-medium tracking-[-0.03em] transition-colors duration-300 ${
                    mode === 'build'
                      ? 'bg-[var(--color-text-primary)] text-[var(--color-bg)]'
                      : 'text-[var(--color-text-primary)]'
                  }`}
                  onMouseEnter={() => choose('build')}
                  onClick={() => choose('build')}
                >
                  build
                </span>{' '}
                them too.
              </h1>
            </HeroItem>

            <HeroItem>
              <p className="text-lg text-[var(--color-text-secondary)] leading-relaxed mb-9 max-w-xl">
                Product designer with 5+ years of experience helping founders and teams
                turn ideas into real, working software, from early concepts to shipped
                products.
              </p>
            </HeroItem>

            <HeroItem>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="/work"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium whitespace-nowrap text-white bg-[var(--color-accent)] rounded-lg hover:bg-[var(--color-accent-hover)] transition-colors duration-200"
                >
                  View my work
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium whitespace-nowrap text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-colors duration-200"
                >
                  Let&apos;s build together
                </a>
              </div>
            </HeroItem>
          </div>

          <HeroItem className="min-w-0">
            <div ref={showcase}>
              <HeroShowcase mode={mode} onModeChange={choose} />
            </div>
          </HeroItem>
        </HeroReveal>
      </div>
    </section>
  );
}
