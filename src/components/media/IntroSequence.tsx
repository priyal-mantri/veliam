'use client';

import { useCallback, useEffect, useRef, useState } from 'react';

interface IntroSequenceProps {
  onComplete: () => void;
}

export function IntroSequence({ onComplete }: IntroSequenceProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [fadingOut, setFadingOut] = useState(false);
  const finishedRef = useRef(false);

  const finishIntro = useCallback(() => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    setFadingOut(true);
    window.setTimeout(onComplete, 650);
  }, [onComplete]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          finishIntro();
        });
      }
    }

    // Veliam.mp4 is ~2.8s; generous fallback ensures the intro never stalls
    const fallbackTimer = window.setTimeout(finishIntro, 6500);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') finishIntro();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(fallbackTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [finishIntro]);

  return (
    <div
      role="region"
      aria-label="Veliam opening identity"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-opacity duration-[650ms] ease-editorial ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <video
        ref={videoRef}
        src="/assets/Veliam.mp4"
        autoPlay
        muted
        playsInline
        preload="auto"
        onEnded={finishIntro}
        onError={finishIntro}
        className="max-h-[70vh] w-full max-w-4xl object-contain px-6"
      />

      <div className="absolute bottom-8 inset-x-0 flex items-center justify-between px-6 sm:px-10 lg:px-14">
        <img
          src="/assets/images/Logo_chex.png"
          alt="VELIAM"
          width={34}
          height={33}
          className="h-8 w-auto object-contain opacity-80"
        />

        <button
          type="button"
          onClick={finishIntro}
          className="border border-white/20 px-4 py-2 text-xs tracking-[0.14em] text-[#AAA6B0] transition-colors hover:border-[#C6B16F] hover:text-white"
          aria-label="Skip introduction video"
        >
          Skip
        </button>
      </div>
    </div>
  );
}
