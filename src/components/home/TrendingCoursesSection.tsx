'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { TrendingCourseItem } from '@/data/trending';
import { DisciplineArt } from '@/components/media/DisciplineArt';

interface TrendingCoursesSectionProps {
  items: TrendingCourseItem[];
}

export function TrendingCoursesSection({ items }: TrendingCoursesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const pausedUntilRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const movedDuringDragRef = useRef(false);

  const [prefersReduced, setPrefersReduced] = useState(false);

  // Duplicate list once for seamless looping horizontal movement
  const loopItems = [...items, ...items];

  useEffect(() => {
    setPrefersReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const pauseTemporarily = useCallback((ms = 2600) => {
    pausedUntilRef.current = performance.now() + ms;
  }, []);

  // Gentle automatic horizontal movement, paused on interaction or reduced motion
  useEffect(() => {
    const el = trackRef.current;
    if (!el || prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 28;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDraggingRef.current && now >= pausedUntilRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += speedPxPerSec * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || event.pointerType !== 'mouse') return;
    isDraggingRef.current = true;
    movedDuringDragRef.current = false;
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    pauseTemporarily(3200);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!isDraggingRef.current || !el) return;
    const dx = event.clientX - dragStartXRef.current;
    if (Math.abs(dx) > 5) movedDuringDragRef.current = true;
    el.scrollLeft = dragStartScrollRef.current - dx;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    pauseTemporarily(2600);
  };

  const scrollByCard = (direction: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    pauseTemporarily(3200);
    el.scrollBy({ left: 344 * direction, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="trending-courses"
      aria-labelledby="trending-courses-heading"
      className="relative overflow-hidden py-24 md:py-32"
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

      {/* Auto + Manual Horizontal Track */}
      <div className="relative mt-14 md:mt-16">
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
          onWheel={() => pauseTemporarily(2600)}
          onTouchStart={() => pauseTemporarily(3200)}
          onMouseEnter={() => pauseTemporarily(1800)}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          onClickCapture={(e) => {
            if (movedDuringDragRef.current) {
              e.preventDefault();
              e.stopPropagation();
              movedDuringDragRef.current = false;
            }
          }}
          className="no-scrollbar flex cursor-grab gap-6 overflow-x-auto px-6 py-6 active:cursor-grabbing md:px-[max(2.5rem,calc((100vw-80rem)/2+2.5rem))]"
        >
          {loopItems.map((item, idx) => (
            <Link
              key={`${item.course.slug}-${idx}`}
              href={item.href}
              draggable={false}
              className="veliam-glass group relative flex h-[340px] w-[76vw] shrink-0 flex-col justify-between overflow-hidden rounded-lg p-7 transition-all duration-500 ease-editorial hover:-translate-y-1.5 hover:border-[#C6B16F]/65 sm:w-[315px] lg:w-[330px]"
            >
              {/* Subtle motif artwork */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-35 transition-opacity duration-500 group-hover:opacity-65"
              >
                <DisciplineArt motif={item.course.motif} className="h-full w-full" />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A]/92 via-[#08080A]/45 to-transparent"
              />

              <div className="relative z-10 flex items-center justify-between gap-4">
                <span className="text-[11px] text-[#D8C587] line-clamp-1">
                  {item.parentDiscipline}
                </span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#C6B16F]/30 bg-[#08080A]/60 text-[#C6B16F] transition-colors group-hover:border-[#C6B16F] group-hover:bg-[#C6B16F]/15">
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>

              <div className="relative z-10">
                <h3 className="font-display text-3xl font-normal leading-tight text-white transition-colors group-hover:text-[#E2D4A6]">
                  {item.course.title}
                </h3>
                <p className="mt-3 line-clamp-3 text-xs leading-relaxed text-[#C2BEC8]">
                  {item.course.subtitle}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Optional Prev / Next controls */}
      <div className="mx-auto mt-2 flex max-w-7xl items-center justify-end gap-2.5 px-6 md:px-10">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          aria-label="Previous trending courses"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6B16F]/35 text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => scrollByCard(1)}
          aria-label="Next trending courses"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6B16F]/35 text-white transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10"
        >
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
