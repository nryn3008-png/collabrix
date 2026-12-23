'use client';

import Image from 'next/image';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { SectionReveal, HeroReveal, HeroItem } from '@/lib/motion';

const photos = [
  {
    file: 'lecture.jpg',
    w: 1205,
    h: 1600,
    position: 'object-[50%_27%]',
    alt: 'A session in a classroom: a persona on a large screen, with its goals, pains and motivations, and three students watching from a table',
    caption: 'In a session on personas: who the person is, their goals, their pains and what motivates them.',
  },
  {
    file: 'students-working.jpg',
    w: 1600,
    h: 1200,
    position: 'object-center',
    alt: 'A student writing the steps of a hospital visit on a glass board while three others sit on the floor with paper and cutting mats, and storyboards pinned to the wall',
    caption: 'Students mapping a hospital visit step by step, with their storyboards on the wall behind.',
  },
  {
    file: 'research-walls.jpg',
    w: 1600,
    h: 1200,
    position: 'object-center',
    alt: 'Five people standing in front of display boards covered with handwritten research notes and sticky notes, one board per topic',
    caption: 'The research on display, one board per topic: traffic and parking, admission and checkout, pharmacy and diagnostics, and the person who comes along with a patient.',
  },
];

const linkClass =
  'font-medium text-[var(--color-text-primary)] underline decoration-[var(--color-mustard)] decoration-2 underline-offset-4 hover:decoration-[var(--color-text-primary)] transition-colors';

function Dots({ items }: { items: React.ReactNode[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex gap-3 text-[var(--color-text-secondary)] leading-relaxed">
          <span className="mt-[0.6em] w-1.5 h-1.5 rounded-full bg-[var(--color-mustard)] shrink-0" aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ─── Content ─── */

const parts = [
  {
    step: 'Part 1',
    title: 'What an experience is',
    intro:
      'Before any screen, students looked at experience itself: how people take one in, and what makes it stay with them.',
    topics: [
      'How people perceive, remember and recall an experience',
      'How touch, smell, sound and sight shape an interaction',
      'How products, places and interfaces create an experience',
      'Material, finish, form, color and texture',
      'Usability and ease of use',
      'The emotional side of design, and how it changes what people perceive',
    ],
  },
  {
    step: 'Part 2',
    title: 'Digital interfaces',
    intro: 'With that base, the course moved to screens and how people think when they use them.',
    topics: [
      'The fundamentals of digital interfaces',
      'Interaction design principles',
      'Cognitive ergonomics',
      'Usability and usefulness',
      'Experiences that only digital products make possible',
    ],
  },
  {
    step: 'Part 3',
    title: 'Telling it, and what comes next',
    intro: 'The module closed with how to explain an experience to someone else, and where the field is going.',
    topics: [
      'Storytelling and storyboarding to explain an idea',
      'Why small experiences matter',
      'Emerging technology: AR and VR',
      'Agentic experience: designing for AI agents as well as people',
    ],
  },
];

const courses = [
  {
    name: 'Fundamentals of UX design',
    about: 'What an experience is, how digital interfaces work, and how to explain a design. The students’ first UX course.',
    detail: true,
  },
  {
    name: 'Contextual enquiry',
    about: 'A research method: watching and talking to people in the place where they do the thing you’re designing for.',
    detail: false,
  },
  {
    name: 'Sahrudayata and Sadharanikaran',
    about: 'Two ideas from Indian communication theory: a shared feeling between people, and how a message becomes common to the one who gives it and the one who receives it.',
    detail: false,
  },
];

/* ─── Page ─── */

export default function TeachingPage() {
  return (
    <>
      <Header />
      <main>
        {/* ━━━ Hero ━━━ */}
        <section className="bg-[var(--color-powder)] pt-28 md:pt-36 pb-16 md:pb-20">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <HeroReveal>
              <HeroItem>
                <Link
                  href="/knowmore"
                  className="inline-flex items-center gap-2 text-sm font-medium text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)] transition-colors group mb-10"
                >
                  <svg className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M7 16l-4-4m0 0l4-4m-4 4h18" />
                  </svg>
                  Back to resume
                </Link>
              </HeroItem>
              <HeroItem>
                <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-4">
                  Teaching · Visiting Faculty, UX Design · Sri Aurobindo Institute of Technology · 2026
                </p>
                <h1 className="text-4xl sm:text-5xl xl:text-6xl font-semibold text-[var(--color-text-primary)] leading-[1.08] tracking-[-0.03em] text-balance max-w-4xl">
                  Teaching students that experience design is more than a good UI
                </h1>
              </HeroItem>
              <HeroItem>
                <p className="mt-6 text-lg md:text-xl text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
                  I teach UX design to second-year students alongside my work as a product
                  designer. I’ve conducted three courses. This page
                  covers the first, Fundamentals of UX design, in detail: what I taught, in what order, and what
                  changed for them.
                </p>
              </HeroItem>
            </HeroReveal>
          </div>
        </section>

        {/* ━━━ Courses ━━━ */}
        <SectionReveal className="bg-[var(--color-bg)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">Courses</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight max-w-3xl text-balance">
              Three courses for second-year students
            </h2>
            <ol className="mt-12 grid md:grid-cols-3 gap-6">
              {courses.map((course, i) => (
                <li
                  key={course.name}
                  className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7 flex flex-col"
                >
                  <p className="text-sm font-medium text-[var(--color-text-secondary)]">Course {i + 1}</p>
                  <h3 className="mt-2 text-xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                    {course.name}
                  </h3>
                  <p className="mt-3 text-[var(--color-text-secondary)] leading-relaxed">{course.about}</p>
                  {course.detail && (
                    <p className="mt-auto pt-5">
                      <a href="#fundamentals" className={linkClass}>
                        See the course ↓
                      </a>
                    </p>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </SectionReveal>

        {/* ━━━ The course ━━━ */}
        <SectionReveal id="fundamentals" className="scroll-mt-20 bg-[var(--color-bg-elevated)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">Course 1, in detail</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight max-w-3xl text-balance">
              Fundamentals of UX design
            </h2>
            <p className="mt-5 text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
              The module introduces the fundamentals of user experience design through theory and hands-on
              exploration. It starts with experience in the physical world and only then moves to screens.
            </p>
            <ol className="mt-12 grid lg:grid-cols-3 gap-6">
              {parts.map((part) => (
                <li key={part.title} className="rounded-2xl border border-[var(--color-border)] p-7">
                  <p className="text-sm font-medium text-[var(--color-text-secondary)]">{part.step}</p>
                  <h3 className="mt-2 text-xl font-semibold text-[var(--color-text-primary)] tracking-tight">
                    {part.title}
                  </h3>
                  <p className="mt-3 mb-6 text-[var(--color-text-secondary)] leading-relaxed">{part.intro}</p>
                  <Dots items={part.topics} />
                </li>
              ))}
            </ol>

            <h3 className="mt-20 text-2xl font-semibold text-[var(--color-text-primary)] tracking-tight">
              In the classroom
            </h3>
            <p className="mt-3 text-lg text-[var(--color-text-secondary)] leading-relaxed max-w-2xl">
              Students didn’t only listen. They studied a real experience, a visit to a hospital, and put what they
              found on the wall.
            </p>
            <div className="mt-10 grid md:grid-cols-3 gap-6">
              {photos.map((photo) => (
                <figure key={photo.file}>
                  <div className="aspect-[4/3] rounded-xl overflow-hidden border border-[var(--color-border)] bg-[var(--color-bg)]">
                    <Image
                      src={`/teaching/${photo.file}`}
                      alt={photo.alt}
                      width={photo.w}
                      height={photo.h}
                      sizes="(min-width: 768px) 352px, 92vw"
                      className={`w-full h-full object-cover ${photo.position}`}
                    />
                  </div>
                  <figcaption className="mt-3 text-sm text-[var(--color-text-secondary)]">{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </SectionReveal>

        {/* ━━━ Outcome ━━━ */}
        <SectionReveal className="bg-[var(--color-bg)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8">
            <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">Outcome</p>
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight max-w-3xl text-balance">
              What changed for the students
            </h2>
            <div className="mt-12 grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-[var(--color-bg-elevated)] border border-[var(--color-border)] p-7">
                <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">Before the course</p>
                <p className="text-xl text-[var(--color-text-primary)] leading-snug">
                  They thought experience design was only about making a good UI.
                </p>
              </div>
              <div className="rounded-2xl bg-[var(--color-mustard-soft)] p-7">
                <p className="text-sm font-medium text-[var(--color-text-secondary)] mb-3">After the course</p>
                <p className="text-xl text-[var(--color-text-primary)] leading-snug">
                  They understand what an experience is, and how the industry designs one so that people don’t
                  forget the app or service they used.
                </p>
              </div>
            </div>
          </div>
        </SectionReveal>

        {/* ━━━ Next ━━━ */}
        <section className="bg-[var(--color-powder)] py-20 md:py-28">
          <div className="max-w-[var(--max-width-content)] mx-auto px-6 lg:px-8 text-center">
            <h2 className="text-3xl md:text-4xl font-semibold text-[var(--color-text-primary)] tracking-tight text-balance">
              I teach what I practise. See the work.
            </h2>
            <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/work"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium bg-[var(--color-mustard)] text-[var(--color-text-primary)] rounded-lg hover:bg-[var(--color-mustard-hover)] transition-colors duration-200"
              >
                View my work
              </Link>
              <Link
                href="/knowmore"
                className="inline-flex items-center justify-center px-6 py-3.5 text-base font-medium text-[var(--color-text-primary)] border border-[var(--color-text-tertiary)] bg-[var(--color-bg-elevated)] rounded-lg hover:bg-[var(--color-text-primary)] hover:text-[var(--color-bg)] hover:border-[var(--color-text-primary)] transition-all duration-200"
              >
                Back to resume
              </Link>
            </div>
            <p className="mt-6 text-[var(--color-text-secondary)]">
              Want a talk or a workshop for your team or college?{' '}
              <Link href="/#contact" className={linkClass}>
                Get in touch
              </Link>
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
