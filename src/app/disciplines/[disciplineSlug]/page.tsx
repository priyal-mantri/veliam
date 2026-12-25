import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { disciplines, getDisciplineBySlug } from '@/data/disciplines';
import { getCoursesBySlugs } from '@/data/courses';
import { getModulesByCourse } from '@/data/modules';
import { DisciplineBannerBackground } from '@/components/media/DisciplineBannerBackground';
import { CourseCard } from '@/components/cards/CourseCard';

interface DisciplinePageProps {
  params: Promise<{ disciplineSlug: string }>;
}

export async function generateStaticParams() {
  return disciplines.map((d) => ({ disciplineSlug: d.slug }));
}

export async function generateMetadata({ params }: DisciplinePageProps): Promise<Metadata> {
  const { disciplineSlug } = await params;
  const discipline = getDisciplineBySlug(disciplineSlug);
  if (!discipline) return { title: 'Discipline Not Found — VELIAM' };
  return {
    title: `${discipline.title} — VELIAM`,
    description: discipline.description,
  };
}

export default async function DisciplineDetailPage({ params }: DisciplinePageProps) {
  const { disciplineSlug } = await params;
  const discipline = getDisciplineBySlug(disciplineSlug);
  if (!discipline) notFound();

  const isAI = discipline.slug === 'artificial-intelligence';
  const disciplineCourses = getCoursesBySlugs(discipline.courseSlugs);
  const displayTitle = isAI ? 'Artificial Intelligence' : discipline.title;

  return (
    <div className="min-h-screen bg-[#08080A] pb-24">
      {/* Discipline Banner */}
      <section className="relative overflow-hidden border-b border-[#C6B16F]/20 pb-20 pt-32 md:pb-28 md:pt-40">
        {isAI ? (
          <DisciplineBannerBackground />
        ) : (
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${discipline.accentTone} opacity-75`}
          />
        )}

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <Link
            href="/disciplines"
            className="inline-flex items-center gap-2 text-sm text-[#C2BEC8] transition-colors hover:text-[#C6B16F]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Disciplines</span>
          </Link>

          <h1 className="mt-8 max-w-4xl font-display text-5xl font-normal tracking-wide text-white sm:text-6xl md:text-7xl">
            {displayTitle}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#D8D4DF] sm:text-lg">
            {discipline.description}
          </p>
        </div>
      </section>

      {/* Courses (AI only) or Minimal Empty State */}
      {disciplineCourses.length > 0 ? (
        <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {disciplineCourses.map((course) => (
              <CourseCard
                key={course.slug}
                course={course}
                moduleCount={getModulesByCourse(course.slug).length}
                basePath={`/disciplines/${discipline.slug}`}
              />
            ))}
          </div>
        </section>
      ) : (
        <section className="mx-auto flex min-h-[38vh] max-w-7xl items-center justify-center px-6 py-24 md:px-10">
          <p className="font-display text-2xl font-normal text-[#C2BEC8] sm:text-3xl">
            Nothing to see here yet.
          </p>
        </section>
      )}
    </div>
  );
}
