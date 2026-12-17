'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/lib/useReducedMotion';

export type ShowcaseMode = 'design' | 'build';

const MODES: { id: ShowcaseMode; label: string }[] = [
  { id: 'design', label: 'Design' },
  { id: 'build', label: 'Build' },
];

const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

// Wider than the frame on small screens, so the screen is cropped rather than shrunk
const CANVAS = 'absolute top-0 left-0 w-[170%] sm:w-full aspect-[1440/900]';

/**
 * One real screen, two states. The wireframe is drawn on the screenshot's own
 * 1440x900 grid, so every element lines up as the finished layer wipes across.
 */
export default function HeroShowcase({
  mode,
  onModeChange,
}: {
  mode: ShowcaseMode;
  onModeChange: (mode: ShowcaseMode) => void;
}) {
  const reduceMotion = useReducedMotion();
  const isBuild = mode === 'build';
  const transition = reduceMotion ? { duration: 0 } : { duration: 1.1, ease: EASE };

  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-[var(--color-powder-strong)] bg-[var(--color-bg-elevated)] shadow-[0_24px_60px_-24px_rgba(15,28,46,0.28)]">
        <div className="flex items-center justify-between gap-4 px-3 py-2.5 border-b border-[var(--color-border)]">
          <div
            role="group"
            aria-label="Show the screen as"
            className="flex gap-1 p-1 rounded-lg bg-[var(--color-border-subtle)]"
          >
            {MODES.map(({ id, label }) => (
              <button
                key={id}
                type="button"
                aria-pressed={mode === id}
                onClick={() => onModeChange(id)}
                className={`px-3.5 py-1.5 text-sm font-medium rounded-md cursor-pointer transition-colors duration-200 ${
                  mode === id
                    ? 'bg-[var(--color-mustard)] text-[var(--color-text-primary)]'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
          <span className="pr-1 text-xs font-mono text-[var(--color-text-tertiary)]" aria-hidden="true">
            {isBuild ? 'Live product' : '1440 × 900'}
          </span>
        </div>

        <div className="relative overflow-hidden aspect-[1/1] sm:aspect-[1440/900]">
          <div className={CANVAS}>
            <Wireframe />
          </div>

          <motion.div
            className="absolute inset-0"
            initial={false}
            animate={{ clipPath: isBuild ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)' }}
            transition={transition}
          >
            <div className={CANVAS}>
              <Image
                src="/case-studies/bridge-jobs/hero-job-board.jpg"
                alt="Bridge Jobs job board: a blue header reading Find Your Next Role, with search, filters and job listings below"
                fill
                priority
                sizes="(min-width: 1024px) 680px, (min-width: 640px) 100vw, 170vw"
                className="object-cover"
              />
            </div>
          </motion.div>

          {/* Edge of the wipe */}
          <motion.div
            aria-hidden="true"
            className="absolute inset-y-0 w-1 bg-[var(--color-mustard)]"
            initial={false}
            animate={{ left: isBuild ? '100%' : '-1%' }}
            transition={transition}
          />

          {/* Designer's cursor */}
          <motion.div
            aria-hidden="true"
            className="absolute pointer-events-none"
            initial={false}
            animate={
              isBuild
                ? { left: '92%', top: '56%', opacity: 0 }
                : { left: '44%', top: '34%', opacity: 1 }
            }
            transition={transition}
          >
            <svg width="20" height="20" viewBox="0 0 20 20" className="drop-shadow-sm">
              <path
                d="M2 2l6 16 2.6-6.4L17 9 2 2z"
                fill="var(--color-text-primary)"
                stroke="#fff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <span className="absolute left-4 top-4 px-2 py-0.5 text-xs font-medium text-[var(--color-text-primary)] bg-[var(--color-mustard)] rounded-md rounded-tl-none">
              Aman
            </span>
          </motion.div>
        </div>
      </div>

      <figcaption className="mt-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1 text-sm text-[var(--color-text-secondary)]">
        <span>Bridge Jobs, designed and built by me</span>
        <Link
          href="/work/bridge-jobs"
          className="font-medium text-[var(--color-accent)] underline decoration-2 decoration-[var(--color-mustard)] underline-offset-4 hover:decoration-[var(--color-accent)]"
        >
          Read the case study
        </Link>
      </figcaption>
    </figure>
  );
}

const LINE = '#9db1c6';
const FILL = '#e3ecf5';
const BRAND = 'var(--color-mustard)';

// x position and width of each filter pill in the real screen
const FILTERS = [
  [104, 130],
  [242, 115],
  [365, 90],
  [463, 138],
  [609, 113],
  [730, 138],
  [876, 97],
  [981, 143],
];

export function Wireframe() {
  return (
    <svg
      viewBox="0 0 1440 900"
      className="w-full h-full"
      aria-hidden="true"
      fontFamily="var(--font-geist-sans), sans-serif"
    >
      <rect width="1440" height="900" fill="#fff" />

      {/* 12-column grid, 104px margins */}
      {Array.from({ length: 12 }, (_, i) => (
        <rect key={i} x={104 + i * 104.67} y="0" width="80.67" height="900" fill={BRAND} opacity="0.14" />
      ))}

      <g fill="none" stroke={LINE} strokeWidth="2">
        {/* Nav */}
        <path d="M0 55h1440" />
        <rect x="32" y="16" width="115" height="24" rx="4" />
        <rect x="1339" y="10" width="69" height="36" rx="18" />
        {/* Hero band */}
        <path d="M0 466h1440" />
        {/* Tabs */}
        <path d="M0 519h1440" />
        {/* Search and filters */}
        <rect x="104" y="552" width="1232" height="44" rx="22" />
        {FILTERS.map(([x, w]) => (
          <rect key={x} x={x} y="612" width={w} height="36" rx="18" />
        ))}
        {/* Job cards */}
        {[709, 835].map((y) => (
          <g key={y}>
            <rect x="104" y={y} width="1232" height="117" rx="12" />
            <rect x="125" y={y + 16} width="40" height="40" rx="8" />
            <path d={`M125 ${y + 16}l40 40m0-40l-40 40`} />
          </g>
        ))}
        {/* Stat cards */}
        {[120, 218, 316].map((y) => (
          <rect key={y} x="1056" y={y} width="280" height="86" rx="12" fill="#fff" />
        ))}
      </g>

      {/* Text placeholders */}
      <g fill={FILL}>
        <rect x="104" y="186" width="140" height="13" rx="4" />
        <rect x="104" y="292" width="484" height="15" rx="4" />
        <rect x="104" y="318" width="73" height="15" rx="4" />
        <rect x="120" y="486" width="76" height="14" rx="4" />
        <rect x="233" y="486" width="107" height="14" rx="4" />
        <rect x="153" y="567" width="218" height="14" rx="4" />
        <rect x="104" y="675" width="128" height="13" rx="4" />
        {[709, 835].map((y) => (
          <g key={y}>
            <rect x="181" y={y + 20} width="178" height="17" rx="4" />
            <rect x="181" y={y + 49} width="205" height="13" rx="4" />
            <rect x="1173" y={y + 20} width="142" height="14" rx="4" />
          </g>
        ))}
        {[120, 218, 316].map((y) => (
          <g key={y}>
            <rect x="1076" y={y + 32} width="22" height="22" rx="4" />
            <rect x="1114" y={y + 18} width="86" height="30" rx="4" />
            <rect x="1114" y={y + 56} width="74" height="11" rx="4" />
          </g>
        ))}
      </g>
      <path d="M104 518h109" stroke="var(--color-text-primary)" strokeWidth="4" />

      {/* Selected heading */}
      <text x="104" y="262" fontSize="49" fontWeight="500" textLength="440" fill="var(--color-text-primary)">
        Find Your Next Role
      </text>
      <rect x="92" y="212" width="464" height="68" fill="none" stroke={BRAND} strokeWidth="3" />
      {[
        [92, 212],
        [556, 212],
        [92, 280],
        [556, 280],
      ].map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x - 7} y={y - 7} width="14" height="14" fill="#fff" stroke={BRAND} strokeWidth="3" />
      ))}

      {/* Spacing marks, measured from the real screen */}
      <g stroke={BRAND} strokeWidth="3">
        <path d="M0 400h104M1.5 388v24M102.5 388v24" />
        <path d="M1336 260h104M1337.5 248v24M1438.5 248v24" />
      </g>
      <g fontFamily="var(--font-geist-mono), monospace" fontSize="24" fontWeight="500" textAnchor="middle">
        {[
          [52, 364],
          [1388, 224],
        ].map(([x, y]) => (
          <g key={x}>
            <rect x={x - 31} y={y - 24} width="62" height="34" rx="6" fill={BRAND} />
            <text x={x} y={y + 1} fill="var(--color-text-primary)">
              104
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}
