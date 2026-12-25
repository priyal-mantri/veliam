import type { DisciplineMotif } from '@/types';
import { DisciplineArt } from '@/components/media/DisciplineArt';

interface CourseHeaderMediaProps {
  videoUrl?: string;
  posterUrl?: string;
  motif: DisciplineMotif;
  title: string;
}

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
          <div className="absolute inset-0 bg-[#120D1A]/75" />
          <div className="absolute inset-0 flex items-center justify-end opacity-60">
            <DisciplineArt motif={motif} className="h-full w-full max-w-4xl object-cover" />
          </div>
        </div>
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-[#08080A] via-[#08080A]/65 to-[#08080A]/45" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#08080A]/92 via-[#08080A]/60 to-transparent" />
      <div className="veliam-grain absolute inset-0 opacity-[0.04]" />
    </div>
  );
}
