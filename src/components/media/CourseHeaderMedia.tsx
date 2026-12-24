import type { DisciplineMotif } from '../../types';
import { DisciplineArt } from './DisciplineArt';

interface CourseHeaderMediaProps {
  videoUrl?: string;
  posterUrl?: string;
  motif: DisciplineMotif;
  title: string;
}

/**
 * Full-width cinematic header background for individual course pages.
 * Renders a course-specific video when supplied, otherwise uses a subtle
 * atmospheric Deep Purple / Antique Gold motion backdrop (never reusing the logo intro).
 */
export function CourseHeaderMedia({ videoUrl, posterUrl, motif, title }: CourseHeaderMediaProps) {
  return (
    <div aria-hidden="true" className="absolute inset-0 overflow-hidden bg-[#08080A]">
      {videoUrl ? (
        <video
          src={videoUrl}
          poster={posterUrl}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          aria-label={`${title} ambient backdrop`}
          className="h-full w-full object-cover opacity-55"
        />
      ) : (
        <div className="relative h-full w-full">
          {/* Atmospheric deep-purple ambient layers */}
          <div
            className="animate-veliam-drift absolute -right-[8%] -top-[18%] h-[78%] w-[64%] rounded-full blur-[110px]"
            style={{
              background:
                'radial-gradient(circle, rgba(59, 43, 82, 0.72) 0%, rgba(33, 23, 47, 0.35) 55%, transparent 78%)',
            }}
          />
          <div
            className="animate-veliam-drift absolute -bottom-[22%] left-[4%] h-[62%] w-[52%] rounded-full blur-[120px]"
            style={{
              animationDelay: '-9s',
              background:
                'radial-gradient(circle, rgba(198, 177, 111, 0.14) 0%, rgba(33, 23, 47, 0.25) 55%, transparent 78%)',
            }}
          />
          <div className="absolute inset-0 flex items-center justify-end opacity-65">
            <DisciplineArt motif={motif} className="h-full w-full max-w-4xl object-cover" />
          </div>
        </div>
      )}

      {/* Editorial contrast overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/65 to-[#08080A]/50" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/92 via-[#08080A]/55 to-transparent" />
      <div className="veliam-grain absolute inset-0 opacity-[0.04]" />
    </div>
  );
}
