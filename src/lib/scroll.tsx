import React, { createContext, useContext, useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import Lenis from 'lenis';

type ScrollSubscriber = () => void;

interface ScrollContextValue {
  subscribe: (fn: ScrollSubscriber) => () => void;
  getScrollY: () => number;
  scrollTo: (target: number | string | HTMLElement, options?: { offset?: number; immediate?: boolean }) => void;
}

const ScrollContext = createContext<ScrollContextValue>({
  subscribe: () => () => {},
  getScrollY: () => 0,
  scrollTo: () => {},
});

export function ScrollProvider({ children }: { children: React.ReactNode }) {
  const { pathname } = useLocation();
  const lenisRef = useRef<Lenis | null>(null);
  const subscribersRef = useRef<Set<ScrollSubscriber>>(new Set());
  const scrollYRef = useRef(0);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    const notify = () => {
      scrollYRef.current = window.scrollY || 0;
      subscribersRef.current.forEach((fn) => fn());
    };

    if (prefersReduced) {
      window.addEventListener('scroll', notify, { passive: true });
      window.addEventListener('resize', notify, { passive: true });
      notify();
      return () => {
        window.removeEventListener('scroll', notify);
        window.removeEventListener('resize', notify);
      };
    }

    const lenis = new Lenis({
      duration: 1.05,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.5,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', () => {
      scrollYRef.current = lenis.scroll;
      subscribersRef.current.forEach((fn) => fn());
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    const onResize = () => {
      lenis.resize();
      notify();
    };
    window.addEventListener('resize', onResize, { passive: true });
    notify();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else if (typeof window !== 'undefined') {
      window.scrollTo(0, 0);
    }
    scrollYRef.current = 0;
    subscribersRef.current.forEach((fn) => fn());
  }, [pathname]);

  const valueRef = useRef<ScrollContextValue>({
    subscribe: (fn) => {
      subscribersRef.current.add(fn);
      return () => {
        subscribersRef.current.delete(fn);
      };
    },
    getScrollY: () => scrollYRef.current,
    scrollTo: (target, options) => {
      if (lenisRef.current) {
        lenisRef.current.scrollTo(target, options);
      } else if (typeof target === 'number') {
        window.scrollTo({ top: target, behavior: options?.immediate ? 'auto' : 'smooth' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
      } else {
        target.scrollIntoView({ behavior: options?.immediate ? 'auto' : 'smooth' });
      }
    },
  });

  return <ScrollContext.Provider value={valueRef.current}>{children}</ScrollContext.Provider>;
}

export function useGlobalScroll() {
  return useContext(ScrollContext);
}

/**
 * Tracks a section's normalized scroll progress (0..1) inside a mutable ref
 * driven by the single global Lenis instance (zero competing scroll listeners).
 */
export function useSectionProgress(ref: React.RefObject<HTMLElement | null>) {
  const { subscribe } = useGlobalScroll();
  const progressRef = useRef(0);

  useEffect(() => {
    const compute = () => {
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = rect.height + vh;
      const raw = (vh - rect.top) / Math.max(1, total);
      progressRef.current = Math.min(1, Math.max(0, raw));
    };

    compute();
    return subscribe(compute);
  }, [ref, subscribe]);

  return progressRef;
}
