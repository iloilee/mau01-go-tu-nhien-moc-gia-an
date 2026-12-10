import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  type HTMLMotionProps,
} from 'motion/react';

/**
 * Architectural luxury easing curves:
 * Smooth deceleration with crisp settling — no cartoonish bounce.
 */
export const EASE_ARCHITECTURAL: [number, number, number, number] = [
  0.16, 1, 0.3, 1,
];

export const EASE_GENTLE: [number, number, number, number] = [
  0.22, 1, 0.36, 1,
];

export const SPRING_TAB = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.85,
};

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.12 as const,
};

interface RevealProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  delay?: number;
  y?: number;
  x?: number;
  duration?: number;
}

/**
 * Scroll-triggered editorial reveal using compositor-only transform + opacity.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  x = 0,
  duration = 0.62,
  className,
  ...rest
}: RevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration, delay, ease: EASE_ARCHITECTURAL }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerGroupProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  stagger?: number;
  delayChildren?: number;
}

export function StaggerGroup({
  children,
  stagger = 0.08,
  delayChildren = 0.04,
  className,
  ...rest
}: StaggerGroupProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT_ONCE}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: stagger,
            delayChildren,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface StaggerItemProps extends Omit<HTMLMotionProps<'div'>, 'children'> {
  children: ReactNode;
  y?: number;
}

export function StaggerItem({
  children,
  y = 20,
  className,
  ...rest
}: StaggerItemProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.56, ease: EASE_ARCHITECTURAL },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

interface AnimatedCounterProps {
  target: number;
  suffix?: string;
  durationMs?: number;
  className?: string;
}

/**
 * Counts smoothly from 0 to `target` once scrolled into view.
 */
export function AnimatedCounter({
  target,
  suffix = '',
  durationMs = 950,
  className,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? target : 0);

  useEffect(() => {
    if (!isInView) return;
    if (prefersReduced) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / durationMs);
      // Ease-out quart
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(target * eased));

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, target, durationMs, prefersReduced]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}

/**
 * Hairline antique gold scroll progress indicator pinned to the bottom edge of the header.
 */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX }}
      className="h-[2px] w-full origin-left bg-gradient-to-r from-[#8A6123] via-[#D4A95E] to-[#B88A44]"
    />
  );
}

interface EditorialTextRevealProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

/**
 * Editorial line-mask reveal: headline rises cleanly out of an overflow-hidden mask.
 */
export function EditorialTextReveal({
  children,
  delay = 0,
  className,
}: EditorialTextRevealProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  return (
    <div className={`overflow-hidden ${className ?? ''}`}>
      <motion.div
        initial={{ y: '100%', opacity: 0.15 }}
        whileInView={{ y: '0%', opacity: 1 }}
        viewport={VIEWPORT_ONCE}
        transition={{ duration: 0.72, delay, ease: EASE_ARCHITECTURAL }}
      >
        {children}
      </motion.div>
    </div>
  );
}

interface GoldHairlineProps {
  className?: string;
  delay?: number;
}

/**
 * Self-drawing antique gold architectural hairline that traces left-to-right on scroll.
 */
export function GoldHairline({ className = '', delay = 0.08 }: GoldHairlineProps) {
  const prefersReduced = useReducedMotion();

  if (prefersReduced) {
    return (
      <div
        aria-hidden="true"
        className={`h-[1px] w-full bg-gradient-to-r from-[#B88A44]/70 via-[#B88A44]/30 to-transparent ${className}`}
      />
    );
  }

  return (
    <motion.div
      aria-hidden="true"
      initial={{ scaleX: 0, opacity: 0.4 }}
      whileInView={{ scaleX: 1, opacity: 1 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: 0.85, delay, ease: EASE_ARCHITECTURAL }}
      className={`h-[1px] w-full origin-left bg-gradient-to-r from-[#B88A44]/75 via-[#B88A44]/35 to-transparent ${className}`}
    />
  );
}

