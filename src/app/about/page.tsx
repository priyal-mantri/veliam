import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About — VELIAM',
  description: 'VELIAM is an independent digital university organized for serious, conceptual, and self-directed study.',
};

const principles = [
  {
    number: '01',
    title: 'An institutional shape',
    text: 'Rather than scattering knowledge across isolated videos, VELIAM arranges subjects into disciplines, courses, and progressive module sequences.',
  },
  {
    number: '02',
    title: 'Restraint as pedagogy',
    text: 'Clutter competes with comprehension. Typography, spacing, and quiet surfaces exist so your attention stays on the idea in front of you.',
  },
  {
    number: '03',
    title: 'First principles before tooling',
    text: 'Frameworks evolve yearly; mathematics, computation, and scientific reasoning persist. Every course begins with durable foundations.',
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#08080A] px-6 pb-28 pt-28 sm:px-10 lg:px-14 lg:pt-36">
      <div className="max-w-4xl">
        <h1 className="font-display text-[clamp(3rem,6.4vw,5.4rem)] font-normal leading-[0.98] tracking-[-0.02em] text-white">
          An independent digital university built for deliberate study.
        </h1>

        <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#AAA6B0]">
          VELIAM organizes knowledge into structured academic pathways across artificial
          intelligence, mathematics, computer science, bioinformatics, computational biology, and
          data science.
        </p>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-12 border-t border-white/12 pt-14 md:grid-cols-3">
        {principles.map((item) => (
          <div key={item.number} className="space-y-4">
            <span className="font-mono text-xs text-[#C6B16F]">{item.number}</span>
            <h2 className="font-display text-3xl font-normal text-white">{item.title}</h2>
            <p className="text-sm leading-relaxed text-[#AAA6B0]">{item.text}</p>
          </div>
        ))}
      </div>

      <div className="mt-24 border-t border-white/12 pt-12">
        <Link
          href="/programmes"
          className="inline-flex items-center gap-3 border-b border-[#C6B16F] pb-2 font-display text-3xl text-white transition-colors hover:text-[#C6B16F]"
        >
          <span>Explore Programmes</span>
          <ArrowUpRight className="h-6 w-6 text-[#C6B16F]" />
        </Link>
      </div>
    </div>
  );
}
