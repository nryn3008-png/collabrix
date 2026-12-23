'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

// `route` links are real pages; the rest are sections of the home page
const navLinks = [
  { href: '/work', label: 'Work', route: true },
  { href: '#expertise', label: 'What I Do', route: false },
  { href: '#process', label: 'Process', route: false },
  { href: '#about', label: 'About', route: false },
  { href: '/knowmore', label: 'Resume', route: true },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const isHome = pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled || isMobileMenuOpen
          ? 'bg-[var(--color-bg)]/95 backdrop-blur-sm border-b border-[var(--color-border)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
        <nav className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <a
            href={isHome ? '#' : '/'}
            className="text-lg font-semibold tracking-tight text-[var(--color-text-primary)]"
          >
            Aman Soni
          </a>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-5 lg:gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.route || isHome ? link.href : `/${link.href}`}
                aria-current={pathname.startsWith(link.href) ? 'page' : undefined}
                className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] aria-[current=page]:text-[var(--color-text-primary)] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <a
              href="/ihumane"
              aria-current={pathname.startsWith('/ihumane') ? 'page' : undefined}
              className="text-sm font-medium px-4 py-2 text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] aria-[current=page]:border-[var(--color-text-primary)] transition-colors duration-200"
            >
              ihumane.ai
            </a>
            <a
              href={isHome ? '#contact' : '/#contact'}
              className="text-sm font-medium px-4 py-2 bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
            >
              Get in touch
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 -mr-2"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isMobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={1.5}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[var(--color-border)]">
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.route || isHome ? link.href : `/${link.href}`}
                  className="text-base text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </a>
              ))}
              <a
                href="/ihumane"
                className="inline-flex justify-center text-base font-medium px-4 py-3 text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] transition-colors duration-200 mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                ihumane.ai
              </a>
              <a
                href={isHome ? '#contact' : '/#contact'}
                className="inline-flex justify-center text-base font-medium px-4 py-3 bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200 mt-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Get in touch
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
