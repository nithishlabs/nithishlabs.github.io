import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

/**
 * Viewport-triggered entrance reveal using Motion (paired with Animate UI primitives).
 * Respects reduced-motion via CSS and viewport={{ once: true }}.
 */
export function Reveal({ children, className, delay = 0, y = 20 }: RevealProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}

export function ViewportDivider({ className }: { className?: string }) {
  return (
    <div className={cn('relative mx-auto w-full max-w-7xl px-6', className)} aria-hidden="true">
      <motion.div
        initial={{ scaleX: 0, opacity: 0.4 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        style={{ transformOrigin: 'left center' }}
        className="h-px w-full bg-white/[0.09]"
      />
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  className,
}: {
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}) {
  return (
    <Reveal className={cn('max-w-3xl', className)}>
      <div className="mb-3 flex items-center gap-2.5">
        <span className="inline-block h-1 w-1 rounded-full bg-[#E6E8EE]/70" aria-hidden="true" />
        <span className="font-mono text-[11px] tracking-[0.2em] text-[#8B92A1] uppercase">
          {eyebrow}
        </span>
      </div>
      <h2 className="font-display text-3xl font-semibold tracking-tight text-[#E6E8EE] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#8B92A1] sm:text-[17px]">
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}
