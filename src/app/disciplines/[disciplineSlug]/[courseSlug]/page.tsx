import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronRight, Clock, Layers } from 'lucide-react';
import { disciplines, getDisciplineBySlug } from '@/data/disciplines';
import { getCourseBySlug } from '@/data/courses';
import { getModulesByCourse } from '@/data/modules';
import { CourseHeaderMedia } from '@/components/media/CourseHeaderMedia';

interface DisciplineCoursePageProps {
  params: Promise<{ disciplineSlug: string; courseSlug: string }>;
}

export async function generateStaticParams() {
  return disciplines.flatMap((discipline) =>
    discipline.courseSlugs.map((courseSlug) => ({
      disciplineSlug: discipline.slug,
      courseSlug,
    })),
  );
}

export async function generateMetadata({ params }: DisciplineCoursePageProps): Promise<Metadata> {
  const { disciplineSlug, courseSlug } = await params;
  const discipline = getDisciplineBySlug(disciplineSlug);
  const course = getCourseBySlug(courseSlug);
  if (!discipline || !course || !discipline.courseSlugs.includes(course.slug)) {
    return { title: 'Course Not Found — VELIAM' };
  }
  return {
    title: `${course.title} · ${discipline.title} — VELIAM`,
    description: course.subtitle,
  };
}

/**
 * Public course overview page.
 * WATCH, READ, and VISUALIZE are intentionally omitted here and reserved for the
 * future enrolled-student learning environment.
 */
export default async function DisciplineCoursePage({ params }: DisciplineCoursePageProps) {
  const { disciplineSlug, courseSlug } = await params;
  const discipline = getDisciplineBySlug(disciplineSlug);
  const course = getCourseBySlug(courseSlug);

  if (!discipline || !course || !discipline.courseSlugs.includes(course.slug)) {
    notFound();
  }

  const courseModules = getModulesByCourse(course.slug);

  return (
    <div className="bg-[#08080A] pb-24">
      {/* Course Header */}
      <section className="relative flex min-h-[62vh] items-end overflow-hidden border-b border-[#C6B16F]/25 pb-16 pt-32 md:pb-24">
        <CourseHeaderMedia
          videoUrl={course.headerVideoUrl}
          posterUrl={course.headerPosterUrl}
          motif={course.motif}
          title={course.title}
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 md:px-10">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#C2BEC8]"
          >
            <Link href="/disciplines" className="transition-colors hover:text-[#C6B16F]">
              Disciplines
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#AAA6B0]" />
            <Link
              href={`/disciplines/${discipline.slug}`}
              className="transition-colors hover:text-[#C6B16F]"
            >
              {discipline.slug === 'artificial-intelligence'
                ? 'Artificial Intelligence'
                : discipline.title}
            </Link>
            <ChevronRight className="h-3.5 w-3.5 text-[#AAA6B0]" />
            <span className="text-[#C6B16F]">{course.title}</span>
          </nav>

          <h1 className="max-w-4xl font-display text-5xl font-normal tracking-wide text-white sm:text-6xl md:text-7xl">
            {course.title}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E2E0E6] sm:text-lg">
            {course.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-7 text-xs text-[#C2BEC8]">
            <span className="inline-flex items-center gap-2">
              <Clock className="h-3.5 w-3.5 text-[#C6B16F]" />
              {course.durationLabel}
            </span>
            <span className="inline-flex items-center gap-2">
              <Layers className="h-3.5 w-3.5 text-[#C6B16F]" />
              {courseModules.length} Modules
            </span>
            <span className="border border-white/15 px-2.5 py-1 text-[#E2D4A6]">
              {course.level}
            </span>
          </div>
        </div>
      </section>

      {/* Course Overview */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            <div>
              <h2 className="font-display text-3xl font-normal text-white sm:text-4xl">
                What This Course Covers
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
              <h3 className="font-display text-2xl font-normal text-[#C6B16F]">
                Learning Objectives
              </h3>
              <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#E2E0E6]">
                {course.overview.objectives.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#C6B16F]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {course.overview.prerequisites.length > 0 && (
              <div className="border border-white/12 bg-white/[0.03] p-6">
                <h3 className="font-display text-xl font-normal text-[#C6B16F]">Prerequisites</h3>
                <ul className="mt-3 space-y-2 text-sm text-[#C2BEC8]">
                  {course.overview.prerequisites.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* Concise Module Outline */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-normal text-white sm:text-5xl">
            Module Outline
          </h2>
          <p className="mt-3 text-sm text-[#C2BEC8]">
            A concise overview of the modules included in this course.
          </p>
        </div>

        <div className="mt-10 divide-y divide-white/12 border-y border-white/12">
          {courseModules.map((mod) => (
            <div
              key={mod.id}
              className="grid grid-cols-1 gap-3 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
            >
              <span className="font-mono text-xs text-[#C6B16F] sm:col-span-1">{mod.number}</span>
              <h3 className="font-display text-2xl font-normal text-white sm:col-span-5">
                {mod.title}
              </h3>
              <p className="text-sm text-[#C2BEC8] sm:col-span-6">{mod.description}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
