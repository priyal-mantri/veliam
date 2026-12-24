import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { FeaturedProgrammesSection } from '../components/programme/FeaturedProgrammesSection';
import { ProgrammeExplorationSection } from '../components/programme/ProgrammeExplorationSection';

export function HomePage() {
  useDocumentTitle('VELIAM — Your Very Own University');
  const heroRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero || prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 26 },
        {
          opacity: 1,
          y: 0,
          duration: 1.05,
          stagger: 0.12,
          ease: 'power3.out',
          delay: 0.1,
        },
      );
    }, hero);

    return () => ctx.revert();
  }, [prefersReduced]);

  return (
    <div className="relative">
      {/* Editorial Hero Statement */}
      <section
        ref={heroRef}
        className="relative flex min-h-[92vh] flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-28 text-center md:px-10"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[78vh]"
          style={{
            background:
              'radial-gradient(ellipse 55% 45% at 50% 24%, rgba(44, 31, 62, 0.58), transparent 72%)',
          }}
        />

        <div className="relative z-10 mx-auto max-w-4xl">
          <p className="hero-stagger text-[11px] uppercase tracking-[0.28em] text-[#C6B16F]">
            An Independent Digital University
          </p>

          <h1 className="hero-stagger mt-7 font-display text-5xl font-light leading-[1.04] tracking-wide text-white sm:text-6xl md:text-7xl lg:text-[82px]">
            Knowledge, Structured
            <br />
            <span className="italic text-[#DDD0A0]">Like an Institution</span>
          </h1>

          <p className="hero-stagger mx-auto mt-8 max-w-2xl text-base leading-relaxed text-[#AAA6B0] sm:text-lg">
            “Veliam was not only a website but also your very own university.”
          </p>

          <div className="hero-stagger mt-11 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#featured-programmes"
              className="inline-flex min-h-[48px] items-center gap-3 border border-[#C6B16F]/55 bg-[#C6B16F]/10 px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-white transition-all duration-300 hover:border-[#C6B16F] hover:bg-[#C6B16F]/20"
            >
              <span>Explore Programmes</span>
              <ArrowUpRight className="h-4 w-4 text-[#C6B16F]" />
            </a>
            <Link
              to="/about"
              className="inline-flex min-h-[48px] items-center gap-2 border border-white/15 px-7 py-3 text-[11px] uppercase tracking-[0.22em] text-[#AAA6B0] transition-colors hover:border-[#C6B16F]/45 hover:text-white"
            >
              Philosophy
            </Link>
          </div>
        </div>

        {/* Minimal scroll cue */}
        <a
          href="#featured-programmes"
          aria-label="Scroll to Featured Programmes"
          className="hero-stagger absolute bottom-9 inline-flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#6F6B76] transition-colors hover:text-[#C6B16F]"
        >
          <span>Scroll</span>
          <ArrowDown className="h-3.5 w-3.5" />
        </a>
      </section>

      <div className="veliam-divider mx-auto max-w-6xl" />

      {/* Section B: Featured Programmes (Bending Spoons-inspired horizontal showcase) */}
      <FeaturedProgrammesSection />

      {/* Section C: Programme Exploration (Uemura Lab-inspired fixed-left / moving-right) */}
      <ProgrammeExplorationSection />
    </div>
  );
}
