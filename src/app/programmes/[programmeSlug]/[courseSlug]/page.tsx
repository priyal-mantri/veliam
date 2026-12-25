import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Lock } from 'lucide-react';
import { courses, getCourseBySlugs } from '@/data/courses';
import { getProgrammeBySlug } from '@/data/programmes';
import { getModulesByCourse } from '@/data/modules';
import { getProtectedLearnPath } from '@/lib/auth/enrollment';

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
    title: `${course.title} — ${programme.title} — VELIAM`,
    description: course.subtitle,
  };
}

/**
 * PUBLIC COURSE PAGE (Simplified Curriculum Overview)
 * Intentionally does NOT expose WATCH, READ, VISUALIZE or full lecture/reading syllabi.
 * Detailed learning materials live behind /learn/[programmeSlug]/[courseSlug] once enrolled.
 */
export default async function PublicCoursePage({ params }: CoursePageProps) {
  const { programmeSlug, courseSlug } = await params;
  const programme = getProgrammeBySlug(programmeSlug);
  const course = getCourseBySlugs(programmeSlug, courseSlug);

  if (!programme || !course) notFound();

  const courseModules = getModulesByCourse(course.slug);
  const learnPath = getProtectedLearnPath(programme.slug, course.slug);

  return (
    <div className="min-h-screen bg-[#08080A] pb-28 pt-24 lg:pt-28">
      {/* Course Header */}
      <header className="border-b border-white/10 px-6 pb-16 pt-8 sm:px-10 lg:px-14 lg:pb-20">
        <Link
          href={`/programmes/${programme.slug}`}
          className="inline-flex items-center gap-2 text-sm text-[#AAA6B0] transition-colors hover:text-[#C6B16F]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{programme.title}</span>
        </Link>

        <h1 className="mt-10 max-w-4xl font-display text-[clamp(3rem,6.5vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-white">
          {course.title}
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[#AAA6B0]">
          {course.subtitle}
        </p>

        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/10 pt-6 font-mono text-xs text-[#AAA6B0]">
          <span>Level: {course.level}</span>
          <span>Structure: {courseModules.length} modules</span>
          <span>Duration: {course.durationLabel}</span>
        </div>
      </header>

      {/* Main Content */}
      <div className="grid grid-cols-1 gap-16 px-6 py-20 sm:px-10 lg:grid-cols-12 lg:px-14">
        <div className="space-y-16 lg:col-span-8">
          {/* Short Description */}
          <section>
            <h2 className="font-display text-3xl text-white">Overview</h2>
            <p className="mt-5 max-w-2xl text-base leading-[1.8] text-[#D2CFD7]">
              {course.overview.whatItTeaches}
            </p>
          </section>

          {/* Learning Objectives */}
          <section className="border-t border-white/10 pt-12">
            <h2 className="font-display text-3xl text-white">Learning objectives</h2>
            <ul className="mt-6 space-y-3.5 text-base leading-relaxed text-[#AAA6B0]">
              {course.overview.objectives.map((objective) => (
                <li key={objective} className="flex items-start gap-4">
                  <span className="mt-2.5 h-1 w-1 shrink-0 bg-[#C6B16F]" />
                  <span>{objective}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Prerequisites */}
          {course.overview.prerequisites.length > 0 && (
            <section className="border-t border-white/10 pt-12">
              <h2 className="font-display text-3xl text-white">Prerequisites</h2>
              <ul className="mt-6 space-y-2.5 text-base leading-relaxed text-[#AAA6B0]">
                {course.overview.prerequisites.map((prereq) => (
                  <li key={prereq} className="flex items-start gap-4">
                    <span className="mt-2.5 h-1 w-1 shrink-0 bg-white/40" />
                    <span>{prereq}</span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Concise Course Structure — Principal topics only, no full syllabus exposure */}
          <section className="border-t border-white/10 pt-12">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
              <h2 className="font-display text-3xl text-white">Course structure</h2>
              <span className="text-xs text-[#AAA6B0]">
                Summary view — detailed lessons open after enrollment
              </span>
            </div>

            <div className="mt-8 divide-y divide-white/10 border-y border-white/10">
              {courseModules.map((mod) => (
                <div
                  key={mod.id}
                  className="grid grid-cols-1 gap-2 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6"
                >
                  <span className="font-mono text-xs text-[#C6B16F] sm:col-span-1">
                    {mod.number}
                  </span>
                  <h3 className="font-display text-2xl font-normal text-white sm:col-span-5">
                    {mod.title}
                  </h3>
                  <p className="text-sm text-[#AAA6B0] sm:col-span-6">
                    {mod.topics.slice(0, 3).join(' · ')}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Enrollment & Access Architecture Sidebar */}
        <aside className="lg:col-span-4">
          <div className="border border-white/15 bg-[#120D1A] p-8 lg:sticky lg:top-24">
            <div className="flex items-center gap-2.5 text-sm text-[#C6B16F]">
              <Lock className="h-4 w-4" />
              <span>Enrollment</span>
            </div>

            <h2 className="mt-4 font-display text-3xl font-normal text-white">
              Access after enrollment
            </h2>

            <p className="mt-4 text-sm leading-relaxed text-[#AAA6B0]">
              Full lectures, written monographs, exercises, and interactive visual models are
              reserved for enrolled students inside the private learning workspace.
            </p>

            <div className="mt-6 border-t border-white/10 pt-5 text-xs leading-relaxed text-[#AAA6B0]">
              <p className="text-white">Planned enrollment flow</p>
              <p className="mt-1.5">
                Student account &amp; Supabase enrollment are prepared in the architecture but not
                yet connected to a live backend.
              </p>
            </div>

            <div className="mt-8 space-y-3">
              <Link
                href="/login"
                className="flex w-full items-center justify-between border border-[#C6B16F] bg-[#C6B16F]/10 px-5 py-3 text-sm text-white transition-colors hover:bg-[#C6B16F]/20"
              >
                <span>Account &amp; Enrollment Status</span>
                <ArrowUpRight className="h-4 w-4 text-[#C6B16F]" />
              </Link>

              <Link
                href={learnPath}
                className="flex w-full items-center justify-between border border-white/15 px-5 py-3 text-xs text-[#AAA6B0] transition-colors hover:border-white/40 hover:text-white"
              >
                <span>Preview Learning Shell Architecture</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
