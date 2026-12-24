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
    window.setTimeout(() => {
      onComplete();
    }, 780);
  }, [onComplete]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const video = videoRef.current;
    if (video) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // If browser blocks autoplay, gracefully continue to homepage
          finishIntro();
        });
      }
    }

    // Safety fallback so users are never stuck on intro
    const fallbackTimer = window.setTimeout(() => {
      finishIntro();
    }, 12000);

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
      aria-label="Veliam opening film"
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-black transition-opacity duration-[780ms] ease-editorial ${
        fadingOut ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <div className="relative flex h-full w-full items-center justify-center px-6">
        <video
          ref={videoRef}
          src="/assets/Veliam.mp4"
          autoPlay
          muted
          playsInline
          preload="auto"
          onEnded={finishIntro}
          onError={finishIntro}
          className="max-h-[78vh] w-full max-w-5xl object-contain"
        />
      </div>

      <button
        type="button"
        onClick={finishIntro}
        className="absolute bottom-8 right-8 border border-[#C6B16F]/35 bg-[#08080A]/75 px-5 py-2.5 text-[11px] uppercase tracking-[0.22em] text-[#C6B16F] backdrop-blur-md transition-colors hover:border-[#C6B16F] hover:bg-[#C6B16F]/10 hover:text-white focus-visible:outline-[#C6B16F]"
        aria-label="Skip introduction video"
      >
        Skip Intro
      </button>
    </div>
  );
}
