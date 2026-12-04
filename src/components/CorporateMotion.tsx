import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';

/* 1. Top Cosmic Teal Scroll Progress Bar */
export const ScrollProgressBar: React.FC = () => {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 28,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#14B8A6] to-[#06B6D4] pointer-events-none"
    />
  );
};

/* 2. Back-to-Top Floating Button */
export const BackToTopButton: React.FC = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 12 }}
      whileHover={{ y: -2, scale: 1.05 }}
      whileTap={{ scale: 0.96 }}
      transition={{ duration: 0.18 }}
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-xl bg-teal-600 dark:bg-[#061C26] hover:bg-teal-700 dark:hover:bg-[#14B8A6] text-white dark:text-teal-200 dark:hover:text-[#02121A] border border-teal-500/30 shadow-lg flex items-center justify-center transition-colors cursor-pointer"
    >
      <ArrowUp className="w-4 h-4" />
    </motion.button>
  );
};

/* 3. Scroll-Triggered Section Reveal */
export const SectionReveal: React.FC<{
  children: React.ReactNode;
  className?: string;
  delay?: number;
}> = ({ children, className = '', delay = 0 }) => {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.48,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/* 4. Staggered Card Container with Smooth Spring Hover */
export const CorporateCard: React.FC<{
  children: React.ReactNode;
  className?: string;
  index?: number;
}> = ({ children, className = '', index = 0 }) => {
  const prefersReduced = useReducedMotion();

  return (
    <motion.div
      initial={prefersReduced ? false : { opacity: 0, y: 18 }}
      whileInView={prefersReduced ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.06, 0.3),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReduced ? undefined : { y: -4 }}
      className={`transition-shadow duration-200 ${className}`}
    >
      {children}
    </motion.div>
  );
};

/* 5. Staggered Word-by-Word Hero Heading Reveal */
export const HeroWordReveal: React.FC<{
  text: string;
  className?: string;
}> = ({ text, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const words = text.split(' ');

  if (prefersReduced) {
    return <h1 className={className}>{text}</h1>;
  }

  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.45,
            delay: 0.05 + idx * 0.07,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="inline-block mr-[0.26em] last:mr-0"
        >
          {word}
        </motion.span>
      ))}
    </h1>
  );
};

/* 6. Smooth Typewriter Headline Cycle (Inspired by Cosmic Reference) */
export const TypewriterRole: React.FC<{
  roles: string[];
  className?: string;
}> = ({ roles, className = '' }) => {
  const prefersReduced = useReducedMotion();
  const [roleIdx, setRoleIdx] = useState(0);
  const [charCount, setCharCount] = useState(roles[0]?.length ?? 0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (prefersReduced || roles.length === 0) return;
    const current = roles[roleIdx];

    if (!deleting && charCount === current.length) {
      const pause = window.setTimeout(() => setDeleting(true), 1900);
      return () => window.clearTimeout(pause);
    }

    if (deleting && charCount === 0) {
      setDeleting(false);
      setRoleIdx((i) => (i + 1) % roles.length);
      return;
    }

    const timer = window.setTimeout(
      () => setCharCount((c) => c + (deleting ? -1 : 1)),
      deleting ? 32 : 55
    );
    return () => window.clearTimeout(timer);
  }, [charCount, deleting, roleIdx, roles, prefersReduced]);

  const currentText = prefersReduced
    ? roles[0]
    : roles[roleIdx]?.slice(0, charCount) ?? '';

  return (
    <span className={className}>
      <span>{currentText}</span>
      {!prefersReduced && (
        <span
          aria-hidden="true"
          className="inline-block w-[2px] h-[1em] ml-0.5 align-middle bg-teal-500 dark:bg-teal-300"
        />
      )}
    </span>
  );
};

/* 7. Smooth Scroll-Triggered Numeric Metric Counter */
export const AnimatedCounter: React.FC<{
  to: number;
  decimals?: number;
  suffix?: string;
}> = ({ to, decimals = 0, suffix = '' }) => {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState<string>(
    prefersReduced
      ? `${to.toFixed(decimals)}${suffix}`
      : `${(0).toFixed(decimals)}${suffix}`
  );

  useEffect(() => {
    if (prefersReduced) {
      setDisplay(`${to.toFixed(decimals)}${suffix}`);
      return;
    }
    if (!inView) return;

    const controls = animate(0, to, {
      duration: 1.05,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => {
        setDisplay(`${latest.toFixed(decimals)}${suffix}`);
      },
    });
    return () => controls.stop();
  }, [inView, to, decimals, suffix, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
};

/* 8. Cosmic Glass Architectural Page Header Banner */
export const PageHeaderBanner: React.FC<{
  kicker?: string;
  title: string;
  subtitle: string;
  children?: React.ReactNode;
}> = ({ kicker, title, subtitle, children }) => {
  const prefersReduced = useReducedMotion();

  return (
    <section className="pt-6 sm:pt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-white/85 dark:bg-[#061C26]/78 backdrop-blur-md border border-slate-200 dark:border-teal-400/20 shadow-[0_24px_60px_-20px_rgba(2,12,20,0.45)] p-7 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-0 w-80 h-80 rounded-full bg-teal-400/15 blur-[100px]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-3xl space-y-2.5"
            >
              {kicker && (
                <p className="font-mono text-xs font-medium tracking-wider text-teal-700 dark:text-teal-300">
                  {kicker}
                </p>
              )}
              <HeroWordReveal
                text={title}
                className="font-display text-3xl sm:text-4xl lg:text-[42px] font-bold tracking-tight text-slate-900 dark:text-white"
              />
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                {subtitle}
              </p>
            </motion.div>

            {children && (
              <motion.div
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.08 }}
                className="shrink-0"
              >
                {children}
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
