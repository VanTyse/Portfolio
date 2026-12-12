"use client";

import {
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  type MotionValue,
} from "motion/react";
import { useId, useRef, type ReactNode } from "react";
import { useApp } from "./app-provider";

export const GLIDE = [0.2, 0.9, 0.25, 1] as const;
export const SWING = [0.75, 0, 0.2, 1] as const;

/** One line of text that rises out of a mask when it scrolls into view. */
export function Rise({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const { ready } = useApp();

  return (
    <span
      ref={ref}
      className={`block [clip-path:inset(-0.12em_-0.5em_-0.18em)] ${className}`}
    >
      <motion.span
        className="block origin-top-left"
        initial={{ y: "130%", rotate: 5 }}
        animate={seen && ready ? { y: 0, rotate: 0 } : undefined}
        transition={{ duration: 1.1, ease: GLIDE, delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/** Block that fades and lifts into place. */
export function Fade({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -8% 0px" });
  const { ready } = useApp();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 32 }}
      animate={seen && ready ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 1, ease: GLIDE, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Heading({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <h2
      className={`font-display text-[clamp(2.5rem,5.2vw,5.5rem)] font-semibold leading-[0.98] tracking-[-0.012em] ${className}`}
    >
      <Rise>{children}</Rise>
    </h2>
  );
}

/** Paragraph whose words light up one by one as it moves up the screen. */
export function LitWords({
  words,
  className = "",
}: {
  words: ReactNode[];
  className?: string;
}) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.5"],
  });

  return (
    <p ref={ref} className={className}>
      {words.map((word, i) => (
        <LitWord
          key={i}
          progress={scrollYProgress}
          from={i / words.length}
          to={(i + 1) / words.length}
        >
          {word}
        </LitWord>
      ))}
    </p>
  );
}

function LitWord({
  children,
  progress,
  from,
  to,
}: {
  children: ReactNode;
  progress: MotionValue<number>;
  from: number;
  to: number;
}) {
  const opacity = useTransform(progress, [from, to], [0.18, 1]);

  return (
    <>
      <motion.span style={{ opacity }}>{children}</motion.span>{" "}
    </>
  );
}

/** Endless strip that drifts by itself, and speeds up or reverses with the scroll. */
export function Marquee({
  children,
  speed,
  className = "",
}: {
  children: ReactNode;
  speed: number;
  className?: string;
}) {
  const still = useReducedMotion();
  const offset = useMotionValue(0);
  const push = useSpring(useVelocity(useScroll().scrollY), {
    damping: 50,
    stiffness: 300,
  });
  const heading = useRef(1);
  const x = useTransform(offset, (v) => `${(((v % 50) + 50) % 50) - 50}%`);

  useAnimationFrame((_, delta) => {
    if (still) return;

    const velocity = push.get();

    if (Math.abs(velocity) > 40) heading.current = Math.sign(velocity);

    const boost = 1 + Math.min(Math.abs(velocity) / 350, 5);
    offset.set(
      offset.get() -
        heading.current * speed * boost * (Math.min(delta, 50) / 1000),
    );
  });

  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div style={{ x }} className="flex w-max will-change-transform">
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/** Ring of text that spins, faster while scrolling, around whatever is inside. */
export function SpinBadge({
  text,
  size,
  children,
}: {
  text: string;
  size: number;
  children: ReactNode;
}) {
  const still = useReducedMotion();
  const id = useId();
  const rotate = useMotionValue(0);
  const velocity = useVelocity(useScroll().scrollY);

  useAnimationFrame((_, delta) => {
    if (!still)
      rotate.set(
        rotate.get() +
          Math.min(delta, 50) *
            (0.016 + Math.min(Math.abs(velocity.get()) / 12000, 0.2)),
      );
  });

  return (
    <span
      className="relative grid place-items-center"
      style={{ width: size, height: size }}
    >
      <motion.svg
        viewBox="0 0 100 100"
        className="absolute inset-0"
        style={{ rotate }}
        aria-hidden
      >
        <path id={id} d="M50 9a41 41 0 1 1-.01 0" fill="none" />
        <text className="fill-current text-[9.5px] font-medium">
          <textPath href={`#${id}`} textLength={254}>
            {text}
          </textPath>
        </text>
      </motion.svg>
      {children}
    </span>
  );
}
