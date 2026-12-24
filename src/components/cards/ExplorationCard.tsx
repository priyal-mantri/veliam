import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Programme } from '../../types';
import { DisciplineArt } from '../media/DisciplineArt';

interface ExplorationCardProps {
  programme: Programme;
  className?: string;
}

export function ExplorationCard({ programme, className = '' }: ExplorationCardProps) {
  return (
    <Link
      to={`/programmes/${programme.slug}`}
      className={`exploration-card veliam-glass group relative block overflow-hidden p-7 transition-all duration-500 ease-editorial hover:border-[#C6B16F]/55 hover:bg-[#161020]/85 sm:p-9 ${className}`}
    >
      {/* Background faint discipline art */}
      <div className="pointer-events-none absolute -right-10 top-1/2 h-[140%] w-[68%] -translate-y-1/2 opacity-20 transition-all duration-700 group-hover:scale-105 group-hover:opacity-40">
        <DisciplineArt motif={programme.motif} className="h-full w-full" />
      </div>

      {/* Left vertical gold accent hairline */}
      <div className="absolute inset-y-6 left-0 w-px bg-gradient-to-b from-transparent via-[#C6B16F]/45 to-transparent transition-opacity duration-500 group-hover:via-[#C6B16F]" />

      <div className="relative z-10 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
        <div className="max-w-lg">
          <div className="flex flex-wrap items-center gap-3 text-[10px] uppercase tracking-[0.22em]">
            <span className="font-mono text-[#C6B16F]">{programme.code}</span>
            <span className="h-px w-5 bg-white/15" />
            <span className="text-[#AAA6B0]">{programme.category}</span>
          </div>

          <h3 className="mt-4 font-display text-3xl font-light tracking-wide text-white transition-colors duration-300 group-hover:text-[#DDD0A0] sm:text-4xl">
            {programme.title}
          </h3>

          <p className="mt-3 text-sm leading-relaxed text-[#AAA6B0] sm:text-[15px]">
            {programme.description}
          </p>

          <div className="mt-6 flex items-center gap-4 text-[10px] uppercase tracking-[0.2em] text-[#6F6B76]">
            <span className="text-[#C6B16F]/85">{programme.courseCountLabel}</span>
            <span>·</span>
            <span>{programme.depthLabel}</span>
          </div>
        </div>

        <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#C6B16F]/25 text-[#C6B16F] transition-all duration-500 group-hover:border-[#C6B16F] group-hover:bg-[#C6B16F]/10">
          <ArrowUpRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </div>
      </div>
    </Link>
  );
}
