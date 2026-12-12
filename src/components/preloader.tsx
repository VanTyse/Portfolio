"use client";

import { animate, motion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { NAME } from "@/data";
import { useApp } from "./app-provider";
import { GLIDE, SWING } from "./motion";

const INTRO_MS = 1700;
const CLEAR_MS = 1300;
const COLUMNS = 5;
const SEEN_KEY = "intro-seen";

function introSeen() {
  try {
    return sessionStorage.getItem(SEEN_KEY) === "1";
  } catch {
    return false;
  }
}

/** Name and counter on a black curtain, which lifts in columns. Plays once per visit. */
export function Preloader() {
  const { markReady } = useApp();
  const [phase, setPhase] = useState<"intro" | "clearing" | "done">("intro");
  const count = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const skip = introSeen() || window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const counting = animate(0, 100, {
      duration: (INTRO_MS - 200) / 1000,
      ease: SWING,
      onUpdate: (v) => {
        if (count.current) count.current.textContent = String(Math.round(v));
        if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
      },
    });
    const lift = setTimeout(
      () => {
        setPhase(skip ? "done" : "clearing");
        markReady();
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {}
      },
      skip ? 0 : INTRO_MS,
    );
    const finish = setTimeout(() => setPhase("done"), skip ? 0 : INTRO_MS + CLEAR_MS);
    return () => {
      counting.stop();
      clearTimeout(lift);
      clearTimeout(finish);
    };
  }, [markReady]);

  if (phase === "done") return null;
  const clearing = phase === "clearing";

  return (
    <div data-preloader aria-hidden className={`fixed inset-0 z-[100] overflow-hidden ${clearing ? "pointer-events-none" : ""}`}>
      <div className="absolute inset-0 flex">
        {Array.from({ length: COLUMNS }, (_, i) => (
          <motion.div
            key={i}
            // overlap a pixel so no seams show between columns
            className="-mr-px h-full flex-1 bg-ink-2"
            animate={{ y: clearing ? "-100%" : "0%" }}
            transition={{ duration: 0.8, ease: SWING, delay: i * 0.08 }}
          />
        ))}
      </div>
      <motion.div className="absolute inset-0 flex flex-col justify-end p-5 md:p-12" animate={{ opacity: clearing ? 0 : 1 }} transition={{ duration: 0.25 }}>
        <div className="flex items-end justify-between gap-6">
          <p className="flex overflow-hidden whitespace-pre font-display text-[clamp(2rem,7.5vw,8rem)] font-semibold leading-[1.15] tracking-[-0.015em]">
            {[...NAME].map((letter, i) => (
              <motion.span key={i} initial={{ y: "110%" }} animate={{ y: 0 }} transition={{ duration: 0.8, ease: GLIDE, delay: i * 0.03 }}>
                {letter}
              </motion.span>
            ))}
          </p>
          <span ref={count} className="pb-[0.4em] text-[clamp(1.25rem,2.5vw,2.5rem)] tabular-nums text-muted">
            0
          </span>
        </div>
        <div className="mt-4 h-0.5 bg-line">
          <div ref={bar} className="h-full origin-left bg-accent" style={{ transform: "scaleX(0)" }} />
        </div>
      </motion.div>
    </div>
  );
}
