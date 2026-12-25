import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getProgrammeBySlug, programmes } from '@/data/programmes';
import { getCoursesByProgramme } from '@/data/courses';
import { getModulesByCourse } from '@/data/modules';
import { DisciplineArt } from '@/components/media/DisciplineArt';
import { CourseCard } from '@/components/cards/CourseCard';

interface ProgrammePageProps {
  params: Promise<{ programmeSlug: string }>;
}

export async function generateStaticParams() {
  return programmes.map((p) => ({ programmeSlug: p.slug }));
}

export async function generateMetadata({ params }: ProgrammePageProps): Promise<Metadata> {
  const { programmeSlug } = await params;
  const programme = getProgrammeBySlug(programmeSlug);
  if (!programme) return { title: 'Programme Not Found — VELIAM' };
  return {
    title: `${programme.title} — VELIAM`,
    description: programme.description,
  };
}

export default async function ProgrammePage({ params }: ProgrammePageProps) {
  const { programmeSlug } = await params;
  const programme = getProgrammeBySlug(programmeSlug);
  if (!programme) notFound();

  const programmeCourses = getCoursesByProgramme(programme.slug);
  const related = programme.relatedSlugs
    .map((slug) => programmes.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="bg-[#08080A] pb-20">
      {/* Programme Hero */}
      <section className="relative overflow-hidden border-b border-[#C6B16F]/20 pb-20 pt-32 md:pb-28 md:pt-40">
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${programme.accentTone} opacity-75`}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 flex w-full items-center justify-end opacity-55 lg:w-3/5"
        >
          <DisciplineArt motif={programme.motif} className="h-full w-full" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/82 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <Link
            href="/programmes"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#C2BEC8] transition-colors hover:text-[#C6B16F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Programmes
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.22em]">
            <span className="font-mono text-[#C6B16F]">{programme.code}</span>
            <span className="h-px w-8 bg-[#C6B16F]/45" />
            <span className="text-[#C2BEC8]">{programme.category}</span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-5xl font-normal tracking-wide text-white sm:text-6xl md:text-7xl">
            {programme.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#DEDCE2] sm:text-lg">
            {programme.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8 text-[11px] uppercase tracking-[0.22em] text-[#C2BEC8]">
            <span>
              <strong className="font-normal text-[#C6B16F]">{programmeCourses.length}</strong>{' '}
              Structured Courses
            </span>
            <span className="text-white/20">|</span>
            <span>{programme.depthLabel}</span>
          </div>
        </div>
      </section>

      {/* Introduction & Learning Outcomes */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
              Discipline Overview
            </p>
            <h2 className="mt-4 font-display text-3xl font-normal text-white sm:text-4xl">
              Introduction to {programme.title}
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-[#C2BEC8]">
              {programme.disciplineIntro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="veliam-glass p-7 sm:p-9">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
                Learning Outcomes
              </p>
              <ul className="mt-6 space-y-4">
                {programme.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#E2E0E6]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6B16F]" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* Courses Included — static left / scrolling black glass subcourses right */}
      <section className="relative py-20 md:py-32">
        <div
          aria-hidden="true"
          className="veliam-dot-grid pointer-events-none absolute inset-0 opacity-25 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
        />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
                Curriculum — {programme.code}
              </p>
              <h2 className="mt-4 font-display text-5xl font-normal leading-[0.98] tracking-wide text-white sm:text-6xl">
                COURSES
                <br />
                <span className="text-[#E2D4A6]">INCLUDED</span>
              </h2>
              <div className="veliam-divider my-7 max-w-[160px]" />
              <p className="max-w-sm text-sm leading-relaxed text-[#C2BEC8] sm:text-base">
                Select any course card to open its overview, expandable modules, and Watch / Read /
                Visualize learning interface.
              </p>
              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-[#AAA6B0]">
                {String(programmeCourses.length).padStart(2, '0')} Courses in {programme.shortTitle}
              </p>
            </div>

            <div className="space-y-6 lg:col-span-7">
              {programmeCourses.map((course) => (
                <CourseCard
                  key={course.slug}
                  course={course}
                  moduleCount={getModulesByCourse(course.slug).length}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Programmes */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl border-t border-white/12 px-6 pt-16 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
            Interconnected Disciplines
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/programmes/${item.slug}`}
                className="group flex items-center justify-between border border-white/12 bg-white/[0.03] px-6 py-5 transition-colors hover:border-[#C6B16F]/55 hover:bg-white/[0.05]"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#C6B16F]">
                    {item.code}
                  </span>
                  <p className="mt-1 font-display text-2xl font-normal text-white group-hover:text-[#E2D4A6]">
                    {item.title}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#C2BEC8] group-hover:text-[#C6B16F]" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
