"use client";

import { motion, useInView, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { EMAIL, NAME, RESUME, SOCIALS } from "@/data";
import { useApp } from "./app-provider";
import { Fade, GLIDE, Rise } from "./motion";

export function Contact() {
  const { goTo } = useApp();
  const [copied, setCopied] = useState(false);
  const section = useRef<HTMLElement>(null);
  const signature = useRef<HTMLDivElement>(null);
  const signed = useInView(signature, { once: true });
  const { scrollYProgress } = useScroll({
    target: section,
    offset: ["start end", "end end"],
  });
  const clipPath = useTransform(
    scrollYProgress,
    [0.3, 0.65],
    ["inset(-10% 100% -20% 0)", "inset(-10% 0% -20% 0)"],
  );

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${EMAIL}`;
    }
  };

  return (
    <section
      id="contact"
      ref={section}
      tabIndex={-1}
      className="relative overflow-hidden pt-[clamp(5rem,14vh,9rem)] outline-none"
    >
      <div className="shell relative">
        <h2 className="font-display text-[clamp(4.2rem,15vw,17rem)] font-bold leading-[0.86] tracking-[-0.02em]">
          <Rise>Your</Rise>
          <Rise delay={0.08}>
            <span className="relative inline-block pr-[0.06em]">
              <span className="text-hollow-bright">move.</span>
              <motion.span
                aria-hidden
                className="absolute inset-0 text-hollow-bright"
                style={{ clipPath, color: "var(--color-paper)" }}
              >
                move.
              </motion.span>
            </span>
          </Rise>
        </h2>
        <Fade className="mt-[clamp(2.5rem,7vh,4.5rem)]">
          <p className="font-display text-balance text-[clamp(1.5rem,2.5vw,2.5rem)] font-medium leading-tight tracking-[-0.01em]">
            Building something interesting?
          </p>
          <a
            href={`mailto:${EMAIL}?subject=${encodeURIComponent("From your portfolio")}`}
            data-no-cursor
            className="group relative isolate mt-6 flex items-center justify-between gap-5 overflow-hidden rounded-full bg-accent p-[clamp(0.6rem,1vw,1rem)] pl-[clamp(1.5rem,4vw,4rem)] text-ink outline-offset-4 active:scale-[0.985] transition-transform duration-200"
          >
            <span className="font-display text-[clamp(1.6rem,5vw,5rem)] font-bold leading-none tracking-[-0.015em] transition-transform duration-500 ease-glide group-hover:translate-x-2">
              Tell me about it
            </span>
            <span className="relative grid size-[clamp(3.5rem,8.5vw,8.5rem)] shrink-0 place-items-center">
              {/* grows out of the arrow to fill the button on hover */}
              <span
                aria-hidden
                className="absolute inset-0 -z-10 rounded-full bg-paper transition-transform duration-700 ease-glide group-hover:scale-[24] group-focus-visible:scale-[24]"
              />
              <svg
                viewBox="0 0 24 24"
                className="w-[42%] fill-none stroke-ink stroke-[2.25] transition-transform duration-500 ease-glide group-hover:rotate-45"
                aria-hidden
              >
                <path d="M7 17 17 7M8 7h9v9" />
              </svg>
            </span>
          </a>
        </Fade>
        <Fade className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-5 text-xl">
          <a
            href={`mailto:${EMAIL}`}
            className="swipe-link break-all font-semibold"
          >
            {EMAIL}
          </a>
          <button
            onClick={copy}
            className="swipe-link text-muted hover:text-paper"
          >
            <span aria-live="polite">{copied ? "Copied" : "Copy email"}</span>
          </button>
          <span className="flex flex-wrap gap-x-8 gap-y-3 lg:ml-auto">
            {SOCIALS.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="swipe-link"
              >
                {s.label}
              </a>
            ))}
            <a href={RESUME} download className="swipe-link">
              Resume
            </a>
          </span>
        </Fade>
      </div>

      <div
        ref={signature}
        aria-hidden
        className="mt-[clamp(4rem,10vh,8rem)] flex select-none justify-center overflow-hidden whitespace-pre font-display text-[12.6vw] font-bold leading-[1.05] tracking-[-0.01em]"
      >
        {[...NAME].map((letter, i) => (
          <motion.span
            key={i}
            className="text-hollow"
            initial={{ y: "100%" }}
            animate={signed ? { y: "0%" } : undefined}
            transition={{ duration: 1, ease: GLIDE, delay: i * 0.035 }}
          >
            {letter}
          </motion.span>
        ))}
      </div>
      <footer className="shell flex justify-end border-t border-line py-6 text-muted">
        <button onClick={() => goTo("top")} className="hover:text-paper">
          Back to top ↑
        </button>
      </footer>
    </section>
  );
}
