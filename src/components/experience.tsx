"use client";

import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { EDUCATION, JOBS } from "@/data";
import { Fade, GLIDE, Heading } from "./motion";

export function Experience() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="experience" tabIndex={-1} className="shell relative overflow-clip py-[clamp(6rem,16vh,11rem)] outline-none">
      <Heading>Where I&apos;ve worked</Heading>
      <div className="relative mt-14 border-t border-line">
        {JOBS.map((job, i) => {
          const on = open === i;
          return (
            <Fade key={job.company} delay={i * 0.05} className="border-b border-line">
              <h3>
                <button
                  onClick={() => setOpen(on ? null : i)}
                  aria-expanded={on}
                  aria-controls={`job-${i}`}
                  className="group relative grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-7 text-left md:grid-cols-[10rem_1fr_auto]"
                >
                  <span aria-hidden className="absolute inset-y-0 -inset-x-4 origin-left scale-x-0 bg-paper/[0.04] transition-transform duration-500 ease-glide group-hover:scale-x-100" />
                  <span className="relative text-muted max-md:col-start-1 max-md:row-start-2">{job.period}</span>
                  <span className="relative transition-transform duration-500 ease-glide group-hover:translate-x-2">
                    <span className="block font-display text-[clamp(1.6rem,2.8vw,3rem)] font-semibold leading-tight tracking-[-0.02em]">{job.company}</span>
                    <span className="block text-paper/75">{job.role}</span>
                  </span>
                  <motion.span
                    aria-hidden
                    className="relative grid size-11 place-items-center rounded-full border border-paper/20 transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-ink"
                    animate={{ rotate: on ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: GLIDE }}
                  >
                    <svg viewBox="0 0 24 24" className="size-5 fill-none stroke-current stroke-2">
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {on && (
                  <motion.div
                    id={`job-${i}`}
                    className="overflow-hidden"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.55, ease: GLIDE }}
                  >
                    <div className="max-w-[62ch] space-y-4 pb-9 text-lg leading-relaxed text-paper/80 md:ml-[11.5rem]">
                      {job.story.map((para) => (
                        <p key={para}>{para}</p>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Fade>
          );
        })}
      </div>
      <Fade className="relative mt-10 grid gap-x-6 gap-y-8 text-lg md:grid-cols-[10rem_1fr]">
        <p className="text-muted">Education</p>
        <p className="text-paper/80">
          {EDUCATION.degree}
          <br />
          {EDUCATION.school}
        </p>
      </Fade>
    </section>
  );
}
