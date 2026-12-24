import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { getProgrammeBySlug, programmes } from '../data/programmes';
import { getCoursesByProgramme } from '../data/courses';
import { getModulesByCourse } from '../data/modules';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { DisciplineArt } from '../components/media/DisciplineArt';
import { CourseCard } from '../components/cards/CourseCard';
import { Reveal } from '../components/animation/Reveal';
import { NotFoundPage } from './NotFoundPage';

export function ProgrammePage() {
  const { programmeSlug = '' } = useParams();
  const programme = getProgrammeBySlug(programmeSlug);

  useDocumentTitle(programme ? `${programme.title} — VELIAM` : 'Programme Not Found — VELIAM');

  if (!programme) {
    return <NotFoundPage />;
  }

  const programmeCourses = getCoursesByProgramme(programme.slug);
  const related = programme.relatedSlugs
    .map((slug) => programmes.find((p) => p.slug === slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <div className="pb-20">
      {/* Editorial Programme Hero */}
      <section className="relative overflow-hidden border-b border-[#C6B16F]/15 pb-20 pt-32 md:pb-28 md:pt-44">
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
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08080A] via-[#08080A]/80 to-transparent"
        />

        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <Link
            to="/programmes"
            className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#AAA6B0] transition-colors hover:text-[#C6B16F]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Programmes
          </Link>

          <div className="mt-8 flex flex-wrap items-center gap-4 text-[11px] uppercase tracking-[0.22em]">
            <span className="font-mono text-[#C6B16F]">{programme.code}</span>
            <span className="h-px w-8 bg-[#C6B16F]/40" />
            <span className="text-[#AAA6B0]">{programme.category}</span>
          </div>

          <h1 className="mt-5 max-w-4xl font-display text-5xl font-light tracking-wide text-white sm:text-6xl md:text-7xl">
            {programme.title}
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-[#D2CFD7] sm:text-lg">
            {programme.tagline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-8 text-[11px] uppercase tracking-[0.22em] text-[#AAA6B0]">
            <span>
              <strong className="font-normal text-[#C6B16F]">{programmeCourses.length}</strong>{' '}
              Structured Courses
            </span>
            <span className="text-white/15">|</span>
            <span>{programme.depthLabel}</span>
          </div>
        </div>
      </section>

      {/* Introduction & Learning Outcomes */}
      <section className="mx-auto max-w-7xl px-6 py-20 md:px-10 md:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
              Discipline Overview
            </p>
            <h2 className="mt-4 font-display text-3xl font-light text-white sm:text-4xl">
              Introduction to {programme.title}
            </h2>
            <div className="mt-6 space-y-5 text-[15px] leading-[1.85] text-[#AAA6B0]">
              {programme.disciplineIntro.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-5">
            <div className="veliam-glass p-7 sm:p-9">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
                Learning Outcomes
              </p>
              <ul className="mt-6 space-y-4">
                {programme.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-3 text-sm leading-relaxed text-[#D2CFD7]"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C6B16F]" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* Courses Section — Static Left / Scrolling Black Glass Subcourses Right (Uemura Lab pattern) */}
      <section className="relative py-20 md:py-32">
        <div
          aria-hidden="true"
          className="veliam-dot-grid pointer-events-none absolute inset-0 opacity-30 [mask-image:linear-gradient(to_bottom,transparent,black_15%,black_85%,transparent)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[4%] top-1/3 h-[480px] w-[480px] rounded-full opacity-50 blur-[130px]"
          style={{ background: 'radial-gradient(circle, #2C1F3E 0%, #21172F 42%, transparent 74%)' }}
        />

        <div className="relative mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid grid-cols-1 items-start gap-14 lg:grid-cols-12 lg:gap-12">
            {/* Static Left Column */}
            <div className="lg:sticky lg:top-32 lg:col-span-5">
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
                Curriculum — {programme.code}
              </p>
              <h2 className="mt-4 font-display text-5xl font-light leading-[0.98] tracking-wide text-white sm:text-6xl">
                COURSES
                <br />
                <span className="text-[#DDD0A0]">INCLUDED</span>
              </h2>
              <div className="veliam-divider my-7 max-w-[160px]" />
              <p className="max-w-sm text-sm leading-relaxed text-[#AAA6B0] sm:text-base">
                Select any course card to open its header film, detailed overview, expandable
                modules, and interactive Watch / Read / Visualize learning studio.
              </p>
              <p className="mt-8 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6F6B76]">
                {String(programmeCourses.length).padStart(2, '0')} Courses in {programme.shortTitle}
              </p>
            </div>

            {/* Scrolling Right Black-Glass Subcourse Boxes */}
            <div className="space-y-6 lg:col-span-7">
              {programmeCourses.map((course, idx) => (
                <Reveal key={course.slug} delay={(idx % 2) * 0.04} y={28}>
                  <CourseCard
                    course={course}
                    moduleCount={getModulesByCourse(course.slug).length}
                  />
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Related Programmes */}
      {related.length > 0 && (
        <section className="mx-auto max-w-7xl border-t border-white/10 px-6 pt-16 md:px-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
            Interconnected Disciplines
          </p>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/programmes/${item.slug}`}
                className="group flex items-center justify-between border border-white/10 bg-white/[0.02] px-6 py-5 transition-colors hover:border-[#C6B16F]/45 hover:bg-white/[0.04]"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[#C6B16F]">
                    {item.code}
                  </span>
                  <p className="mt-1 font-display text-2xl font-light text-white group-hover:text-[#DDD0A0]">
                    {item.title}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 text-[#AAA6B0] group-hover:text-[#C6B16F]" />
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
