# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Development Commands

```bash
npm run dev      # Start Next.js dev server (port 3000)
npm run build    # Production build
npm run start    # Start production server
npm run lint     # ESLint check
```

No test framework is configured.

## Architecture

Portfolio site for a product designer & developer. Built with **Next.js 16**, **React 19**, **Tailwind CSS 4**, and **Framer Motion**.

### Key Structure

- `src/app/page.tsx` — Assembles all sections in order: Header → Hero → SelectedWork → WhatIDo → HowIWork → About → WhoIHelp → CTA → FAQ → Footer
- `src/app/layout.tsx` — Root layout with Geist font loading and SEO metadata
- `src/app/globals.css` — Design tokens as CSS variables (colors, typography scale, spacing, radii, transitions, max-widths)
- `src/lib/motion.tsx` — Reusable Framer Motion animation components (`SectionReveal`, `StaggerContainer`, `StaggerItem`, `HeroReveal`, `FadeIn`)
- `src/components/icons/` — Custom SVG icon library with `IconContainer` wrapper component

### Multi-Page Structure

- `src/app/work/page.tsx` — Portfolio grid with project cards using `HeroReveal` (load-based animations)
- `src/app/work/bridge-os/page.tsx` — Case study page for Bridge OS, the lead project. Screenshots use the product’s sample data, never a real account. Its facts and sources are in `prompts/bridge-os.md`
- `src/app/work/bridge-jobs/page.tsx` — Case study page for Bridge Jobs, rewritten to the template. Its facts and sources are in `prompts/bridge-jobs.md`
- `src/app/work/bridge-perks-portal/page.tsx` — Case study page for Bridge Perks Portal, rewritten to the template. Its facts and sources are in `prompts/bridge-perks.md`
- `src/app/work/bridge-design-system/page.tsx` — Case study page for the Bridge design system. Follows `prompts/case-study-template.md`, uses full-bleed bands and real handbook screenshots; the model for future case studies. Its facts and sources are in `prompts/bridge-design-system.md`
- `src/app/work/quantive-watch-okr/page.tsx` — Case study page for Quantive’s watch-an-OKR feature. Screens come from Aman’s Figma file with sample data; it has no outcome numbers on purpose. Its facts and sources are in `prompts/quantive-watch-okr.md`
- `src/app/knowmore/page.tsx` — Resume/experience page
- `prompts/` — Raw project details used to generate case study content
- `skills/portfolio-case-study/SKILL.md` — Skill defining case study structure and voice

### Path Alias

`@/*` maps to `./src/*` (configured in tsconfig.json).

## Design System (CSS Variables)

All design tokens live in `globals.css` as CSS custom properties under `:root`. Key tokens:
- Colors: `--bg`, `--bg-elevated`, `--text-primary`, `--text-secondary`, `--text-tertiary`, `--border`, `--accent`, `--powder`, `--mustard`
- Typography: `--text-xs` through `--text-6xl`, line-heights `--leading-tight/snug/normal/relaxed`
- Spacing: `--space-1` through `--space-8`
- Layout: `--max-w-content: 1120px`, `--max-w-text: 640px`
- Transitions: `--transition-fast: 150ms`, `--transition-base: 200ms`, `--transition-slow: 300ms`

## Animation Conventions

All animations use Framer Motion with these patterns:

- **Custom easing**: `[0.22, 1, 0.36, 1]` throughout
- **Reduced motion**: Always check `useReducedMotion()` from `@/lib/useReducedMotion` (not Framer Motion's, which leaves static fallbacks invisible after hydration) and provide a static fallback — never skip this
- **Viewport triggers**: `SectionReveal` fires at 5% visibility with `once=true`; use low thresholds for tall sections on mobile
- **Stagger timing**: 80ms delay between children, 6-16px vertical translate distances
- **Wrapper components**: Use `SectionReveal` for section-level reveals, `StaggerContainer`/`StaggerItem` for lists, `HeroReveal`/`HeroItem` for page-load sequences

## Component Patterns

- All interactive components use `'use client'` directive
- Consistent section padding: `px-6 lg:px-8` with `max-w-content mx-auto`
- Responsive breakpoint: primarily `md:` for mobile-to-desktop transitions
- Fixed header height: 64px, 80px from `md`
- Smooth scroll offset of 80px accounts for the fixed header
- Icons are filled SVG glyphs (not outlined), using white and mustard (`#fff`, `#e9b134`) on a navy tile
- No colored top-line accents on cards — keep card borders uniform

## Icon System

`src/components/icons/Icons.tsx` contains all custom SVG icons. Each accepts `size` and `className` props. `IconContainer` wraps icons with a navy background and optional sizes (`sm`/`md`/`lg`). New icons should follow the same filled-glyph style.

Case study pages define local SVG icon components (stroke-style, `currentColor`) that only accept `className` — **never pass `style` prop to icons**. To color an icon dynamically, set `color` on a parent wrapper so `currentColor` cascades to the SVG stroke. Never use emoji-style icons.

## Notable Patterns

- **WhatIDo tiles**: each tile shows real work (a Bridge Jobs flow, the Bridge palette, this site's tokens, live pages) instead of an icon
- **HowIWork process**: one product carried through five steps. Desktop has a sticky picture that follows the step in the middle of the screen; below `lg` each step shows its own picture
- **Scroll cue**: `ScrollCue` in the root layout shows a "Scroll" pill on the first screen of every page (gone once the person scrolls) and a "Back to top" pill near the end. Don't add per-page versions
- **FAQ accordion**: Single-item-open pattern with `AnimatePresence` for expand/collapse
- **Card hover effect**: `.card-hover-effect` class in globals.css applies gradient overlay + grain texture on hover
- **Hero showcase**: `Hero` holds a `design`/`build` mode (headline words on hover/tap, buttons in the frame, one autoplay when the frame is first seen). `HeroShowcase` wipes from an SVG wireframe to the real screenshot; the wireframe is drawn on the screenshot's 1440x900 grid, so replacing the image means redrawing it
- **Color theme**: mustard is the only accent, on very light powder blue with navy ink. `--color-powder*` and `--color-mustard*` are fills, never text; put `--color-text-primary` on mustard. `--color-accent` is navy ink for links and icons. Don't add a second accent hue. In case studies, Bridge's `#0038FF` stays only in product mockups and the palette swatches

## Case Study Conventions

Case studies follow the `portfolio-case-study` skill structure: Hero (outcome-led headline + subtitle + metrics) → Context → Problem (3 angles) → Discovery & Research → Design Process (decisions & tradeoffs) → What I Shipped → Outcome & Impact → Reflection.

- **Voice**: First-person ownership ("I designed…"), no seniority claims — let craft speak
- **Animation**: Use `HeroReveal`/`HeroItem` for above-fold content (load-based), `SectionReveal` for scroll sections
- **Icons**: Stroke-style SVGs defined locally per page, no emojis
- **Visuals**: Diagrams, mockups, and architecture callouts inline — not screenshots
- **Build**: `tsconfig.json` excludes `skills/` folder to avoid build errors from skill workspace files
