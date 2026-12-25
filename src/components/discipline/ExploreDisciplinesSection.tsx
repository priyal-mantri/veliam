'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { disciplines } from '@/data/disciplines';
import type { Discipline } from '@/types';
import { DisciplineArt } from '@/components/media/DisciplineArt';

function ScrollDisciplineCard({ discipline }: { discipline: Discipline }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  // Directly driven by MAIN PAGE scroll progress (restoring original ScrollTrigger scrub feel)
  const { scrollYProgress } = useScroll({
    target: wrapperRef,
    offset: ['start 94%', 'start 52%'],
  });

  const opacity = useTransform(scrollYProgress, [0, 1], [0.28, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [42, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.96, 1]);

  return (
    <div ref={wrapperRef}>
      <motion.div
        style={
          prefersReduced
            ? undefined
            : {
                opacity,
                y,
                scale,
              }
        }
      >
        <Link
          href={`/disciplines/${discipline.slug}`}
          className="veliam-glass group relative block overflow-hidden p-7 transition-all duration-500 ease-editorial hover:border-[#C6B16F]/60 hover:bg-[#161020]/90 sm:p-9"
        >
          {/* Background faint discipline art */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-10 top-1/2 h-[140%] w-[68%] -translate-y-1/2 opacity-22 transition-all duration-700 group-hover:scale-105 group-hover:opacity-45"
          >
            <DisciplineArt motif={discipline.motif} className="h-full w-full" />
          </div>

          {/* Left vertical gold accent hairline (from original ExplorationCard) */}
          <div
            aria-hidden="true"
            className="absolute inset-y-6 left-0 w-px bg-gradient-to-b from-transparent via-[#C6B16F]/50 to-transparent transition-opacity duration-500 group-hover:via-[#C6B16F]"
          />

          <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-lg">
              <span className="font-mono text-xs tracking-[0.22em] text-[#C6B16F]">
                {discipline.number}
              </span>

              <h3 className="mt-3 font-display text-3xl font-normal tracking-wide text-white transition-colors duration-300 group-hover:text-[#E2D4A6] sm:text-4xl">
                {discipline.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#C2BEC8] sm:text-[15px]">
                {discipline.description}
              </p>
            </div>

            <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#C6B16F]/30 text-[#C6B16F] transition-all duration-500 group-hover:border-[#C6B16F] group-hover:bg-[#C6B16F]/10">
              <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </div>
          </div>
        </Link>
      </motion.div>
    </div>
  );
}

export function ExploreDisciplinesSection() {
  return (
    <section
      id="disciplines"
      aria-labelledby="explore-disciplines-heading"
      className="relative py-24 md:py-36"
    >
      {/* Subtle dot-matrix grid & deep-purple atmosphere (restored from original section) */}
      <div
        aria-hidden="true"
        className="veliam-dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_18%,black_82%,transparent)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-[6%] top-1/4 h-[520px] w-[520px] rounded-full opacity-45 blur-[130px]"
        style={{ background: 'radial-gradient(circle, #2C1F3E 0%, #21172F 42%, transparent 74%)' }}
      />

      <div className="relative mx-auto max-w-7xl px-6 md:px-10">
        <div className="grid grid-cols-1 items-start gap-16 lg:grid-cols-12 lg:gap-12">
          {/* LEFT SIDE — Sticky while the MAIN PAGE scrolls the right-side cards past it */}
          <div className="lg:sticky lg:top-32 lg:col-span-5">
            <h2
              id="explore-disciplines-heading"
              className="font-display text-5xl font-normal leading-[0.98] tracking-wide text-white sm:text-6xl xl:text-[68px]"
            >
              Explore the
              <br />
              <span className="text-[#E2D4A6]">Programmes.</span>
            </h2>

            <div className="veliam-divider my-8 max-w-[180px]" />

            <p className="max-w-md text-sm leading-relaxed text-[#C2BEC8] sm:text-base">
              Discover interconnected disciplines, structured courses and pathways designed to help
              you understand the world of knowledge.
            </p>

            <div className="mt-9">
              <Link
                href="/disciplines"
                className="group inline-flex min-h-[46px] items-center gap-3 border border-[#C6B16F]/45 bg-[#C6B16F]/[0.06] px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#E2D4A6] transition-all duration-300 hover:border-[#C6B16F] hover:bg-[#C6B16F]/15 hover:text-white"
              >
                <span>View Full Directory</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </div>

          {/* RIGHT SIDE — Main-page scroll-driven dark glass cards (NO nested scroll container) */}
          <div className="space-y-6 lg:col-span-7 lg:space-y-8">
            {disciplines.map((discipline) => (
              <ScrollDisciplineCard key={discipline.slug} discipline={discipline} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
