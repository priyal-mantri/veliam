'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react';
import { MotionConfig } from 'framer-motion';
import { IntroSequence } from '@/components/media/IntroSequence';

const INTRO_STORAGE_KEY = 'veliam_intro_seen_v2';

interface VeliamContextValue {
  showIntro: boolean;
  replayIntro: () => void;
}

const VeliamContext = createContext<VeliamContextValue>({
  showIntro: false,
  replayIntro: () => {},
});

export function useVeliam() {
  return useContext(VeliamContext);
}

export function VeliamProvider({ children }: { children: ReactNode }) {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    try {
      const seen = window.sessionStorage.getItem(INTRO_STORAGE_KEY) === 'true';
      if (!seen) setShowIntro(true);
    } catch {
      setShowIntro(true);
    }
  }, []);

  const completeIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // ignore storage errors
    }
    setShowIntro(false);
  }, []);

  const replayIntro = useCallback(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;
    try {
      window.sessionStorage.removeItem(INTRO_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    setShowIntro(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <VeliamContext.Provider value={{ showIntro, replayIntro }}>
        {showIntro && <IntroSequence onComplete={completeIntro} />}
        {children}
      </VeliamContext.Provider>
    </MotionConfig>
  );
}
