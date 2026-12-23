'use client';

import { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import { useReducedMotion } from '@/lib/useReducedMotion';

// How close to the end of the page "the last part" starts
const NEAR_END = 480;

type Place = 'top' | 'middle' | 'end' | 'short';

function readPlace(): Place {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollable < 200) return 'short'; // nothing worth scrolling to
  if (window.scrollY < 24) return 'top';
  if (scrollable - window.scrollY < NEAR_END) return 'end';
  return 'middle';
}

/**
 * On every page: a "Scroll" hint on the first screen that leaves as soon as
 * the person scrolls, and a "Back to top" button once they reach the end.
 */
export default function ScrollCue() {
  const pathname = usePathname();
  const reduced = useReducedMotion();
  // null until measured, so nothing flashes before the page is read
  const [place, setPlace] = useState<Place | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setPlace(readPlace()));
    };
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    // The page grows as pictures load
    const observer = new ResizeObserver(update);
    observer.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      observer.disconnect();
    };
  }, [pathname]);

  const behavior: ScrollBehavior = reduced ? 'auto' : 'smooth';
  const fade = { duration: reduced ? 0 : 0.2, ease: [0.22, 1, 0.36, 1] as const };
  const pill =
    'inline-flex items-center gap-2 rounded-full bg-[var(--color-text-primary)] text-[var(--color-bg)] text-sm font-medium shadow-[0_10px_30px_-12px_rgba(15,28,46,0.6)] hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-text-primary)] transition-opacity duration-200';

  return (
    <AnimatePresence>
      {place === 'top' && (
        <motion.div
          key="down"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={fade}
        >
          <button
            type="button"
            className={`${pill} px-4 py-2.5`}
            onClick={() => window.scrollBy({ top: window.innerHeight * 0.8, behavior })}
          >
            Scroll
            <svg
              className={`w-4 h-4 ${reduced ? '' : 'animate-bounce'}`}
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 5v14m0 0l-6-6m6 6l6-6" />
            </svg>
          </button>
        </motion.div>
      )}
      {place === 'end' && (
        <motion.div
          key="up"
          className="fixed bottom-6 right-6 z-40"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={fade}
        >
          <button type="button" className={`${pill} px-4 py-2.5`} onClick={() => window.scrollTo({ top: 0, behavior })}>
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 19V5m0 0l-6 6m6-6l6 6" />
            </svg>
            Back to top
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
