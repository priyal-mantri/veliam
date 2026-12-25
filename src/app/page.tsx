import { FeaturedProgrammesSection } from '@/components/programme/FeaturedProgrammesSection';
import { AbstractHeroBackground } from '@/components/media/AbstractHeroBackground';

export default function HomePage() {
  return (
    <div className="relative bg-[#08080A]">
      {/* Hero Section — bottom-left headline, generous empty negative space */}
      <section
        aria-label="Introduction"
        className="relative flex min-h-[calc(100vh-4rem)] w-full flex-col justify-end overflow-hidden px-6 pb-16 pt-28 sm:px-10 md:pb-24 lg:px-14"
      >
        <AbstractHeroBackground />

        <h1 className="relative z-10 max-w-4xl text-left font-display text-[clamp(3rem,6.8vw,6.2rem)] font-normal leading-[1] tracking-[-0.02em] text-white">
          Knowledge is structured like an institution.
        </h1>
      </section>

      <div className="veliam-divider mx-auto max-w-7xl" />

      {/* Original Featured Programmes Section — normal vertical scroll */}
      <FeaturedProgrammesSection />
    </div>
  );
}
