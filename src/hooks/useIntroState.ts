import { useCallback, useEffect, useState } from 'react';

const INTRO_STORAGE_KEY = 'veliam_intro_seen_v1';

export function useIntroState(prefersReducedMotion: boolean) {
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    if (prefersReducedMotion) return false;
    try {
      return window.sessionStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  useEffect(() => {
    if (prefersReducedMotion && showIntro) {
      setShowIntro(false);
    }
  }, [prefersReducedMotion, showIntro]);

  const completeIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // sessionStorage may be unavailable in restricted contexts
    }
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    if (prefersReducedMotion) return;
    try {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // ignore storage failure
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  }, [prefersReducedMotion]);

  return { showIntro, completeIntro, replayIntro };
}
