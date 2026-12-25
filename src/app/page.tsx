import { AbstractHeroBackground } from '@/components/media/AbstractHeroBackground';
import { TrendingCoursesSection } from '@/components/home/TrendingCoursesSection';
import { ExploreDisciplinesSection } from '@/components/discipline/ExploreDisciplinesSection';
import { getTrendingCourses } from '@/data/trending';

export default function HomePage() {
  const trendingCourses = getTrendingCourses();

  return (
    <div className="relative bg-[#08080A]">
      {/* Section 01 — Hero (preserved exactly as approved) */}
      <section
        aria-label="Introduction"
        className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col items-center justify-center overflow-hidden px-6 py-28 text-center sm:px-10 lg:px-14"
      >
        <AbstractHeroBackground />

        <div className="relative z-10 mx-auto max-w-4xl">
          <h1 className="font-display text-[clamp(3rem,7vw,6.2rem)] font-normal leading-[1.02] tracking-[-0.02em] text-white">
            Knowledge, Structured Like an Institution.
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed tracking-[0.01em] text-[#C6B16F] sm:text-lg">
            Veliam was not only a website but also your very own university.
          </p>
        </div>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* Section 02 — Trending Courses (auto + manual horizontal showcase) */}
      <TrendingCoursesSection items={trendingCourses} />

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* Section 03 — Explore the Programmes / Disciplines (split sticky layout) */}
      <ExploreDisciplinesSection />
    </div>
  );
}
