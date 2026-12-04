import React, { useMemo } from 'react';
import { motion, useReducedMotion } from 'motion/react';

interface StarSpec {
  id: number;
  x: string;
  y: string;
  size: number;
  opacity: number;
  duration: number;
  delay: number;
}

/**
 * Lightweight, compositor-only subtle starfield & cosmic shimmer
 * inspired by the deep teal night portfolio backdrop.
 */
export const CosmicBackdrop: React.FC = () => {
  const prefersReduced = useReducedMotion();

  const stars = useMemo<StarSpec[]>(() => {
    const list: StarSpec[] = [];
    for (let i = 0; i < 42; i++) {
      const seedA = ((i * 73 + 19) % 97) + 1.5;
      const seedB = ((i * 41 + 29) % 95) + 2;
      list.push({
        id: i,
        x: `${seedA.toFixed(1)}%`,
        y: `${seedB.toFixed(1)}%`,
        size: i % 7 === 0 ? 3 : i % 3 === 0 ? 2 : 1.5,
        opacity: i % 5 === 0 ? 0.65 : 0.35,
        duration: 4 + (i % 5),
        delay: (i % 6) * 0.6,
      });
    }
    return list;
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden opacity-0 dark:opacity-100 transition-opacity duration-300"
    >
      {stars.map((star) =>
        prefersReduced ? (
          <span
            key={star.id}
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size}px`,
              height: `${star.size}px`,
              opacity: star.opacity,
            }}
            className="absolute rounded-full bg-teal-200"
          />
        ) : (
          <motion.span
            key={star.id}
            style={{
              left: star.x,
              top: star.y,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            animate={{
              opacity: [star.opacity * 0.35, star.opacity, star.opacity * 0.35],
              scale: [1, 1.25, 1],
            }}
            transition={{
              duration: star.duration,
              delay: star.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-teal-200/90"
          />
        )
      )}
    </div>
  );
};
