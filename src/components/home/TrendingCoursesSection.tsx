'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import type { TrendingCourseItem } from '@/data/trending';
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

export function TrendingCoursesSection({ items }: TrendingCoursesSectionProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const pausedUntilRef = useRef(0);
  const isHoveringRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);
  const movedDuringDragRef = useRef(false);

  const [prefersReduced, setPrefersReduced] = useState(false);

  // Cap curated trending list at 6 and duplicate once for seamless looping
  const visibleItems = items.slice(0, 6);
  const loopItems = [...visibleItems, ...visibleItems];

  useEffect(() => {
    setPrefersReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  const pauseTemporarily = useCallback((ms = 2600) => {
    pausedUntilRef.current = performance.now() + ms;
  }, []);

  // Dynamically apply the original 3D perspective tilt based on viewport center
  const updateCardTilts = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    if (prefersReduced) {
      cardRefs.current.forEach((card) => {
        if (card) card.style.transform = '';
      });
      return;
    }

    const trackRect = track.getBoundingClientRect();
    const centerX = trackRect.left + trackRect.width / 2;
    const halfSpan = Math.max(1, trackRect.width / 2);

    cardRefs.current.forEach((card) => {
      if (!card) return;
      const rect = card.getBoundingClientRect();
      const cardCenterX = rect.left + rect.width / 2;
      const norm = Math.max(-1.4, Math.min(1.4, (cardCenterX - centerX) / halfSpan));
      const rotateY = Math.max(-14, Math.min(14, norm * 11));
      const scale = 1 - Math.min(0.06, Math.abs(norm) * 0.035);
      card.style.transform = `perspective(1200px) rotateY(${rotateY.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });
  }, [prefersReduced]);

  // Continuous slow automatic horizontal drift + live tilt update
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    updateCardTilts();
    if (prefersReduced) return;

    let rafId = 0;
    let lastTime = performance.now();
    const speedPxPerSec = 30;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!isDraggingRef.current && !isHoveringRef.current && now >= pausedUntilRef.current) {
        const halfWidth = el.scrollWidth / 2;
        if (halfWidth > 0) {
          el.scrollLeft += speedPxPerSec * dt;
          if (el.scrollLeft >= halfWidth) {
            el.scrollLeft -= halfWidth;
          }
        }
      }

      updateCardTilts();
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [prefersReduced, updateCardTilts]);

  const handlePointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    const el = trackRef.current;
    if (!el || event.pointerType !== 'mouse') return;
    isDraggingRef.current = true;
    movedDuringDragRef.current = false;
    dragStartXRef.current = event.clientX;
    dragStartScrollRef.current = el.scrollLeft;
    pauseTemporarily(3000);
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
    el.scrollBy({ left: 334 * direction, behavior: prefersReduced ? 'auto' : 'smooth' });
  };

  return (
    <section
      id="trending-courses"
      aria-labelledby="trending-courses-heading"
      className="relative overflow-hidden py-20 md:py-28"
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

      {/* Restored 3D-tilted portrait card ribbon — auto + manual seamless loop */}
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
          onScroll={updateCardTilts}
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
          className="no-scrollbar flex cursor-grab items-center gap-6 overflow-x-auto px-6 py-8 active:cursor-grabbing md:gap-7"
        >
          {loopItems.map((item, idx) => {
            const tone = ACCENT_TONES[idx % ACCENT_TONES.length];
            const displayIndex = String((idx % visibleItems.length) + 1).padStart(2, '0');
            return (
              <Link
                key={`${item.course.slug}-${idx}`}
                ref={(el) => {
                  cardRefs.current[idx] = el;
                }}
                href={item.href}
                draggable={false}
                className="group relative flex h-[390px] w-[72vw] shrink-0 flex-col justify-between overflow-hidden rounded-xl border border-[#C6B16F]/30 bg-[#0D0A13] transition-[border-color,box-shadow] duration-500 ease-editorial hover:border-[#C6B16F]/75 hover:shadow-[0_24px_70px_rgba(33,23,47,0.65)] sm:h-[420px] sm:w-[295px] lg:h-[440px] lg:w-[310px]"
              >
                {/* Distinctive dark palette gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${tone} opacity-95 transition-opacity duration-700 group-hover:opacity-100`}
                />

                {/* Atmospheric motif art */}
                <div className="pointer-events-none absolute inset-0 flex items-center justify-center transition-transform duration-1000 ease-editorial group-hover:scale-110">
                  <DisciplineArt motif={item.course.motif} className="h-full w-full opacity-90" />
                </div>

                {/* Subtle top gold edge sheen */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6B16F]/60 to-transparent opacity-65 transition-opacity duration-500 group-hover:opacity-100" />

                {/* Bottom readability gradient */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/40 to-[#08080A]/25" />

                {/* Card Header */}
                <div className="relative z-10 flex items-center justify-between p-6">
                  <span className="font-mono text-[11px] tracking-[0.24em] text-[#C6B16F]">
                    {displayIndex}
                  </span>

                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6B16F]/30 bg-[#08080A]/65 text-[#C6B16F] backdrop-blur-sm transition-all duration-500 group-hover:border-[#C6B16F] group-hover:bg-[#C6B16F]/15">
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* Card Footer */}
                <div className="relative z-10 p-6">
                  <p className="line-clamp-1 text-[10px] uppercase tracking-[0.2em] text-[#D8C587]">
                    {item.parentDiscipline}
                  </p>

                  <h3 className="mt-2 font-display text-3xl font-normal leading-tight tracking-wide text-white transition-colors duration-300 group-hover:text-[#E2D4A6]">
                    {item.course.title}
                  </h3>

                  <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#C2BEC8]">
                    {item.course.subtitle}
                  </p>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      {/* Prev / Next Controls */}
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
