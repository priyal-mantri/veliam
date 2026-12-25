import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Clock, Layers } from 'lucide-react';
import { courses, getCourseBySlugs } from '@/data/courses';
import { getProgrammeBySlug } from '@/data/programmes';
import { getModulesByCourse } from '@/data/modules';
import { CourseHeaderMedia } from '@/components/media/CourseHeaderMedia';
import { ModuleAccordion } from '@/components/course/ModuleAccordion';
import { LearningInterface } from '@/components/course/LearningInterface';

interface CoursePageProps {
  params: Promise<{ programmeSlug: string; courseSlug: string }>;
}

export async function generateStaticParams() {
  return courses.map((c) => ({
    programmeSlug: c.programmeSlug,
    courseSlug: c.slug,
  }));
}

export async function generateMetadata({ params }: CoursePageProps): Promise<Metadata> {
  const { programmeSlug, courseSlug } = await params;
  const course = getCourseBySlugs(programmeSlug, courseSlug);
  const programme = getProgrammeBySlug(programmeSlug);
  if (!course || !programme) return { title: 'Course Not Found — VELIAM' };
  return {
    title: `${course.title} · ${programme.title} — VELIAM`,
    description: course.subtitle,
  };
}

export default async function CoursePage({ params }: CoursePageProps) {
  const { programmeSlug, courseSlug } = await params;
  const programme = getProgrammeBySlug(programmeSlug);
  const course = getCourseBySlugs(programmeSlug, courseSlug);

  if (!programme || !course) notFound();

  const courseModules = getModulesByCourse(course.slug);

  return (
    <div className="bg-[#08080A] pb-20">
      {/* Full-Width Cinematic Header */}
      <section className="relative flex min-h-[70vh] items-end overflow-hidden border-b border-[#C6B16F]/25 pb-16 pt-32 md:min-h-[74vh] md:pb-24">
        <CourseHeaderMedia
          videoUrl={course.headerVideoUrl}
          posterUrl={course.headerPosterUrl}
          motif={course.motif}
          title={course.title}
        />

        <div
          aria-hidden="true"
          className="veliam-hero-ring pointer-events-none absolute left-1/2 top-1/2 hidden h-[460px] w-[460px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-50 md:block lg:h-[540px] lg:w-[540px]"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-[10px] uppercase tracking-[0.22em] text-[#C2BEC8]"
          >
            <Link href="/programmes" className="transition-colors hover:text-[#C6B16F]">
              Programmes
            </Link>
            <ChevronRight className="h-3 w-3 text-[#AAA6B0]" />
            <Link
              href={`/programmes/${programme.slug}`}
              className="transition-colors hover:text-[#C6B16F]"
            >
              {programme.title}
            </Link>
            <ChevronRight className="h-3 w-3 text-[#AAA6B0]" />
            <span className="text-[#C6B16F]">{course.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-4 text-[10px] uppercase tracking-[0.22em]">
            <span className="font-mono text-[#C6B16F]">Course {course.index}</span>
            <span className="border border-[#C6B16F]/35 px-2.5 py-1 text-[#E2D4A6]">
              {course.level}
            </span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-5xl font-normal tracking-wide text-white sm:text-6xl md:text-7xl">
            {course.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E2E0E6] sm:text-lg">
            {course.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-7 text-[11px] uppercase tracking-[0.2em] text-[#C2BEC8]">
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
              className="border-b border-[#C6B16F]/60 pb-0.5 text-[#C6B16F] transition-colors hover:text-white"
            >
              Begin Learning
            </a>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
                Course Overview
              </p>
              <h2 className="mt-4 font-display text-3xl font-normal text-white sm:text-4xl">
                What This Course Teaches
              </h2>
              <p className="mt-4 text-[15px] leading-[1.85] text-[#E2E0E6]">
                {course.overview.whatItTeaches}
              </p>
            </div>

            <div>
              <h3 className="font-display text-2xl font-normal text-[#E2D4A6]">
                Why the Subject Matters
              </h3>
              <p className="mt-3 text-[15px] leading-[1.85] text-[#C2BEC8]">
                {course.overview.whyItMatters}
              </p>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="veliam-glass p-7">
              <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
                Learning Objectives
              </p>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#E2E0E6]">
                {course.overview.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C6B16F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-1">
              <div className="border border-white/12 bg-white/[0.03] p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
                  Prerequisites
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#C2BEC8]">
                  {course.overview.prerequisites.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="border border-white/12 bg-white/[0.03] p-6">
                <p className="text-[10px] uppercase tracking-[0.24em] text-[#C6B16F]">
                  Expected Outcomes
                </p>
                <ul className="mt-3 space-y-2 text-sm text-[#C2BEC8]">
                  {course.overview.expectedOutcomes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* Topics Covered */}
      <section id="topics" className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">Syllabus</p>
          <h2 className="mt-4 font-display text-4xl font-normal text-white sm:text-5xl">
            Topics Covered
          </h2>
          <p className="mt-3 max-w-xl text-sm text-[#C2BEC8]">
            Expand any module to inspect its lessons and core concepts.
          </p>
        </div>

        <div className="mt-10">
          <ModuleAccordion modules={courseModules} />
        </div>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* Learning Interface: WATCH / READ / VISUALIZE */}
      <section id="learning-interface" className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div>
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
            Learning Studio
          </p>
          <h2 className="mt-4 font-display text-4xl font-normal text-white sm:text-5xl">
            Three Lenses of Understanding
          </h2>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#C2BEC8]">
            Switch seamlessly between lecture media, written monographs, and interactive
            architecture diagrams.
          </p>
        </div>

        <div className="mt-12">
          <LearningInterface course={course} />
        </div>
      </section>
    </div>
  );
}
