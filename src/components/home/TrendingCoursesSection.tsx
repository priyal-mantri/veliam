'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { TrendingCourseItem } from '@/data/trending';
import type { DisciplineMotif } from '@/types';
import { DisciplineArt } from '@/components/media/DisciplineArt';

interface TrendingCoursesSectionProps {
  items: TrendingCourseItem[];
}

const ACCENT_TONES = [
  'from-[#2A1D3D] via-[#171124] to-[#0A090E]',
  'from-[#251A2A] via-[#140F1B] to-[#09080C]',
  'from-[#1C162B] via-[#110D19] to-[#08080A]',
  'from-[#231932] via-[#120F1C] to-[#08080B]',
  'from-[#291E35] via-[#150F1E] to-[#08080A]',
  'from-[#221A2C] via-[#13101A] to-[#08080A]',
];

// Give each visible trending card its own distinct architectural motif (matching the initial commit)
const CARD_MOTIFS: DisciplineMotif[] = [
  'neural-lattice',
  'harmonic-geometry',
  'computational-grid',
  'helix-matrix',
  'cellular-contours',
  'manifold-field',
];

export function TrendingCoursesSection({ items }: TrendingCoursesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const slotRefs = useRef<(HTMLDivElement | null)[]>([]);
  const setWidthRef = useRef(0);
  const posRef = useRef(0);
  const pausedUntilRef = useRef(0);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const movedDuringDragRef = useRef(false);
  const initializedRef = useRef(false);

  const [progress, setProgress] = useState(0);
  const [prefersReduced, setPrefersReduced] = useState(false);

  const visibleItems = items.slice(0, 6);
  // Three copies allow seamless infinite scrolling in both directions while starting cleanly at 01
  const loopItems = [...visibleItems, ...visibleItems, ...visibleItems];

  useEffect(() => {
    setPrefersReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const pauseTemporarily = useCallback((ms = 2400) => {
    pausedUntilRef.current = performance.now() + ms;
  }, []);

  // Measure the exact width of one full set (6 cards + gaps)
  const measureSetWidth = useCallback(() => {
    const first = slotRefs.current[0];
    const nextSetFirst = slotRefs.current[visibleItems.length];
    if (first && nextSetFirst) {
      setWidthRef.current = nextSetFirst.offsetLeft - first.offsetLeft;
    }
  }, [visibleItems.length]);

  // Apply the exact initial-commit 3D perspective tilt (rotateY without shrinking outer cards)
  const updateCardTiltsAndProgress = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const setWidth = setWidthRef.current;
    if (setWidth > 0) {
      const normalized = ((track.scrollLeft % setWidth) + setWidth) % setWidth;
      setProgress(normalized / setWidth);
    }

    if (prefersReduced) {
      slotRefs.current.forEach((slot) => {
        if (slot) slot.style.transform = '';
      });
      return;
    }

    const trackRect = track.getBoundingClientRect();
    const centerX = trackRect.left + trackRect.width / 2;
    const stepPx = 344; // card width + gap

    slotRefs.current.forEach((slot) => {
      if (!slot) return;
      const rect = slot.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const cardOffset = (cardCenterX - centerX) / stepPx;
      // Match initial commit's clean panoramic curve (clamped ±14 deg)
      const tiltDeg = Math.max(-14, Math.min(14, cardOffset * 5.5));
      slot.style.transform = `perspective(1200px) rotateY(${tiltDeg.toFixed(2)}deg)`;
    });
  }, [prefersReduced]);

  // Wrap seamlessly into the middle copy so user can scroll infinitely left or right
  const wrapIfNeeded = useCallback(() => {
    const el = trackRef.current;
    const setWidth = setWidthRef.current;
    if (!el || setWidth <= 0) return;

    if (el.scrollLeft < setWidth * 0.5) {
      el.scrollLeft += setWidth;
      posRef.current += setWidth;
    } else if (el.scrollLeft >= setWidth * 1.5) {
      el.scrollLeft -= setWidth;
      posRef.current -= setWidth;
    }
  }, []);

  // Initialize cleanly at card 01 (start of middle set)
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const init = () => {
      measureSetWidth();
      if (!initializedRef.current && setWidthRef.current > 0) {
        el.scrollLeft = setWidthRef.current;
        posRef.current = setWidthRef.current;
        initializedRef.current = true;
      }
      updateCardTiltsAndProgress();
    };

    init();
    window.addEventListener('resize', init);
    return () => window.removeEventListener('resize', init);
  }, [measureSetWidth, updateCardTiltsAndProgress]);

  // Butter-smooth float-accumulated right-to-left auto-scroll
  useEffect(() => {
    const el = trackRef.current;
    if (!el || prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 32;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDraggingRef.current && !isHoveringRef.current && now >= pausedUntilRef.current) {
        // Keep float accumulator synced if user scrolled manually while paused
        if (Math.abs(el.scrollLeft - posRef.current) > 2) {
          posRef.current = el.scrollLeft;
        }
        posRef.current += speedPxPerSec * dt;
        el.scrollLeft = posRef.current;
        wrapIfNeeded();
      } else {
        posRef.current = el.scrollLeft;
      }

      updateCardTiltsAndProgress();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced, wrapIfNeeded, updateCardTiltsAndProgress]);

  const handleScroll = () => {
    if (isDraggingRef.current || isHoveringRef.current || performance.now() < pausedUntilRef.current) {
      wrapIfNeeded();
      posRef.current = trackRef.current?.scrollLeft ?? posRef.current;
    }
    updateCardTiltsAndProgress();
  };

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || event.pointerType !== 'mouse') return;
    isDraggingRef.current = true;
    movedDuringDragRef.current = false;
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    pauseTemporarily(2800);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!isDraggingRef.current || !el) return;
    const dx = event.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) movedDuringDragRef.current = true;
    el.scrollLeft = dragStartScrollRef.current - dx;
    posRef.current = el.scrollLeft;
    wrapIfNeeded();
    updateCardTiltsAndProgress();
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    pauseTemporarily(2400);
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    pauseTemporarily(3000);
    el.scrollBy({ left: 344 * direction, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="trending-courses"
      aria-labelledby="trending-courses-heading"
      className="relative overflow-hidden py-24 md:py-28"
    >
      {/* Header — no eyebrow label */}
      <div className="mx-auto max-w-5xl px-6 text-center md:px-10">
        <h2
          id="trending-courses-heading"
          className="font-sans text-4xl font-light leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[64px]"
        >
          We <span className="font-display text-[1.1em] italic text-[#C6B16F]">structure</span> and{' '}
          <span className="font-display text-[1.1em] italic text-[#C6B16F]">illuminate</span>
          <br />
          enduring disciplines.
        </h2>

        <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#C2BEC8] sm:text-base">
          Discover what is worth learning, explore emerging ideas, and find courses that bring
          knowledge together.
        </p>
      </div>

      {/* Exact initial-commit curved 3D card ribbon + smooth auto RTL loop */}
      <div className="relative mt-12 md:mt-14">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-20 hidden w-24 bg-gradient-to-r from-[#08080A] to-transparent lg:block"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-20 hidden w-24 bg-gradient-to-l from-[#08080A] to-transparent lg:block"
        />

        <div
          ref={trackRef}
          onScroll={handleScroll}
          onWheel={() => pauseTemporarily(2600)}
          onTouchStart={() => pauseTemporarily(3200)}
          onMouseEnter={() => {
            isHoveringRef.current = true;
          }}
          onMouseLeave={() => {
            isHoveringRef.current = false;
            isDraggingRef.current = false;
            pauseTemporarily(1800);
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onClickCapture={(e) => {
            if (movedDuringDragRef.current) {
              e.preventDefault();
              e.stopPropagation();
              movedDuringDragRef.current = false;
            }
          }}
          className="no-scrollbar flex cursor-grab items-center gap-5 overflow-x-auto px-6 py-8 active:cursor-grabbing md:gap-6"
        >
          {loopItems.map((item, idx) => {
            const logicalIdx = idx % visibleItems.length;
            const tone = ACCENT_TONES[logicalIdx % ACCENT_TONES.length];
            const motif = CARD_MOTIFS[logicalIdx % CARD_MOTIFS.length];
            const displayIndex = String(logicalIdx + 1).padStart(2, '0');

            return (
              <div
                key={`${item.course.slug}-${idx}`}
                ref={(el) => {
                  slotRefs.current[idx] = el;
                }}
                className="shrink-0 will-change-transform"
              >
                <Link
                  href={item.href}
                  draggable={false}
                  className="group relative flex h-[390px] w-[72vw] flex-col justify-between overflow-hidden rounded-xl border border-[#C6B16F]/25 bg-[#0D0A13] transition-all duration-700 ease-editorial hover:-translate-y-2 hover:border-[#C6B16F]/70 hover:shadow-[0_24px_70px_rgba(33,23,47,0.65)] sm:h-[430px] sm:w-[300px] lg:h-[460px] lg:w-[320px]"
                >
                  {/* Distinctive dark palette gradient */}
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${tone} opacity-95 transition-opacity duration-700 group-hover:opacity-100`}
                  />

                  {/* Distinct architectural motif artwork per card */}
                  <div className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-1000 ease-editorial group-hover:scale-110">
                    <DisciplineArt motif={motif} className="h-full w-full opacity-90" />
                  </div>

                  {/* Subtle gold edge sheen */}
                  <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6B16F]/55 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

                  {/* Bottom contrast gradient */}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/30 to-[#08080A]/20" />

                  {/* Card Header */}
                  <div className="relative z-10 flex items-center justify-between p-6">
                    <span className="font-mono text-[10px] tracking-[0.24em] text-[#C6B16F]">
                      {displayIndex}
                    </span>

                    <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6B16F]/25 bg-[#08080A]/55 text-[#C6B16F] backdrop-blur-sm transition-all duration-500 group-hover:border-[#C6B16F] group-hover:bg-[#C6B16F]/15">
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                  </div>

                  {/* Card Footer */}
                  <div className="relative z-10 p-6">
                    <p className="line-clamp-1 text-[10px] uppercase tracking-[0.2em] text-[#C6B16F]/85">
                      {item.parentDiscipline}
                    </p>

                    <h3 className="mt-2 font-display text-3xl font-light leading-tight tracking-wide text-white transition-colors duration-300 group-hover:text-[#DDD0A0]">
                      {item.course.title}
                    </h3>

                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#AAA6B0]">
                      {item.course.subtitle}
                    </p>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Restored hairline gold progress bar + prev/next controls */}
      <div className="mx-auto mt-4 flex max-w-7xl items-center justify-between gap-6 px-6 md:px-10">
        <div className="flex flex-1 items-center gap-4">
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#C6B16F]">01</span>
          <div className="relative h-px max-w-md flex-1 bg-white/15">
            <div
              className="h-full bg-[#C6B16F] transition-[width] duration-150 ease-out"
              style={{ width: `${Math.max(14, progress * 100)}%` }}
            />
          </div>
          <span className="font-mono text-[10px] tracking-[0.2em] text-[#AAA6B0]">
            {String(visibleItems.length).padStart(2, '0')}
          </span>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Previous trending courses"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6B16F]/30 text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Next trending courses"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6B16F]/30 text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
