"use client";

import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { NAV } from "@/data";
import { useApp } from "./app-provider";
import { GLIDE, SpinBadge } from "./motion";

/** The section crossing the middle of the screen. */
function useActiveSection() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const id of ["top", ...NAV.map((n) => n.id)]) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, []);

  return active;
}

/** Desktop side rail: spinning initial, then the sections reading upward. */
export function Rail() {
  const { ready, goTo } = useApp();
  const active = useActiveSection();

  return (
    <motion.aside
      className="fixed left-0 top-0 z-40 hidden h-dvh w-[calc(var(--shell-l)*0.72)] flex-col items-center justify-center gap-8 pt-16 text-white mix-blend-difference lg:flex"
      initial={{ opacity: 0, x: -24 }}
      animate={ready ? { opacity: 1, x: 0 } : undefined}
      transition={{ duration: 1, ease: GLIDE, delay: 0.5 }}
    >
      <button onClick={() => goTo("top")} aria-label="Back to top">
        <SpinBadge text="Kingsley Okafor, product engineer, " size={94}>
          <span className="-mt-1 font-display text-4xl font-semibold">k</span>
        </SpinBadge>
      </button>
      <nav aria-label="Page sections" className="flex flex-col items-center gap-5">
        {NAV.slice(0, 5).map((item) => {
          const on = active === item.id;
          return (
            <button
              key={item.id}
              onClick={() => goTo(item.id)}
              aria-current={on || undefined}
              className={`relative rail-text text-sm transition-colors duration-300 ${on ? "text-white" : "text-white/55 hover:text-white"}`}
            >
              {item.label}
              {on && <motion.span layoutId="rail-mark" className="absolute -left-3 top-1/2 size-1.5 -translate-y-1/2 rounded-full bg-white" />}
            </button>
          );
        })}
      </nav>
    </motion.aside>
  );
}

/** Floating badge that takes you to the contact section. */
export function TalkBadge() {
  const { ready, goTo } = useApp();
  // only where it can float over empty space
  const active = useActiveSection();
  const shown = ready && (active === "top" || active === "writing");
  return (
    <motion.button
      onClick={() => goTo("contact")}
      aria-label="Go to contact"
      className="fixed bottom-8 right-8 z-40 hidden rounded-full bg-ink/85 xl:block"
      initial={{ scale: 0, rotate: -120 }}
      animate={shown ? { scale: 1, rotate: 0 } : { scale: 0, rotate: -120 }}
      transition={{ duration: 0.6, ease: GLIDE }}
      inert={!shown}
      whileHover={{ scale: 1.08 }}
    >
      <SpinBadge text="Let's talk · Let's talk · Let's talk · " size={100}>
        <span className="grid size-13 place-items-center rounded-full bg-paper">
          <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-accent stroke-[2.5]" aria-hidden>
            <path d="M7 17 17 7M8 7h9v9" />
          </svg>
        </span>
      </SpinBadge>
    </motion.button>
  );
}
