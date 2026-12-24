import { Link } from 'react-router-dom';
import { ArrowUpRight, BookOpen, Eye, PlaySquare } from 'lucide-react';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import { Reveal } from '../components/animation/Reveal';

const pillars = [
  {
    icon: PlaySquare,
    title: 'WATCH',
    description:
      'Focused lectures designed to orient intuition, trace mechanisms step by step, and illuminate why formal structures behave as they do.',
  },
  {
    icon: BookOpen,
    title: 'READ',
    description:
      'Quiet, editorial monographs pairing clear prose with mathematical notation, transcripts, and structured reference commentary.',
  },
  {
    icon: Eye,
    title: 'VISUALIZE',
    description:
      'Interactive concept maps, pipelines, and architectural diagrams that turn abstract equations into inspectable spatial models.',
  },
];

export function AboutPage() {
  useDocumentTitle('About — VELIAM');

  return (
    <div className="mx-auto max-w-6xl px-6 pb-20 pt-32 md:px-10 md:pt-44">
      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">About Veliam</p>
        <h1 className="mt-5 font-display text-5xl font-light leading-[1.06] tracking-wide text-white sm:text-6xl md:text-7xl">
          “Veliam was not only a website but also your very own university.”
        </h1>
        <p className="mt-8 max-w-3xl text-base leading-[1.85] text-[#AAA6B0] sm:text-lg">
          Most learning platforms optimize for volume—endless playlists, loud badges, and
          fragmented tutorials. Veliam is built as the opposite: a calm, deliberate academic
          environment that organizes enduring knowledge into coherent programmes, courses, and
          modules.
        </p>
      </Reveal>

      <div className="veliam-divider my-20" />

      <Reveal>
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6B16F]">Pedagogy</p>
        <h2 className="mt-4 font-display text-4xl font-light text-white sm:text-5xl">
          Watch. Read. Visualize.
        </h2>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {pillars.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <div key={pillar.title} className="veliam-glass p-8">
                <Icon className="h-5 w-5 text-[#C6B16F]" />
                <h3 className="mt-6 font-mono text-xs tracking-[0.24em] text-[#C6B16F]">
                  {pillar.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-[#AAA6B0]">{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </Reveal>

      <Reveal className="mt-20 border border-[#C6B16F]/20 bg-[#140E1D]/60 p-8 sm:p-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6B16F]">
              First Edition Preview
            </p>
            <h3 className="mt-2 font-display text-3xl font-light text-white">
              Begin Exploring the Programmes
            </h3>
            <p className="mt-2 max-w-xl text-sm text-[#AAA6B0]">
              Browse six foundational disciplines covering artificial intelligence, mathematics,
              computing, and quantitative biology.
            </p>
          </div>
          <Link
            to="/programmes"
            className="inline-flex min-h-[46px] shrink-0 items-center gap-2.5 border border-[#C6B16F]/50 px-6 py-3 text-[11px] uppercase tracking-[0.22em] text-[#C6B16F] transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/15 hover:text-white"
          >
            <span>Open Directory</span>
            <ArrowUpRight className="h-4 w-4" />
          </Link>
        </div>
      </Reveal>
    </div>
  );
}
