import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import type { Programme } from '../../types';
import { DisciplineArt } from '../media/DisciplineArt';

interface FeaturedProgrammeCardProps {
  programme: Programme;
  index: number;
  tiltDeg?: number;
}

export function FeaturedProgrammeCard({
  programme,
  index,
  tiltDeg = 0,
}: FeaturedProgrammeCardProps) {
  return (
    <Link
      to={`/programmes/${programme.slug}`}
      style={{
        transform: `perspective(1200px) rotateY(${tiltDeg}deg)`,
      }}
      className="group relative flex h-[390px] w-[72vw] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-xl border border-[#C6B16F]/25 bg-[#0D0A13] transition-all duration-700 ease-editorial hover:-translate-y-2 hover:border-[#C6B16F]/70 hover:shadow-[0_24px_70px_rgba(33,23,47,0.65)] sm:h-[430px] sm:w-[300px] lg:h-[460px] lg:w-[320px]"
    >
      {/* Distinctive dark palette gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${programme.accentTone} opacity-95 transition-opacity duration-700 group-hover:opacity-100`}
      />

      {/* Atmospheric motif art */}
      <div className="absolute inset-0 flex items-center justify-center transition-transform duration-1000 ease-editorial group-hover:scale-110">
        <DisciplineArt motif={programme.motif} className="h-full w-full opacity-90" />
      </div>

      {/* Subtle gold edge sheen */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6B16F]/55 to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" />

      {/* Bottom contrast gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/30 to-[#08080A]/20" />

      {/* Card Header */}
      <div className="relative z-10 flex items-center justify-between p-6">
        <span className="font-mono text-[10px] tracking-[0.24em] text-[#C6B16F]">
          {String(index + 1).padStart(2, '0')}
        </span>

        <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C6B16F]/25 bg-[#08080A]/55 text-[#C6B16F] backdrop-blur-sm transition-all duration-500 group-hover:border-[#C6B16F] group-hover:bg-[#C6B16F]/15">
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </span>
      </div>

      {/* Card Footer */}
      <div className="relative z-10 p-6">
        <p className="text-[10px] uppercase tracking-[0.2em] text-[#C6B16F]/85">
          {programme.courseCountLabel}
        </p>

        <h3 className="mt-2 font-display text-3xl font-light leading-tight tracking-wide text-white transition-colors duration-300 group-hover:text-[#DDD0A0]">
          {programme.title}
        </h3>

        <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-[#AAA6B0]">
          {programme.tagline}
        </p>
      </div>
    </Link>
  );
}
