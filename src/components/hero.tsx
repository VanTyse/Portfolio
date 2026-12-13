"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { RIBBON_DARK, RIBBON_PAPER } from "@/data";
import { useMediaQuery } from "@/lib/hooks";
import { useApp } from "./app-provider";
import { Fade, GLIDE, Marquee, Rise } from "./motion";

function RibbonText({ items }: { items: string[] }) {
  // three copies so half the strip always outspans the tilted ribbon
  return [...items, ...items, ...items].map((item, i) => (
    <span
      key={i}
      className="flex items-center whitespace-nowrap font-display text-[clamp(1.1rem,1.9vw,2rem)] font-semibold"
    >
      <span className="px-[1.1em]">{item}</span>
      <span className="size-[0.4em] rounded-full bg-accent" />
    </span>
  ));
}

export function Hero() {
  const { ready, goTo } = useApp();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const p = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 26,
    mass: 0.4,
  });
  const textY = useTransform(p, [0, 1], ["0%", "-30%"]);
  const textOpacity = useTransform(p, [0, 0.8], [1, 0]);
  const letterY = useTransform(p, [0, 1], ["0%", "35%"]);
  const letterTurn = useTransform(p, [0, 1], [0, -14]);
  // on phones and tablets the paper ribbon leans the other way, clear of the menu and headline
  const wide = useMediaQuery("(min-width: 1024px)", true);
  const paperTilt = useTransform(p, [0, 1], wide ? [52, 62] : [-52, -44]);
  const darkTilt = useTransform(p, [0, 1], [-9, -16]);

  return (
    <section
      id="top"
      ref={ref}
      tabIndex={-1}
      className="relative flex min-h-[max(100svh,40rem)] flex-col justify-center overflow-hidden outline-none"
    >
      <motion.span
        aria-hidden
        style={{ y: letterY, rotate: letterTurn }}
        className="pointer-events-none absolute right-[16%] top-[2%] select-none font-display text-[min(88vh,56vw)] font-medium leading-none text-hollow max-md:right-[2%] max-md:text-[95vw]"
      >
        <motion.span
          className="block"
          initial={{ opacity: 0, y: 60 }}
          animate={ready ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1.6, ease: GLIDE }}
        >
          k
        </motion.span>
      </motion.span>

      <div
        className="pointer-events-none absolute -right-[95vw] top-[70vh] w-[190vw] lg:-right-[44vw] lg:top-[34vh] lg:w-[110vw]"
        aria-hidden
      >
        <motion.div
          style={{ rotate: paperTilt }}
          initial={{ clipPath: "inset(0 100% 0 0)" }}
          animate={ready ? { clipPath: "inset(0 0% 0 0)" } : undefined}
          transition={{ duration: 1.4, ease: GLIDE, delay: 0.5 }}
        >
          <Marquee
            speed={1.6}
            className="bg-paper py-[clamp(0.7rem,1.2vw,1.3rem)] text-ink"
          >
            <RibbonText items={RIBBON_PAPER} />
          </Marquee>
        </motion.div>
      </div>

      <div
        className="pointer-events-none absolute -left-[10vw] bottom-[6vh] w-[120vw]"
        aria-hidden
      >
        <motion.div
          style={{ rotate: darkTilt }}
          initial={{ clipPath: "inset(0 0 0 100%)" }}
          animate={ready ? { clipPath: "inset(0 0 0 0%)" } : undefined}
          transition={{ duration: 1.4, ease: GLIDE, delay: 0.65 }}
        >
          <Marquee
            speed={-1.3}
            className="bg-ash py-[clamp(0.7rem,1.2vw,1.3rem)] text-paper"
          >
            <RibbonText items={RIBBON_DARK} />
          </Marquee>
        </motion.div>
      </div>

      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="shell relative z-10 pb-[22vh] pt-24"
      >
        <Fade delay={0.1}>
          <p className="mb-5 text-accent md:mb-6 md:text-lg">
            Product engineer
          </p>
        </Fade>
        {/* on phones, capped so the widest line ("trust to build reliable", about 9.4 times the font
            size) fits between the 1.25rem margins; re-measure if the wording changes */}
        <h1 className="font-display text-[length:min(10.9vw,calc((100vw_-_2.5rem)/9.6))] md:text-[clamp(2.9rem,min(7.4vw,12.5vh),8rem)] font-semibold leading-[0.98] tracking-[-0.015em]">
          <Rise delay={0.15}>I&apos;m the guy people</Rise>
          <Rise delay={0.25}> trust to build reliable</Rise>
          <Rise delay={0.35}> payment systems.</Rise>
        </h1>
        {/* <Fade delay={0.7} className="mt-7">
          <button
            onClick={() => goTo("sylar")}
            className="swipe-link text-left text-balance font-display text-[clamp(1.4rem,2.6vw,2.6rem)] font-medium text-accent"
          >
            Check out my chess engine
          </button>
        </Fade> */}
      </motion.div>
    </section>
  );
}
