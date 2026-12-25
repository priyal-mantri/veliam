'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { programmes } from '@/data/programmes';
import { DisciplineArt } from '@/components/media/DisciplineArt';

const PANELS = [
  { id: 'intro', number: '01', label: 'Introduction' },
  { id: 'programmes', number: '02', label: 'Disciplines' },
  { id: 'philosophy', number: '03', label: 'Philosophy' },
] as const;

const PHILOSOPHY_PILLARS = [
  {
    number: '01',
    title: 'Structured academic pathways',
    body: 'Knowledge loses value when scattered across disconnected tutorials. VELIAM sequences disciplines into programmes, courses, and coherent modules so each concept prepares the ground for the next.',
  },
  {
    number: '02',
    title: 'Curated educational resources',
    body: 'Rather than overwhelming students with volume, every course brings together essential references, primary texts, and focused instruction chosen for clarity and durability.',
  },
  {
    number: '03',
    title: 'Conceptual understanding',
    body: 'Tools change rapidly; first principles endure. Courses emphasize mathematical structure, underlying assumptions, and why a method behaves the way it does.',
  },
  {
    number: '04',
    title: 'Practical implementation',
    body: 'Understanding becomes reliable only when tested. Theory is paired with concrete workflows, edge cases, and diagnostic thinking grounded in real problems.',
  },
  {
    number: '05',
    title: 'Independent learning',
    body: 'Serious study requires quiet focus. The platform removes distracting badges and artificial urgency, leaving space for deliberate reading, observation, and reflection.',
  },
];

// Asymmetric layout spans for Featured Programmes so the 6 disciplines do NOT look like identical cloned cards
const DISCIPLINE_LAYOUTS = [
  'lg:col-span-7 lg:row-span-1 min-h-[250px] bg-[#130E1C]',
  'lg:col-span-5 lg:row-span-1 min-h-[250px] bg-[#0E0C12]',
  'lg:col-span-4 lg:row-span-1 min-h-[240px] bg-[#100E15]',
  'lg:col-span-4 lg:row-span-1 min-h-[240px] bg-[#171122]',
  'lg:col-span-4 lg:row-span-1 min-h-[240px] bg-[#0D0B11]',
  'lg:col-span-12 lg:row-span-1 min-h-[200px] bg-[#110D19]',
];

export function HomeEditorialExperience() {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);

  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selectedPillar, setSelectedPillar] = useState(0);

  const updateProgress = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollWidth - el.clientWidth);
    const ratio = Math.min(1, Math.max(0, el.scrollLeft / max));
    setScrollProgress(ratio);
    setActiveIndex(Math.round(ratio * (PANELS.length - 1)));
  }, []);

  const goToPanel = useCallback((index: number) => {
    const el = scrollerRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(PANELS.length - 1, index));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onResize = () => updateProgress();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [updateProgress]);

  // Keyboard navigation across horizontal panels (← / →)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target && ['INPUT', 'TEXTAREA', 'SELECT', 'BUTTON'].includes(target.tagName)) {
        return;
      }
      if (event.key === 'ArrowRight' && activeIndex < PANELS.length - 1) {
        event.preventDefault();
        goToPanel(activeIndex + 1);
      } else if (event.key === 'ArrowLeft' && activeIndex > 0) {
        event.preventDefault();
        goToPanel(activeIndex - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, goToPanel]);

  // Draggable horizontal progress track
  const scrubFromClientX = useCallback((clientX: number) => {
    const track = trackRef.current;
    const scroller = scrollerRef.current;
    if (!track || !scroller) return;
    const rect = track.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (clientX - rect.left) / rect.width));
    const max = Math.max(0, scroller.scrollWidth - scroller.clientWidth);
    scroller.scrollLeft = ratio * max;
  }, []);

  const handleTrackPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    event.currentTarget.setPointerCapture(event.pointerId);
    scrubFromClientX(event.clientX);
  };

  const handleTrackPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    scrubFromClientX(event.clientX);
  };

  const handleTrackPointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="relative bg-[#08080A] pt-16">
      {/* Horizontal Editorial Deck (desktop & tablet swipe / drag / arrow keys) */}
      <div
        ref={scrollerRef}
        onScroll={updateProgress}
        role="region"
        aria-label="VELIAM homepage chapters"
        className="no-scrollbar flex w-full snap-x snap-mandatory flex-col lg:h-[calc(100vh-4rem-4.25rem)] lg:flex-row lg:overflow-x-auto lg:overflow-y-hidden"
      >
        {/* ─────────────────────────────────────────────────────────────
            SECTION 1 — INTRODUCTION / HERO
            Bottom-left anchored headline, supplied logo in balance,
            zero eyebrow text, zero fluff paragraph.
        ───────────────────────────────────────────────────────────── */}
        <section
          id="intro"
          className="relative flex min-h-[calc(100vh-4rem)] w-full shrink-0 snap-start flex-col justify-between overflow-hidden border-b border-white/10 px-6 py-12 sm:px-10 lg:h-full lg:min-h-0 lg:w-screen lg:border-b-0 lg:border-r lg:border-white/10 lg:px-14 lg:py-14"
        >
          {/* Architectural hairline corner framing */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <div className="absolute left-6 right-6 top-0 h-px bg-white/[0.06] sm:left-10 sm:right-10 lg:left-14 lg:right-14" />
            <div className="absolute bottom-0 right-[18%] top-0 hidden w-px bg-white/[0.05] lg:block" />
          </div>

          {/* Supplied Logo — sculptural, proportional, transparent */}
          <div className="relative z-10 flex w-full justify-end">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-end"
            >
              <img
                src="/assets/images/Logo_chex.png"
                alt="VELIAM monogram"
                width={379}
                height={370}
                className="h-36 w-auto object-contain sm:h-48 lg:h-60 xl:h-72"
              />
            </motion.div>
          </div>

          {/* Bottom-left Headline */}
          <div className="relative z-10 mt-16 flex flex-col justify-between gap-8 lg:mt-0 lg:flex-row lg:items-end">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.95, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-4xl font-display text-[clamp(3.1rem,7.2vw,6.4rem)] font-normal leading-[0.96] tracking-[-0.02em] text-white"
            >
              Knowledge is structured like an institution.
            </motion.h1>

            <button
              type="button"
              onClick={() => goToPanel(1)}
              className="hidden shrink-0 items-center gap-3 border-b border-[#C6B16F]/70 pb-2 text-sm text-[#C6B16F] transition-colors hover:text-white lg:inline-flex"
            >
              <span>Featured Programmes</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            SECTION 2 — FEATURED PROGRAMMES
            Headline: "We structure and illuminate enduring disciplines."
            Six distinct asymmetric editorial compositions.
        ───────────────────────────────────────────────────────────── */}
        <section
          id="programmes"
          className="relative flex w-full shrink-0 snap-start flex-col justify-between overflow-y-auto border-b border-white/10 px-6 py-16 sm:px-10 lg:h-full lg:w-screen lg:border-b-0 lg:border-r lg:border-white/10 lg:px-14 lg:py-10"
        >
          <div className="flex flex-col justify-between gap-4 pb-8 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl font-display text-[clamp(2.4rem,4.5vw,4.1rem)] font-normal leading-[1.02] tracking-[-0.015em] text-white">
              We structure and illuminate enduring disciplines.
            </h2>

            <Link
              href="/programmes"
              className="inline-flex w-fit shrink-0 items-center gap-2 border-b border-white/25 pb-1.5 text-sm text-[#AAA6B0] transition-colors hover:border-[#C6B16F] hover:text-white"
            >
              <span>All Programmes</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-px bg-white/10 sm:grid-cols-2 lg:grid-cols-12">
            {programmes.map((programme, idx) => {
              const layoutClass = DISCIPLINE_LAYOUTS[idx] ?? 'lg:col-span-4 bg-[#0D0B11]';
              const isWideFinal = idx === 5;
              return (
                <Link
                  key={programme.slug}
                  href={`/programmes/${programme.slug}`}
                  className={`group relative flex overflow-hidden p-6 transition-colors duration-300 hover:bg-[#21172F]/70 sm:p-7 ${layoutClass} ${
                    isWideFinal
                      ? 'flex-col justify-between sm:col-span-2 sm:flex-row sm:items-end'
                      : 'flex-col justify-between'
                  }`}
                >
                  {/* Distinct architectural linework per discipline */}
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute opacity-35 transition-opacity duration-500 group-hover:opacity-65 ${
                      isWideFinal
                        ? 'inset-y-0 right-0 w-1/2'
                        : 'inset-0'
                    }`}
                  >
                    <DisciplineArt motif={programme.motif} className="h-full w-full" />
                  </div>

                  <div className="relative z-10 flex items-center justify-between gap-4">
                    <span className="font-mono text-xs text-[#C6B16F]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {!isWideFinal && (
                      <ArrowUpRight className="h-4 w-4 text-[#AAA6B0] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#C6B16F]" />
                    )}
                  </div>

                  <div className={`relative z-10 ${isWideFinal ? 'mt-8 sm:mt-0 sm:max-w-xl' : 'mt-10'}`}>
                    <h3 className="font-display text-3xl font-normal leading-tight text-white transition-colors group-hover:text-[#C6B16F] sm:text-[34px]">
                      {programme.title}
                    </h3>
                    <p className="mt-2 max-w-md text-sm leading-relaxed text-[#AAA6B0]">
                      {programme.tagline}
                    </p>
                  </div>

                  {isWideFinal && (
                    <span className="relative z-10 mt-6 inline-flex items-center gap-2 text-sm text-[#C6B16F] sm:mt-0">
                      <span>Open Programme</span>
                      <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
        </section>

        {/* ─────────────────────────────────────────────────────────────
            SECTION 3 — LEARNING PHILOSOPHY
            Replaces "Explore Programmes". Does NOT repeat disciplines.
            Zero invented stats, testimonials, or icon clutter.
        ───────────────────────────────────────────────────────────── */}
        <section
          id="philosophy"
          className="relative flex w-full shrink-0 snap-start flex-col justify-between overflow-y-auto px-6 py-16 sm:px-10 lg:h-full lg:w-screen lg:px-14 lg:py-12"
        >
          <div className="grid flex-1 grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Left column: editorial statement + active detail */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <h2 className="font-display text-[clamp(2.5rem,4.8vw,4.4rem)] font-normal leading-[1.02] tracking-[-0.015em] text-white">
                Built for depth, not distraction.
              </h2>

              <div className="mt-10 border-t border-[#C6B16F]/40 pt-6 lg:mt-0">
                <p className="font-mono text-xs text-[#C6B16F]">
                  {PHILOSOPHY_PILLARS[selectedPillar].number}
                </p>
                <h3 className="mt-3 font-display text-3xl text-white">
                  {PHILOSOPHY_PILLARS[selectedPillar].title}
                </h3>
                <p className="mt-4 max-w-md text-base leading-relaxed text-[#AAA6B0]">
                  {PHILOSOPHY_PILLARS[selectedPillar].body}
                </p>
                <Link
                  href="/about"
                  className="mt-8 inline-flex items-center gap-2 border-b border-white/25 pb-1.5 text-sm text-white transition-colors hover:border-[#C6B16F] hover:text-[#C6B16F]"
                >
                  <span>Read About VELIAM</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right column: hairline interactive index of the 5 principles */}
            <div className="flex flex-col justify-center lg:col-span-7">
              <div className="divide-y divide-white/12 border-y border-white/12">
                {PHILOSOPHY_PILLARS.map((pillar, idx) => {
                  const isActive = idx === selectedPillar;
                  return (
                    <button
                      key={pillar.number}
                      type="button"
                      onClick={() => setSelectedPillar(idx)}
                      onMouseEnter={() => setSelectedPillar(idx)}
                      className={`group flex w-full items-baseline justify-between gap-6 py-5 text-left transition-colors sm:py-6 ${
                        isActive ? 'text-white' : 'text-[#AAA6B0] hover:text-white'
                      }`}
                    >
                      <div className="flex items-baseline gap-6 sm:gap-10">
                        <span
                          className={`font-mono text-xs transition-colors ${
                            isActive ? 'text-[#C6B16F]' : 'text-[#AAA6B0]/60'
                          }`}
                        >
                          {pillar.number}
                        </span>
                        <span className="font-display text-2xl font-normal sm:text-3xl lg:text-4xl">
                          {pillar.title}
                        </span>
                      </div>

                      <span
                        className={`h-1.5 w-1.5 shrink-0 transition-colors ${
                          isActive ? 'bg-[#C6B16F]' : 'bg-white/15 group-hover:bg-white/40'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ─────────────────────────────────────────────────────────────
          DRAGGABLE HORIZONTAL NAVIGATION BAR (Desktop / Laptop)
      ───────────────────────────────────────────────────────────── */}
      <div className="hidden h-[4.25rem] w-full items-center justify-between gap-8 border-t border-white/10 bg-[#08080A] px-6 sm:px-10 lg:flex lg:px-14">
        <div className="flex items-center gap-6">
          {PANELS.map((panel, idx) => {
            const active = activeIndex === idx;
            return (
              <button
                key={panel.id}
                type="button"
                onClick={() => goToPanel(idx)}
                className={`inline-flex items-baseline gap-2 text-xs transition-colors ${
                  active ? 'text-[#C6B16F]' : 'text-[#AAA6B0] hover:text-white'
                }`}
              >
                <span className="font-mono">{panel.number}</span>
                <span>{panel.label}</span>
              </button>
            );
          })}
        </div>

        {/* Draggable Scrub Track */}
        <div
          ref={trackRef}
          role="slider"
          aria-label="Navigate homepage sections horizontally"
          aria-valuemin={0}
          aria-valuemax={PANELS.length - 1}
          aria-valuenow={activeIndex}
          tabIndex={0}
          onPointerDown={handleTrackPointerDown}
          onPointerMove={handleTrackPointerMove}
          onPointerUp={handleTrackPointerUp}
          onPointerCancel={handleTrackPointerUp}
          className="relative flex h-8 max-w-md flex-1 cursor-ew-resize items-center select-none touch-none"
        >
          <div className="h-px w-full bg-white/15" />
          <div
            className="absolute left-0 h-px bg-[#C6B16F]"
            style={{ width: `${Math.max(8, scrollProgress * 100)}%` }}
          />
          <div
            className="absolute h-2.5 w-8 -translate-x-1/2 border border-[#C6B16F] bg-[#08080A] transition-colors hover:bg-[#C6B16F]/20"
            style={{ left: `${scrollProgress * 100}%` }}
          />
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToPanel(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous section"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#C6B16F] disabled:opacity-30"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => goToPanel(activeIndex + 1)}
            disabled={activeIndex === PANELS.length - 1}
            aria-label="Next section"
            className="inline-flex h-9 w-9 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#C6B16F] disabled:opacity-30"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
