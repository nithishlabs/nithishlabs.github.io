import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export function InitialLoader() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const key = 'nl-intro-shown';
    try {
      if (sessionStorage.getItem(key)) return;
    } catch {
      // Ignore storage access errors (e.g., restricted/private contexts)
    }

    setVisible(true);
    const timer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(key, '1');
      } catch {
        // Ignore storage access errors
      }
      setVisible(false);
    }, 520);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="initial-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[120] flex flex-col items-center justify-center bg-[#090A0D]"
          aria-hidden="true"
        >
          <svg
            viewBox="0 0 64 64"
            className="h-12 w-12"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <motion.rect
              x="4"
              y="4"
              width="56"
              height="56"
              rx="10"
              stroke="rgba(255,255,255,0.2)"
              strokeWidth="1.2"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.42, ease: 'easeOut' }}
            />
            <motion.path
              d="M19 44V20L45 44V20"
              stroke="#E6E8EE"
              strokeWidth="3.5"
              strokeLinecap="square"
              strokeLinejoin="miter"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
          </svg>
          <span className="mt-4 font-mono text-[10px] tracking-[0.28em] text-[#8B92A1] uppercase">
            nithishlabs
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
