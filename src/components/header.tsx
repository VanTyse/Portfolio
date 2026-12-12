"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "motion/react";
import { useEffect, useState } from "react";
import { EMAIL, NAME, NAV, RESUME, SOCIALS } from "@/data";
import { useApp } from "./app-provider";
import { GLIDE, SWING } from "./motion";

function RollLink({ href, children }: { href: string; children: string }) {
  return (
    <a href={href} target="_blank" rel="noreferrer" className="group relative block overflow-hidden">
      <span className="block transition-transform duration-500 ease-glide group-hover:-translate-y-full">{children}</span>
      <span aria-hidden className="absolute left-0 top-full block transition-transform duration-500 ease-glide group-hover:-translate-y-full">
        {children}
      </span>
    </a>
  );
}

export function Header() {
  const { ready, goTo, setScrollLocked } = useApp();
  const [open, setOpen] = useState(false);
  const [tucked, setTucked] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (now) => {
    const before = scrollY.getPrevious() ?? 0;
    setTucked(now > 160 && now > before);
  });

  useEffect(() => {
    if (!ready) return;
    setScrollLocked(open);
    if (!open) return;
    const close = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", close);
    return () => window.removeEventListener("keydown", close);
  }, [open, ready, setScrollLocked]);

  const visit = (id: string) => {
    setOpen(false);
    setTimeout(() => goTo(id), 200);
  };

  return (
    <>
      <motion.header
        className={`fixed inset-x-0 top-0 z-[70] text-white ${open ? "" : "mix-blend-difference"}`}
        initial={{ y: "-110%" }}
        animate={ready ? { y: tucked && !open ? "-110%" : 0 } : undefined}
        transition={{ duration: 0.7, ease: GLIDE }}
      >
        <div className="grid grid-cols-[auto_1fr] items-center px-5 py-5 md:grid-cols-[1fr_auto_1fr] md:px-12 lg:py-7">
          <nav aria-label="Profiles" className="hidden gap-6 text-sm md:flex">
            {SOCIALS.map((s) => (
              <RollLink key={s.label} href={s.href}>
                {s.label}
              </RollLink>
            ))}
          </nav>
          <button onClick={() => visit("top")} className="font-display text-2xl font-semibold tracking-tight lg:text-3xl" aria-label={`${NAME}, back to top`}>
            {NAME}
          </button>
          <div className="flex items-center justify-end text-sm">
            <button onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" className="flex items-center gap-3 py-2">
              {open ? "Close" : "Menu"}
              <span className="relative block h-3 w-7" aria-hidden>
                <motion.span className="absolute inset-x-0 top-0 h-0.5 bg-white" animate={open ? { y: 5, rotate: 45 } : { y: 0, rotate: 0 }} />
                <motion.span className="absolute inset-x-0 bottom-0 h-0.5 origin-center bg-white" animate={open ? { y: -5, rotate: -45, scaleX: 1 } : { y: 0, rotate: 0, scaleX: 0.65 }} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="menu"
            data-lenis-prevent
            className="fixed inset-0 z-[65] flex flex-col justify-between overflow-y-auto bg-[#0c0c0c] px-5 pb-8 pt-24 md:px-12"
            initial={{ clipPath: "circle(0% at 95% 4%)" }}
            animate={{ clipPath: "circle(150% at 95% 4%)" }}
            exit={{ clipPath: "circle(0% at 95% 4%)" }}
            transition={{ duration: 0.8, ease: SWING }}
          >
            <nav aria-label="Sections" className="flex flex-col items-start">
              {NAV.map((item, i) => (
                <span key={item.id} className="block overflow-hidden">
                  <motion.button
                    onClick={() => visit(item.id)}
                    className="block font-display text-[clamp(2.75rem,min(9vw,11.5vh),7rem)] font-semibold leading-[1.08] tracking-[-0.012em] transition-[translate,color] duration-500 ease-glide hover:translate-x-4 hover:text-accent"
                    initial={{ y: "110%" }}
                    animate={{ y: 0 }}
                    transition={{ duration: 0.7, ease: GLIDE, delay: 0.2 + i * 0.05 }}
                  >
                    {item.label}
                  </motion.button>
                </span>
              ))}
            </nav>
            <div className="mt-8 flex flex-wrap items-baseline gap-x-8 gap-y-3 border-t border-line pt-5">
              <a href={`mailto:${EMAIL}`} className="mr-auto text-lg underline-offset-4 hover:underline">
                {EMAIL}
              </a>
              {SOCIALS.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="underline-offset-4 hover:underline">
                  {s.label}
                </a>
              ))}
              <a href={RESUME} download className="underline-offset-4 hover:underline">
                Resume
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
