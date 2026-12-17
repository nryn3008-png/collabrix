'use client';

import Image from 'next/image';
import type { ReactNode } from 'react';
import { SectionReveal, StaggerContainer, StaggerItem } from '@/lib/motion';

/**
 * Each tile shows a piece of real work rather than an icon: a Bridge Jobs flow,
 * the Bridge design system, this site's own tokens, and three live pages.
 */

function Tile({
  title,
  description,
  className = '',
  visualClassName = '',
  children,
}: {
  title: string;
  description: string;
  className?: string;
  visualClassName?: string;
  children: ReactNode;
}) {
  return (
    <StaggerItem className={className}>
      <article className="flex flex-col h-full rounded-2xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
        <div className={`relative h-64 overflow-hidden ${visualClassName}`}>{children}</div>
        <div className="p-6 md:p-7">
          <h3 className="text-xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-2">
            {title}
          </h3>
          <p className="text-[var(--color-text-secondary)] leading-relaxed">{description}</p>
        </div>
      </article>
    </StaggerItem>
  );
}

function FlowNode({ children, highlight = false }: { children: ReactNode; highlight?: boolean }) {
  return (
    <span
      className={`px-3 py-2.5 rounded-lg border text-center text-xs sm:text-sm font-medium leading-tight text-[var(--color-text-primary)] ${
        highlight
          ? 'bg-[var(--color-mustard)] border-[var(--color-mustard)]'
          : 'bg-white border-[var(--color-powder-strong)]'
      }`}
    >
      {children}
    </span>
  );
}

function FlowArrow() {
  return (
    <svg className="w-4 sm:w-7 h-3 shrink-0 text-[var(--color-text-tertiary)]" viewBox="0 0 28 12" fill="none" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
      <path d="M0 6h26M21 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

function FlowVisual() {
  return (
    <div className="h-full flex items-center justify-center px-4 sm:px-6">
      <div className="flex items-center gap-1.5 sm:gap-2">
        <FlowNode>Search roles</FlowNode>
        <FlowArrow />
        <FlowNode>Open a job</FlowNode>
        <FlowArrow />
        <div className="flex flex-col gap-8">
          <div className="flex flex-col items-stretch gap-1.5">
            <span className="text-xs text-[var(--color-text-secondary)] text-center">Shared contact</span>
            <FlowNode highlight>Ask for an intro</FlowNode>
          </div>
          <div className="flex flex-col items-stretch gap-1.5">
            <FlowNode>Apply directly</FlowNode>
            <span className="text-xs text-[var(--color-text-secondary)] text-center">No contact</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Bridge's real palette, so these stay hardcoded
const SWATCHES = ['#0038FF', '#0D1531', '#568FFF', '#0EA02E', '#E19500', '#E13535', '#D9DBE1', '#F9F9FA'];

function SystemVisual() {
  return (
    <div className="h-full flex flex-col justify-center gap-5 px-7" aria-hidden="true">
      <div className="flex items-end justify-between">
        <span className="text-7xl font-semibold tracking-tight leading-none text-[#0D1531]">Aa</span>
        <div className="flex flex-col items-end gap-2">
          <span className="px-4 py-2 rounded-full bg-[#0038FF] text-white text-sm font-medium">Log in</span>
          <span className="px-4 py-2 rounded-full border border-[#D9DBE1] bg-white text-[#0D1531] text-sm font-medium">
            Work type
          </span>
        </div>
      </div>
      <div className="grid grid-cols-8 gap-1.5">
        {SWATCHES.map((color) => (
          <span
            key={color}
            className="aspect-square rounded-md border border-black/10"
            style={{ backgroundColor: color }}
          />
        ))}
      </div>
    </div>
  );
}

function CodeVisual() {
  return (
    <div className="h-full flex flex-col justify-center gap-6 px-7" aria-hidden="true">
      <pre className="font-mono text-[13px] leading-6 text-[#c9d6e4]">
        <span className="text-[#8fa3ba]">{'/* This site */'}</span>
        {'\n'}--color-mustard: <span className="text-[var(--color-mustard)]">#e9b134</span>;
        {'\n'}--color-ink: <span className="text-white">#0f1c2e</span>;
        {'\n'}--radius: <span className="text-white">8px</span>;
      </pre>
      <div className="flex items-center gap-3">
        <span className="px-5 py-3 rounded-lg bg-[var(--color-mustard)] text-[var(--color-text-primary)] text-sm font-medium">
          View my work
        </span>
        <span className="font-mono text-xs text-[#c9d6e4]">rendered</span>
      </div>
    </div>
  );
}

const LIVE_PAGES = [
  { file: 'career-page-orangedao', alt: 'Orange DAO careers page', position: 'left-[6%] top-[26%]' },
  { file: 'career-page-techstars', alt: 'Techstars careers page', position: 'left-[25%] top-[17%]' },
  { file: 'hero-job-board', alt: 'Bridge job board', position: 'left-[44%] top-[8%]' },
];

function LiveVisual() {
  return (
    <>
      {LIVE_PAGES.map(({ file, alt, position }) => (
        <div
          key={file}
          className={`absolute ${position} w-[62%] min-w-72 aspect-[1440/900] rounded-lg overflow-hidden border border-white shadow-[0_12px_32px_-8px_rgba(15,28,46,0.4)]`}
        >
          <Image
            src={`/case-studies/bridge-jobs/${file}.jpg`}
            alt={alt}
            fill
            sizes="(min-width: 768px) 420px, 62vw"
            className="object-cover object-top"
          />
        </div>
      ))}
    </>
  );
}

export default function WhatIDo() {
  return (
    <SectionReveal id="expertise" className="py-20 md:py-28 bg-[var(--color-bg-elevated)]">
      <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
        <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight mb-4">
          What I bring to the table
        </h2>
        <p className="text-lg text-[var(--color-text-secondary)] max-w-2xl mb-12">
          Design and code from the same person, so nothing gets lost in a handoff.
        </p>

        <StaggerContainer className="grid md:grid-cols-5 gap-6">
          <Tile
            className="md:col-span-3"
            visualClassName="bg-[var(--color-powder)]"
            title="Product and UX design"
            description="I work out the flow before the screens: what people are trying to do, where they get stuck, and what they need to see next."
          >
            <FlowVisual />
          </Tile>
          <Tile
            className="md:col-span-2"
            visualClassName="bg-[var(--color-mustard-soft)]"
            title="Design systems"
            description="Colors, type and components as Figma variables and code tokens, so a growing product stays consistent."
          >
            <SystemVisual />
          </Tile>
          <Tile
            className="md:col-span-2"
            visualClassName="bg-[var(--color-text-primary)]"
            title="AI-assisted development"
            description="I use tools like Claude Code to turn designs into working front-end code, and check the result against the design."
          >
            <CodeVisual />
          </Tile>
          <Tile
            className="md:col-span-3"
            visualClassName="bg-[var(--color-powder-strong)]"
            title="Prototype to production"
            description="I don't stop at mockups. One Bridge Jobs system runs a separate branded careers page for each VC network, all live."
          >
            <LiveVisual />
          </Tile>
        </StaggerContainer>
      </div>
    </SectionReveal>
  );
}
