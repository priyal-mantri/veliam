import { useEffect, useRef } from 'react';
import { Link, useParams } from 'react-router-dom';
import gsap from 'gsap';
import { ChevronRight, Clock, Layers } from 'lucide-react';
import { getProgrammeBySlug } from '../data/programmes';
import { getCourseBySlugs } from '../data/courses';
import { getModulesByCourse } from '../data/modules';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { CourseHeaderMedia } from '../components/media/CourseHeaderMedia';
import { ModuleAccordion } from '../components/course/ModuleAccordion';
import { LearningInterface } from '../components/course/LearningInterface';
import { Reveal } from '../components/animation/Reveal';
import { NotFoundPage } from './NotFoundPage';

export function CoursePage() {
  const { programmeSlug = '', courseSlug = '' } = useParams();
  const programme = getProgrammeBySlug(programmeSlug);
  const course = getCourseBySlugs(programmeSlug, courseSlug);
  const headerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  useDocumentTitle(
    course && programme
      ? `${course.title} · ${programme.title} — VELIAM`
      : 'Course Not Found — VELIAM',
  );

  useEffect(() => {
    const header = headerRef.current;
    if (!header || prefersReduced || !course) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.course-hero-item',
        { opacity: 0, y: 24 },
        {
          opacity: 1,
          y: 0,
          duration: 0.95,
          stagger: 0.1,
          ease: 'power3.out',
        },
      );
    }, header);

    return () => ctx.revert();
  }, [prefersReduced, course]);

  if (!programme || !course) {
    return <NotFoundPage />;
  }

  const courseModules = getModulesByCourse(course.slug);

  return (
    <div className="pb-20">
      {/* A. Full-Width Cinematic Header */}
      <section
        ref={headerRef}
        className="relative flex min-h-[72vh] items-end overflow-hidden border-b border-[#C6B16F]/20 pb-16 pt-32 md:min-h-[76vh] md:pb-24"
      >
        <CourseHeaderMedia
          videoUrl={course.headerVideoUrl}
          posterUrl={course.headerPosterUrl}
          motif={course.motif}
          title={course.title}
        />

        {/* Subtle centered hairline circular frame inspired by Uemura Lab hero */}
        <div
          aria-hidden="true"
          className="veliam-hero-ring pointer-events-none absolute left-1/2 top-1/2 hidden h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-55 md:block lg:h-[560px] lg:w-[560px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
          {/* Breadcrumbs */}
          <nav
            aria-label="Breadcrumb"
            className="course-hero-item mb-8 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#AAA6B0]"
          >
            <Link to="/programmes" className="transition-colors hover:text-[#C6B16F]">
              Programmes
            </Link>
            <ChevronRight className="h-3 w-3 text-[#6F6B76]" />
            <Link
              to={`/programmes/${programme.slug}`}
              className="transition-colors hover:text-[#C6B16F]"
            >
              {programme.title}
            </Link>
            <ChevronRight className="h-3 w-3 text-[#6F6B76]" />
            <span className="text-[#C6B16F]">{course.title}</span>
          </nav>

          <div className="course-hero-item flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.22em]">
            <span className="font-mono text-[#C6B16F]">Course {course.index}</span>
            <span className="border border-[#C6B16F]/30 px-2.5 py-1 text-[#DDD0A0]">
              {course.level}
            </span>
          </div>

          <h1 className="course-hero-item mt-5 max-w-4xl font-display text-5xl font-light tracking-wide text-white sm:text-6xl md:text-7xl">
            {course.title}
          </h1>

          <p className="course-hero-item mt-5 max-w-2xl text-base leading-relaxed text-[#D2CFD7] sm:text-lg">
            {course.subtitle}
          </p>

          <div className="course-hero-item mt-9 flex flex-wrap items-center gap-7 text-[11px] uppercase tracking-[0.2em] text-[#AAA6B0]">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#C6B16F]" />
              {course.durationLabel}
            </span>
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#C6B16F]" />
              {courseModules.length} Modules
            </span>
            <a
              href="#learning-interface"
              className="border-b border-[#C6B16F]/55 pb-0.5 text-[#C6B16F] transition-colors hover:text-white"
            >
              Begin Learning
            </a>
          </div>
        </div>
      </section>

      {/* B. Course Overview */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="space-y-10 lg:col-span-7">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
                Course Overview
              </p>
              <h2 className="mt-4 font-display text-3xl font-light text-white sm:text-4xl">
                What This Course Teaches
              </h2>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#D2CFD7]">
                {course.overview.whatItTeaches}
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl font-light text-[#DDD0A0]">
                Why the Subject Matters
              </h3>
              <p className="mt-3 text-[15px] leading-[1.85] text-[#AAA6B0]">
                {course.overview.whyItMatters}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="space-y-6 lg:col-span-5">
            <div className="veliam-glass p-7">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
                Learning Objectives
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#D2CFD7]">
                {course.overview.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C6B16F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <div className="border border-white/10 bg-white/[0.02] p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
                  Prerequisites
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#AAA6B0]">
                  {course.overview.prerequisites.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-white/10 bg-white/[0.02] p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
                  Expected Outcomes
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#AAA6B0]">
                  {course.overview.expectedOutcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* C. Topics Covered */}
      <section id="topics" className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">Syllabus</p>
          <h2 className="mt-4 font-display text-4xl font-light text-white sm:text-5xl">
            Topics Covered
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[#AAA6B0]">
            Expand any module to inspect its lessons and core concepts.
          </p>
        </Reveal>

        <div className="mt-10">
          <ModuleAccordion modules={courseModules} />
        </div>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* D. Learning Interface: WATCH / READ / VISUALIZE */}
      <section id="learning-interface" className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <Reveal>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
            Learning Studio
          </p>
          <h2 className="mt-4 font-display text-4xl font-light text-white sm:text-5xl">
            Three Lenses of Understanding
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#AAA6B0]">
            Switch seamlessly between lecture media, written monographs, and interactive
            architecture diagrams.
          </p>
        </Reveal>

        <div className="mt-12">
          <LearningInterface course={course} />
        </div>
      </section>
    </div>
  );
}
