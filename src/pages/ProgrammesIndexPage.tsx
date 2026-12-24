import { useState } from 'react';
import { programmes } from '../data/programmes';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { ExplorationCard } from '../components/cards/ExplorationCard';
import { Reveal } from '../components/animation/Reveal';

export function ProgrammesIndexPage() {
  useDocumentTitle('Programmes — VELIAM');
  const categories = ['All', ...Array.from(new Set(programmes.map((p) => p.category)))];
  const [activeCategory, setActiveCategory] = useState('All');

  const filtered =
    activeCategory === 'All'
      ? programmes
      : programmes.filter((programme) => programme.category === activeCategory);

  return (
    <div className="mx-auto max-w-7xl px-6 pb-20 pt-32 md:px-10 md:pt-40">
      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">
          Academic Directory
        </p>
        <h1 className="mt-4 font-display text-5xl font-light tracking-wide text-white sm:text-6xl md:text-7xl">
          Programmes
        </h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#AAA6B0]">
          Every discipline at Veliam is organized into sequenced courses, expandable modules, and
          three distinct learning lenses: Watch, Read, and Visualize.
        </p>
      </Reveal>

      {/* Filter Bar */}
      <div className="mt-12 flex flex-wrap gap-2 border-b border-white/10 pb-6">
        {categories.map((category) => {
          const active = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setActiveCategory(category)}
              className={`border px-4 py-2 text-[10px] uppercase tracking-[0.2em] transition-colors ${
                active
                  ? 'border-[#C6B16F] bg-[#C6B16F]/15 text-[#C6B16F]'
                  : 'border-white/10 text-[#AAA6B0] hover:border-[#C6B16F]/40 hover:text-white'
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      {/* Programme List */}
      <div className="mt-12 space-y-6">
        {filtered.map((programme) => (
          <Reveal key={programme.slug} y={20}>
            <ExplorationCard programme={programme} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
